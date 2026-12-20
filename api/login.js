const bcrypt = require('bcryptjs');
const L = require('./_lib');

module.exports = L.handler(async (req, res) => {
  if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
  const b = req.body || {};
  const username = L.str(b.username, 20).toLowerCase();
  const password = typeof b.password === 'string' ? b.password : '';
  // slow down guessing: at most 10 failed tries per username in 15 minutes
  const f = await L.sql`SELECT n, first_at > now() - interval '15 minutes' AS recent FROM login_fail WHERE username = ${username}`;
  if (f[0] && f[0].recent && f[0].n >= 10) return L.send(res, 429, { error: 'too_many' });
  const rows = await L.sql`SELECT * FROM users WHERE username = ${username}`;
  const ok = rows[0] && await bcrypt.compare(password, rows[0].pass_hash);
  if (!ok) {
    await L.sql`INSERT INTO login_fail (username, n, first_at) VALUES (${username}, 1, now())
      ON CONFLICT (username) DO UPDATE SET n = CASE WHEN login_fail.first_at > now() - interval '15 minutes' THEN login_fail.n + 1 ELSE 1 END,
      first_at = CASE WHEN login_fail.first_at > now() - interval '15 minutes' THEN login_fail.first_at ELSE now() END`;
    return L.send(res, 401, { error: 'wrong' });
  }
  await L.sql`DELETE FROM login_fail WHERE username = ${username}`;
  const u = rows[0];
  await L.saveProgress(u.id, b.progress);
  const token = await L.newSession(u.id);
  L.send(res, 200, { ok: true, token, user: L.publicUser(u), progress: await L.loadProgress(u.id), quizzes: await L.loadQuizzes(u.id) });
});
