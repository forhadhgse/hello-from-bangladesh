// Compact builder for subject courses (Class 6 subjects other than maths).
// course(key, meta) returns add(n, c), which stores chapter n and its Bloom questions and quiz.
window.CHAPTERS = window.CHAPTERS || {}; window.ASSESS = window.ASSESS || {}; window.BOOKMETA = window.BOOKMETA || {};
window.course = (key, meta) => {
  window.BOOKMETA[key] = meta || { pages: [] };
  const C = (window.CHAPTERS[key] = window.CHAPTERS[key] || []);
  const A = (window.ASSESS[key] = window.ASSESS[key] || []);
  const LV = ['remember', 'understand', 'apply', 'analyze', 'evaluate', 'create'];
  const QL = { r: 'remember', u: 'understand', ap: 'apply', an: 'analyze', e: 'evaluate' };
  return (n, c) => {
    C[n - 1] = {
      title: c.t, why: c.why, outcomes: c.out, gloss: c.gl, teacher: c.tc, glossOut: c.gout, capOut: c.cout, probOut: c.pout,
      concepts: c.cp.map(x => ({ title: x[0], story: x[1], scenes: x[2].map(s => ({ e: s[0], t: s[1] })), apply: x[3], rule: x[4] })),
      examples: c.ex.map(x => ({ q: x[0], steps: x[1], ans: x[2] })),
      problems: c.pr.map(x => ({ q: x[0], a: { c: x[1], k: x[2] }, steps: x[3].map(s => ({ p: s[0], a: { c: s[1], k: s[2] }, h: [s[3]], e: s[4] })) })),
    };
    A[n - 1] = {
      bloom: c.bl.map((b, i) => ({ lvl: LV[i], q: b[0], a: b[1] })),
      quiz: c.qz.map(q => ({ q: q[0], o: q[1], k: q[2], lvl: QL[q[3]] || q[3], out: q[4], e: q[5] })),
    };
  };
};
