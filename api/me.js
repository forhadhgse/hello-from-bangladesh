const L = require('./_lib');

module.exports = L.handler(async (req, res) => {
  const a = await L.authUser(req);
  if (!a) return L.send(res, 401, { error: 'auth' });
  const u = a.user;
  if (req.method === 'GET') return L.send(res, 200, { ok: true, user: L.publicUser(u), progress: await L.loadProgress(u.id), quizzes: await L.loadQuizzes(u.id) });
  if (req.method === 'PUT') {
    const p = L.cleanProfile({ ...req.body, role: u.role });
    const bad = L.profileError(p); if (bad) return L.send(res, 400, { error: bad });
    const rows = await L.sql`UPDATE users SET name = ${p.name}, cls = ${p.cls}, subject = ${p.subject}, school = ${p.school}, loc = ${JSON.stringify(p.loc)}::jsonb
      WHERE id = ${u.id} RETURNING *`;
    return L.send(res, 200, { ok: true, user: L.publicUser(rows[0]) });
  }
  if (req.method === 'DELETE') {
    await L.sql`DELETE FROM users WHERE id = ${u.id}`;
    return L.send(res, 200, { ok: true });
  }
  L.send(res, 405, { error: 'method' });
});
