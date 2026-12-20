const L = require('./_lib');

// POST { attempts: [...] } saves quiz attempts and returns the student's saved attempts.
module.exports = L.handler(async (req, res) => {
  if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
  const a = await L.authUser(req);
  if (!a) return L.send(res, 401, { error: 'auth' });
  await L.saveQuizzes(a.user.id, (req.body || {}).attempts);
  L.send(res, 200, { ok: true, quizzes: await L.loadQuizzes(a.user.id) });
});
