// Teacher groups, assignments and homework submissions. One function, the action comes in ?a=...
const L = require('./_lib');
const crypto = require('crypto');

const ACTS = ['book', 'learn', 'practice', 'quiz', 'test', 'homework'];
const SID = /^[a-z0-9-]{1,30}$/;
const FILE_TYPES = /^(image\/(jpeg|png|webp)|application\/pdf)$/;
const MAX_FILE = 3 * 1024 * 1024; // bytes after decoding
const newCode = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const b = crypto.randomBytes(6); return Array.from(b, x => A[x % A.length]).join(''); };
const num = v => { const n = parseInt(v, 10); return Number.isFinite(n) && n > 0 ? n : 0; };
const iso = d => (d ? new Date(d).toISOString() : null);
const pubA = r => ({ id: String(r.id), group: String(r.group_id), title: r.title, sid: r.sid, chapter: r.chapter, acts: r.acts, instructions: r.instructions || '', due: iso(r.due_at), at: iso(r.created_at) });
const pubS = r => ({ id: String(r.id), assignment: String(r.assignment_id), user: 's' + r.user_id, body: r.body || '', link: r.link || '', file: r.file_name ? { name: r.file_name, type: r.file_type, size: r.file_size } : null, at: iso(r.submitted_at), marks: r.marks || '', feedback: r.feedback || '', reviewed: iso(r.reviewed_at) });

async function ownGroup(user, id) {
  const rows = await L.sql`SELECT * FROM groups WHERE id = ${id} AND teacher_id = ${user.id}`;
  return rows[0] || null;
}

