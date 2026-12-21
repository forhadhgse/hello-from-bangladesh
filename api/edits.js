// Site text edits. GET: everyone (the site applies them). POST / DELETE: admins only.
const L = require('./_lib');
const KEY = /^[a-z0-9]{4,40}$/;
const clean = v => ({ bn: L.str((v || {}).bn, 4000), en: L.str((v || {}).en, 4000), ar: L.str((v || {}).ar, 4000) });

module.exports = L.handler(async (req, res) => {
  if (req.method === 'GET') {
    const rows = await L.sql`SELECT key, val FROM edits`;
    const out = {}; rows.forEach(r => { out[r.key] = r.val; });
    res.setHeader('Cache-Control', 'public, max-age=30, s-maxage=30');
    return L.send(res, 200, { ok: true, edits: out });
  }
  const a = await L.authUser(req);
  if (!a) return L.send(res, 401, { error: 'auth' });
  if (!L.isAdmin(a.user)) return L.send(res, 403, { error: 'not_admin' });
  const b = req.body || {};
  if (!KEY.test(b.key || '')) return L.send(res, 400, { error: 'key' });
  if (req.method === 'POST') {
    const val = clean(b.val); if (!val.bn && !val.en) return L.send(res, 400, { error: 'empty' });
    const orig = clean(b.orig);
    await L.sql`INSERT INTO edits (key, val, orig, updated_by) VALUES (${b.key}, ${JSON.stringify(val)}::jsonb, ${JSON.stringify(orig)}::jsonb, ${a.user.username})
      ON CONFLICT (key) DO UPDATE SET val = EXCLUDED.val, updated_by = EXCLUDED.updated_by, updated_at = now()`;
    await L.sql`INSERT INTO edit_log (key, val, by_user) VALUES (${b.key}, ${JSON.stringify(val)}::jsonb, ${a.user.username})`;
    return L.send(res, 200, { ok: true });
  }
  if (req.method === 'DELETE') {
    await L.sql`DELETE FROM edits WHERE key = ${b.key}`;
    await L.sql`INSERT INTO edit_log (key, val, by_user) VALUES (${b.key}, NULL, ${a.user.username})`;
    return L.send(res, 200, { ok: true });
  }
  L.send(res, 405, { error: 'method' });
});
