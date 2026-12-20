const L = require('./_lib');

module.exports = L.handler(async (req, res) => {
  if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
  const a = await L.authUser(req);
  if (a) await L.sql`DELETE FROM sessions WHERE token_hash = ${a.tokenHash}`;
  L.send(res, 200, { ok: true });
});
