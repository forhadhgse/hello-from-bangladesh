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
      role TEXT NOT NULL CHECK (role IN ('student','teacher')),
      name TEXT NOT NULL,
      cls INT,
      subject TEXT,
      school TEXT,
      loc JSONB,
      consent BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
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
  })().catch(e => { ready = null; throw e; });
  return ready;
}

const send = (res, code, obj) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(obj)); };
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function cleanProfile(b) {
  const role = b.role === 'teacher' ? 'teacher' : 'student';
  const loc = b.loc && typeof b.loc === 'object' ? {
    country: str(b.loc.country, 60), region: str(b.loc.region, 60), district: str(b.loc.district, 60), upazila: str(b.loc.upazila, 60),
  } : null;
  const cls = role === 'student' ? Math.min(9, Math.max(6, parseInt(b.cls, 10) || 6)) : null;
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
const publicUser = u => ({ id: 's' + u.id, username: u.username, role: u.role, name: u.name, cls: u.cls, subject: u.subject, school: u.school, loc: u.loc });

function handler(fn) {
  return async (req, res) => {
    if (!sql) return send(res, 503, { error: 'db_not_configured' });
    try { await schema(); await fn(req, res); }
    catch (e) { console.error(e); send(res, 500, { error: 'server' }); }
  };
}

module.exports = { sql, send, sha, str, cleanProfile, profileError, saveProgress, loadProgress, newSession, authUser, publicUser, handler };
