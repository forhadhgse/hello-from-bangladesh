// Shared helpers for Aalonova's account functions (Vercel Node functions + Neon Postgres).
const { neon } = require('@neondatabase/serverless');
const crypto = require('crypto');

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const sql = url ? neon(url) : null;

let ready = null;
function schema() {
  if (!ready) ready = (async () => {
    await sql`CREATE TABLE IF NOT EXISTS users (
      id BIGSERIAL PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      pass_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('student','teacher','parent')),
      name TEXT NOT NULL,
      cls INT,
      subject TEXT,
      school TEXT,
      loc JSONB,
      consent BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    // parents joined students and teachers in Dec 2026: widen the old role check once
    const rc = await sql`SELECT pg_get_constraintdef(oid) AS d FROM pg_constraint WHERE conname = 'users_role_check'`;
    if (rc.length && !rc[0].d.includes('parent')) {
      await sql`ALTER TABLE users DROP CONSTRAINT users_role_check`;
      await sql`ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('student','teacher','parent'))`;
    }
    await sql`CREATE TABLE IF NOT EXISTS progress (
      user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      pid TEXT NOT NULL,
      stars SMALLINT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      PRIMARY KEY (user_id, pid))`;
    await sql`CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TIMESTAMPTZ NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS login_fail (
      username TEXT PRIMARY KEY,
      n INT NOT NULL,
      first_at TIMESTAMPTZ NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS quiz_attempts (
      user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      cid TEXT NOT NULL,
      qid TEXT NOT NULL,
      score SMALLINT NOT NULL,
      total SMALLINT NOT NULL,
      detail JSONB,
      taken_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      PRIMARY KEY (user_id, cid))`;
    // Text edits made on the site by admins: key = id of the original text, val = the new {bn, en, ar}.
    await sql`CREATE TABLE IF NOT EXISTS edits (
      key TEXT PRIMARY KEY,
      val JSONB NOT NULL,
      orig JSONB,
      updated_by TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    await sql`CREATE TABLE IF NOT EXISTS edit_log (
      id BIGSERIAL PRIMARY KEY,
      key TEXT NOT NULL,
      val JSONB,
      by_user TEXT NOT NULL,
      at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    // Teacher groups: a teacher makes a group, students join with its code.
    await sql`CREATE TABLE IF NOT EXISTS groups (
      id BIGSERIAL PRIMARY KEY,
      teacher_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      cls INT NOT NULL,
      code TEXT UNIQUE NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    await sql`CREATE TABLE IF NOT EXISTS group_members (
      group_id BIGINT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
      user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      PRIMARY KEY (group_id, user_id))`;
    // Work a teacher sets for a group: textbook, lesson, practice, quiz, full test and/or homework.
    await sql`CREATE TABLE IF NOT EXISTS assignments (
      id BIGSERIAL PRIMARY KEY,
      group_id BIGINT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      sid TEXT,
      chapter INT,
      acts JSONB NOT NULL,
      instructions TEXT,
      due_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    // Homework handed in: text, a link and/or one file (stored as base64), plus the teacher's marks and comment.
    await sql`CREATE TABLE IF NOT EXISTS submissions (
      id BIGSERIAL PRIMARY KEY,
      assignment_id BIGINT NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
      user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      body TEXT,
      link TEXT,
      file_name TEXT,
      file_type TEXT,
      file_data TEXT,
      file_size INT,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      marks TEXT,
      feedback TEXT,
      reviewed_at TIMESTAMPTZ,
      UNIQUE (assignment_id, user_id))`;
  })().catch(e => { ready = null; throw e; });
  return ready;
}

const send = (res, code, obj) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(obj)); };
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function cleanProfile(b) {
  const role = ['teacher', 'parent'].includes(b.role) ? b.role : 'student';
  const loc = b.loc && typeof b.loc === 'object' ? {
    country: str(b.loc.country, 60), region: str(b.loc.region, 60), district: str(b.loc.district, 60), upazila: str(b.loc.upazila, 60),
  } : null;
  const cls = role !== 'teacher' ? Math.min(9, Math.max(6, parseInt(b.cls, 10) || 6)) : null;
  return { role, name: str(b.name, 40), cls, subject: role === 'teacher' ? str(b.subject, 60) : null, school: str(b.school, 100), loc };
}
function profileError(p) {
  if (!p.name) return 'name';
  if (!p.school) return 'school';
  if (!p.loc || !p.loc.country || !p.loc.region || !p.loc.district) return 'location';
  return null;
}

const PID = /^[a-z0-9-]{1,40}$/;
async function saveProgress(userId, prog) {
  if (!prog || typeof prog !== 'object') return;
  const items = Object.entries(prog).filter(([k, v]) => PID.test(k) && Number.isInteger(v) && v >= 1 && v <= 3).slice(0, 500);
  for (const [pid, stars] of items) {
    await sql`INSERT INTO progress (user_id, pid, stars) VALUES (${userId}, ${pid}, ${stars})
      ON CONFLICT (user_id, pid) DO UPDATE SET stars = GREATEST(progress.stars, EXCLUDED.stars), updated_at = now()`;
  }
}
async function loadProgress(userId) {
  const rows = await sql`SELECT pid, stars FROM progress WHERE user_id = ${userId}`;
  const p = {}; rows.forEach(r => { p[r.pid] = r.stars; }); return p;
}
// Quiz attempts: each has a client id (cid) so a retried upload is never saved twice.
const QID = /^[a-z0-9-]{1,30}$/, CID = /^[a-z0-9]{8,40}$/, LVL = /^(remember|understand|apply|analyze|evaluate|create)$/, OUT = /^[0-9]{1,2}-[0-9]{1,2}$/;
function cleanTally(o, re) {
  const r = {}; if (!o || typeof o !== 'object') return r;
  Object.entries(o).slice(0, 40).forEach(([k, v]) => {
    if (re.test(k) && Array.isArray(v) && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[1] > 0 && v[1] <= 100 && v[0] >= 0 && v[0] <= v[1]) r[k] = [v[0], v[1]];
  });
  return r;
}
async function saveQuizzes(userId, list) {
  if (!Array.isArray(list)) return;
  for (const a of list.slice(0, 50)) {
    if (!a || !QID.test(a.qid) || !CID.test(a.cid)) continue;
    const total = parseInt(a.total, 10), score = parseInt(a.score, 10);
    if (!(total > 0 && total <= 100 && score >= 0 && score <= total)) continue;
    const t = Date.parse(a.at); const at = isNaN(t) || t > Date.now() + 864e5 ? new Date() : new Date(t);
    const wq = Array.isArray(a.wq) ? a.wq.slice(0, 40).filter(x => Array.isArray(x) && /^q[a-z0-9]{1,12}$/.test(x[0]) && typeof x[1] === 'string').map(x => [x[0], x[1].slice(0, 120)]) : [];
    const detail = { lvl: cleanTally(a.lvl, LVL), out: cleanTally(a.out, OUT), secs: Math.min(36000, Math.max(0, parseInt(a.secs, 10) || 0)), wq };
    await sql`INSERT INTO quiz_attempts (user_id, cid, qid, score, total, detail, taken_at)
      VALUES (${userId}, ${a.cid}, ${a.qid}, ${score}, ${total}, ${JSON.stringify(detail)}::jsonb, ${at.toISOString()})
      ON CONFLICT (user_id, cid) DO NOTHING`;
  }
}
async function loadQuizzes(userId) {
  const rows = await sql`SELECT cid, qid, score, total, detail, taken_at FROM quiz_attempts WHERE user_id = ${userId} ORDER BY taken_at DESC LIMIT 200`;
  return rows.map(r => ({ cid: r.cid, qid: r.qid, score: r.score, total: r.total, lvl: (r.detail || {}).lvl || {}, out: (r.detail || {}).out || {}, secs: (r.detail || {}).secs || 0, wq: (r.detail || {}).wq || [], at: new Date(r.taken_at).toISOString() }));
}

async function newSession(userId) {
  const token = crypto.randomBytes(32).toString('hex');
  await sql`INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (${sha(token)}, ${userId}, now() + interval '180 days')`;
  return token;
}
async function authUser(req) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (!/^[a-f0-9]{64}$/.test(token)) return null;
  const rows = await sql`SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ${sha(token)} AND s.expires_at > now()`;
  return rows[0] ? { user: rows[0], tokenHash: sha(token) } : null;
}
// Who may edit site text: usernames listed here or in the ADMIN_USERS environment variable (comma-separated).
const ADMINS = [];
const isAdmin = u => !!u && [...ADMINS, ...String(process.env.ADMIN_USERS || '').split(',')].map(x => x.trim().toLowerCase()).filter(Boolean).includes(String(u.username).toLowerCase());
const publicUser = u => ({ id: 's' + u.id, username: u.username, role: u.role, admin: isAdmin(u), name: u.name, cls: u.cls, subject: u.subject, school: u.school, loc: u.loc });

function handler(fn) {
  return async (req, res) => {
    if (!sql) return send(res, 503, { error: 'db_not_configured' });
    try { await schema(); await fn(req, res); }
    catch (e) { console.error(e); send(res, 500, { error: 'server' }); }
  };
}

module.exports = { schema, isAdmin, sql, send, sha, str, cleanProfile, profileError, saveProgress, loadProgress, saveQuizzes, loadQuizzes, newSession, authUser, publicUser, handler };
