const bcrypt = require('bcryptjs');
const L = require('./_lib');

module.exports = L.handler(async (req, res) => {
  if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
  const b = req.body || {};
  const username = L.str(b.username, 20).toLowerCase();
  const password = typeof b.password === 'string' ? b.password : '';
  if (!/^[a-z0-9_.]{3,20}$/.test(username)) return L.send(res, 400, { error: 'username' });
  if (password.length < 6 || password.length > 100) return L.send(res, 400, { error: 'password' });
  if (b.consent !== true) return L.send(res, 400, { error: 'consent' });
  const p = L.cleanProfile(b);
  const bad = L.profileError(p); if (bad) return L.send(res, 400, { error: bad });
  const exists = await L.sql`SELECT 1 FROM users WHERE username = ${username}`;
  if (exists.length) return L.send(res, 409, { error: 'taken' });
  const hash = await bcrypt.hash(password, 10);
  const rows = await L.sql`INSERT INTO users (username, pass_hash, role, name, cls, subject, school, loc, consent)
    VALUES (${username}, ${hash}, ${p.role}, ${p.name}, ${p.cls}, ${p.subject}, ${p.school}, ${JSON.stringify(p.loc)}::jsonb, true)
    ON CONFLICT (username) DO NOTHING RETURNING *`;
  if (!rows.length) return L.send(res, 409, { error: 'taken' });
  const u = rows[0];
  await L.saveProgress(u.id, b.progress);
  const token = await L.newSession(u.id);
  L.send(res, 200, { ok: true, token, user: L.publicUser(u), progress: await L.loadProgress(u.id), quizzes: await L.loadQuizzes(u.id) });
});
