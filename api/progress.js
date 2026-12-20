const L = require('./_lib');

module.exports = L.handler(async (req, res) => {
  if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
  const a = await L.authUser(req);
  if (!a) return L.send(res, 401, { error: 'auth' });
  await L.saveProgress(a.user.id, (req.body || {}).progress);
  L.send(res, 200, { ok: true, progress: await L.loadProgress(a.user.id) });
});