module.exports = L.handler(async (req, res) => {
  const a = await L.authUser(req);
  if (!a) return L.send(res, 401, { error: 'auth' });
  const u = a.user, q = new URL(req.url, 'http://x').searchParams, act = q.get('a') || '', b = req.body || {};
  const T = u.role === 'teacher' || u.role === 'parent';   // parents follow their children the same way

  // ----- overview: a teacher's groups, or a student's groups with their work -----
  if (req.method === 'GET' && act === 'mine') {
    if (T) {
      const g = await L.sql`SELECT g.*, (SELECT count(*) FROM group_members m WHERE m.group_id = g.id)::int AS n,
        (SELECT count(*) FROM assignments x WHERE x.group_id = g.id)::int AS na FROM groups g WHERE teacher_id = ${u.id} ORDER BY created_at DESC`;
      return L.send(res, 200, { ok: true, groups: g.map(r => ({ id: String(r.id), name: r.name, cls: r.cls, code: r.code, members: r.n, assignments: r.na })) });
    }
    const g = await L.sql`SELECT g.id, g.name, g.cls, t.name AS teacher FROM group_members m JOIN groups g ON g.id = m.group_id JOIN users t ON t.id = g.teacher_id
      WHERE m.user_id = ${u.id} ORDER BY m.joined_at DESC`;
    const ids = g.map(r => r.id);
    const as = ids.length ? await L.sql`SELECT * FROM assignments WHERE group_id = ANY(${ids}) ORDER BY created_at DESC LIMIT 300` : [];
    const aids = as.map(r => r.id);
    const subs = aids.length ? await L.sql`SELECT id, assignment_id, user_id, body, link, file_name, file_type, file_size, submitted_at, marks, feedback, reviewed_at
      FROM submissions WHERE user_id = ${u.id} AND assignment_id = ANY(${aids})` : [];
    return L.send(res, 200, { ok: true, groups: g.map(r => ({ id: String(r.id), name: r.name, cls: r.cls, teacher: r.teacher })), assignments: as.map(pubA), submissions: subs.map(pubS) });
  }

  // ----- teacher: make a group -----
  if (req.method === 'POST' && act === 'create') {
    if (!T) return L.send(res, 403, { error: 'not_teacher' });
    const name = L.str(b.name, 60), cls = Math.min(10, Math.max(6, num(b.cls) || 6));
    if (!name) return L.send(res, 400, { error: 'name' });
    const count = await L.sql`SELECT count(*)::int AS n FROM groups WHERE teacher_id = ${u.id}`;
    if (count[0].n >= 30) return L.send(res, 400, { error: 'too_many_groups' });
    for (let i = 0; i < 5; i++) {
      try {
        const r = await L.sql`INSERT INTO groups (teacher_id, name, cls, code) VALUES (${u.id}, ${name}, ${cls}, ${newCode()}) RETURNING *`;
        return L.send(res, 200, { ok: true, group: { id: String(r[0].id), name: r[0].name, cls: r[0].cls, code: r[0].code, members: 0, assignments: 0 } });
      } catch (e) { if (!/unique|duplicate/i.test(String(e.message))) throw e; }
    }
    return L.send(res, 500, { error: 'server' });
  }

  // ----- teacher: one group with its students, their progress and the work set -----
  if (req.method === 'GET' && act === 'group') {
    const g = await ownGroup(u, num(q.get('id'))); if (!g) return L.send(res, 404, { error: 'not_found' });
    const mem = await L.sql`SELECT u.id, u.name, u.username, u.cls, m.joined_at FROM group_members m JOIN users u ON u.id = m.user_id WHERE m.group_id = ${g.id} ORDER BY u.name`;
    const ids = mem.map(r => r.id), pre = g.cls + '-%';
    const prog = ids.length ? await L.sql`SELECT user_id, pid, stars FROM progress WHERE user_id = ANY(${ids}) AND pid LIKE ${pre}` : [];
    const qz = ids.length ? await L.sql`SELECT user_id, qid, score, total, detail, taken_at FROM quiz_attempts WHERE user_id = ANY(${ids}) AND qid LIKE ${pre} ORDER BY taken_at` : [];
    const as = await L.sql`SELECT * FROM assignments WHERE group_id = ${g.id} ORDER BY created_at DESC`;
    const aids = as.map(r => r.id);
    const subs = aids.length ? await L.sql`SELECT id, assignment_id, user_id, body, link, file_name, file_type, file_size, submitted_at, marks, feedback, reviewed_at
      FROM submissions WHERE assignment_id = ANY(${aids})` : [];
    const P = {}; prog.forEach(r => { (P['s' + r.user_id] = P['s' + r.user_id] || {})[r.pid] = r.stars; });
    const Q = {}; qz.forEach(r => { (Q['s' + r.user_id] = Q['s' + r.user_id] || []).push({ qid: r.qid, score: r.score, total: r.total, wq: (r.detail || {}).wq || [], at: iso(r.taken_at) }); });
    return L.send(res, 200, { ok: true, group: { id: String(g.id), name: g.name, cls: g.cls, code: g.code },
      members: mem.map(r => ({ id: 's' + r.id, name: r.name, username: r.username, cls: r.cls, joined: iso(r.joined_at) })),
      progress: P, quizzes: Q, assignments: as.map(pubA), submissions: subs.map(pubS) });
  }

  // ----- teacher: set work -----
  if (req.method === 'POST' && act === 'assign') {
    const g = await ownGroup(u, num(b.group)); if (!g) return L.send(res, 404, { error: 'not_found' });
    const acts = Array.isArray(b.acts) ? [...new Set(b.acts.filter(x => ACTS.includes(x)))] : [];
    if (!acts.length) return L.send(res, 400, { error: 'acts' });
    const sid = SID.test(b.sid || '') ? b.sid : null, chapter = num(b.chapter) || null;
    if (acts.some(x => x !== 'homework') && !sid) return L.send(res, 400, { error: 'subject' });
    if (acts.some(x => ['book', 'learn', 'practice', 'quiz'].includes(x)) && !chapter) return L.send(res, 400, { error: 'chapter' });
    const title = L.str(b.title, 120); if (!title) return L.send(res, 400, { error: 'title' });
    const t = Date.parse(b.due); const due = isNaN(t) ? null : new Date(t).toISOString();
    const r = await L.sql`INSERT INTO assignments (group_id, title, sid, chapter, acts, instructions, due_at)
      VALUES (${g.id}, ${title}, ${sid}, ${chapter}, ${JSON.stringify(acts)}::jsonb, ${L.str(b.instructions, 3000)}, ${due}) RETURNING *`;
    return L.send(res, 200, { ok: true, assignment: pubA(r[0]) });
  }

  // ----- teacher: remove work, a student or the whole group; new join code -----
  if (req.method === 'POST' && act === 'unassign') {
    const r = await L.sql`DELETE FROM assignments x USING groups g WHERE x.id = ${num(b.id)} AND g.id = x.group_id AND g.teacher_id = ${u.id} RETURNING x.id`;
    return L.send(res, r.length ? 200 : 404, r.length ? { ok: true } : { error: 'not_found' });
  }
  if (req.method === 'POST' && act === 'kick') {
    const g = await ownGroup(u, num(b.group)); if (!g) return L.send(res, 404, { error: 'not_found' });
    await L.sql`DELETE FROM group_members WHERE group_id = ${g.id} AND user_id = ${num(String(b.user || '').replace(/^s/, ''))}`;
    return L.send(res, 200, { ok: true });
  }
  if (req.method === 'POST' && act === 'delete') {
    const r = await L.sql`DELETE FROM groups WHERE id = ${num(b.group)} AND teacher_id = ${u.id} RETURNING id`;
    return L.send(res, r.length ? 200 : 404, r.length ? { ok: true } : { error: 'not_found' });
  }
  if (req.method === 'POST' && act === 'recode') {
    const g = await ownGroup(u, num(b.group)); if (!g) return L.send(res, 404, { error: 'not_found' });
    for (let i = 0; i < 5; i++) {
      try { const r = await L.sql`UPDATE groups SET code = ${newCode()} WHERE id = ${g.id} RETURNING code`; return L.send(res, 200, { ok: true, code: r[0].code }); }
      catch (e) { if (!/unique|duplicate/i.test(String(e.message))) throw e; }
    }
    return L.send(res, 500, { error: 'server' });
  }

  // ----- teacher: marks and a comment on a submission -----
  if (req.method === 'POST' && act === 'review') {
    const r = await L.sql`UPDATE submissions s SET marks = ${L.str(b.marks, 20)}, feedback = ${L.str(b.feedback, 2000)}, reviewed_at = now()
      FROM assignments x, groups g WHERE s.id = ${num(b.id)} AND x.id = s.assignment_id AND g.id = x.group_id AND g.teacher_id = ${u.id} RETURNING s.*`;
    return L.send(res, r.length ? 200 : 404, r.length ? { ok: true, submission: pubS(r[0]) } : { error: 'not_found' });
  }

  // ----- student: join or leave a group -----
  if (req.method === 'POST' && act === 'join') {
    if (T) return L.send(res, 403, { error: 'not_student' });
    const code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const g = await L.sql`SELECT g.id, g.name, g.cls, t.name AS teacher FROM groups g JOIN users t ON t.id = g.teacher_id WHERE code = ${code}`;
    if (!g.length) return L.send(res, 404, { error: 'bad_code' });
    await L.sql`INSERT INTO group_members (group_id, user_id) VALUES (${g[0].id}, ${u.id}) ON CONFLICT DO NOTHING`;
    return L.send(res, 200, { ok: true, group: { id: String(g[0].id), name: g[0].name, cls: g[0].cls, teacher: g[0].teacher } });
  }
  if (req.method === 'POST' && act === 'leave') {
    await L.sql`DELETE FROM group_members WHERE group_id = ${num(b.group)} AND user_id = ${u.id}`;
    return L.send(res, 200, { ok: true });
  }

  // ----- student: hand in homework (again, until the teacher has marked it) -----
  if (req.method === 'POST' && act === 'submit') {
    if (T) return L.send(res, 403, { error: 'not_student' });
    const x = await L.sql`SELECT x.* FROM assignments x JOIN group_members m ON m.group_id = x.group_id WHERE x.id = ${num(b.assignment)} AND m.user_id = ${u.id}`;
    if (!x.length || !x[0].acts.includes('homework')) return L.send(res, 404, { error: 'not_found' });
    const old = await L.sql`SELECT reviewed_at FROM submissions WHERE assignment_id = ${x[0].id} AND user_id = ${u.id}`;
    if (old.length && old[0].reviewed_at) return L.send(res, 400, { error: 'reviewed' });
    const body = L.str(b.body, 5000);
    let link = L.str(b.link, 500); if (link && !/^https?:\/\//i.test(link)) link = 'https://' + link;
    let f = null;
    if (b.file && typeof b.file === 'object' && b.file.data) {
      const type = String(b.file.type || ''), data = String(b.file.data).replace(/^data:[^,]*,/, '');
      if (!FILE_TYPES.test(type) || !/^[A-Za-z0-9+/=]+$/.test(data)) return L.send(res, 400, { error: 'file_type' });
      const size = Math.floor(data.length * 3 / 4);
      if (size > MAX_FILE) return L.send(res, 400, { error: 'file_big' });
      f = { name: L.str(b.file.name, 120) || 'file', type, data, size };
    }
    const keep = !f && b.keepFile && old.length;
    if (!body && !link && !f && !keep) return L.send(res, 400, { error: 'empty' });
    const r = keep
      ? await L.sql`UPDATE submissions SET body = ${body}, link = ${link}, submitted_at = now() WHERE assignment_id = ${x[0].id} AND user_id = ${u.id} RETURNING *`
      : await L.sql`INSERT INTO submissions (assignment_id, user_id, body, link, file_name, file_type, file_data, file_size)
        VALUES (${x[0].id}, ${u.id}, ${body}, ${link}, ${f && f.name}, ${f && f.type}, ${f && f.data}, ${f && f.size})
        ON CONFLICT (assignment_id, user_id) DO UPDATE SET body = EXCLUDED.body, link = EXCLUDED.link, file_name = EXCLUDED.file_name, file_type = EXCLUDED.file_type,
          file_data = EXCLUDED.file_data, file_size = EXCLUDED.file_size, submitted_at = now() RETURNING *`;
    return L.send(res, 200, { ok: true, submission: pubS(r[0]) });
  }

  // ----- the attached file: for the student who sent it and the group's teacher -----
  if (req.method === 'GET' && act === 'file') {
    const r = await L.sql`SELECT s.file_name, s.file_type, s.file_data, s.user_id, g.teacher_id FROM submissions s JOIN assignments x ON x.id = s.assignment_id JOIN groups g ON g.id = x.group_id WHERE s.id = ${num(q.get('id'))}`;
    if (!r.length || !r[0].file_data || (r[0].user_id !== u.id && r[0].teacher_id !== u.id && String(r[0].user_id) !== String(u.id) && String(r[0].teacher_id) !== String(u.id))) return L.send(res, 404, { error: 'not_found' });
    return L.send(res, 200, { ok: true, name: r[0].file_name, type: r[0].file_type, data: r[0].file_data });
  }

  L.send(res, 400, { error: 'action' });
});
