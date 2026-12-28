// Counts for the bookshelf: chapters, concepts and questions in each subject (run by build_pron.py).
global.window = global; global.T = (bn, en, ar) => ({ bn, en, ar });
const fs = require('fs');
eval(fs.readFileSync('data/build.js', 'utf8'));
for (const f of fs.readdirSync('data').filter(f => /^c\d+-.*\.js$/.test(f))) { try { eval(fs.readFileSync('data/' + f, 'utf8')); } catch (e) {} }
const out = {};
for (const [k, list] of Object.entries(global.CHAPTERS || {})) {
  let q = 0, cp = 0; list.forEach(c => { cp += (c.concepts || []).length; q += (c.problems || []).length + (c.examples || []).length; });
  out[k] = [list.length, cp, q, list.reduce((a, c) => a + (c.gloss || []).length, 0)];
}
process.stdout.write(JSON.stringify(out));
