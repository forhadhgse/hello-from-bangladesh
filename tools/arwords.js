// The Arabic words of each subject's word banks, in chapter order, without repeats (used by tools/arjobs.py).
global.window = global; global.T = (bn, en, ar) => ({ bn, en, ar });
const fs = require('fs');
eval(fs.readFileSync('data/build.js', 'utf8'));
for (const f of fs.readdirSync('data').filter(f => /^c\d+-.*\.js$/.test(f))) { try { eval(fs.readFileSync('data/' + f, 'utf8')); } catch (e) {} }
const out = {};
for (const [k, list] of Object.entries(global.CHAPTERS || {})) {
  const seen = new Set(), w = [];
  list.forEach(c => (c.gloss || []).forEach(g => { const a = String(g[2] || '').trim(); if (a && !seen.has(a)) { seen.add(a); w.push(a); } }));
  if (w.length) out[k] = w;
}
process.stdout.write(JSON.stringify(out));
