// Scene-based SVG animations. Each animation: { h, scenes: [{ d: ms, cap: T(...), f: p => svg }] }
(() => {
  const G = '#006A4E', RD = '#F42A41', Y = '#E3A82B', B = '#1D5FA8', INK = '#10251D', MU = '#56695F', SOFT = '#E3EFE8', LINE = '#DCE6DE', PL = '#7A3E8E';
  const BD = '০১২৩৪৫৬৭৮৯';
  const b = n => String(n).replace(/[0-9]/g, d => BD[d]).replace(/-/g, '−');
  const cl = (v, a = 0, z = 1) => Math.max(a, Math.min(z, v));
  const lerp = (a, z, t) => a + (z - a) * t;
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const seg = (p, a, z) => ease(cl((p - a) / (z - a)));
  const R = (x, y, w, h, f, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${ex}/>`;
  const C = (x, y, r, f, ex = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`;
  const Ln = (x1, y1, x2, y2, s = INK, w = 2, ex = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
  const Tx = (x, y, t, sz = 16, f = INK, an = 'middle', ex = '') => `<text x="${x}" y="${y}" font-size="${sz}" fill="${f}" text-anchor="${an}" ${ex}>${t}</text>`;
  const P = (d, s = INK, f = 'none', w = 2, ex = '') => `<path d="${d}" stroke="${s}" fill="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const op = o => `opacity="${cl(o).toFixed(3)}"`;
  const arrowHead = (x, y, ang, s = INK, sz = 9) => { const a1 = ang + 2.6, a2 = ang - 2.6; return P(`M${x + sz * Math.cos(a1)} ${y + sz * Math.sin(a1)} L${x} ${y} L${x + sz * Math.cos(a2)} ${y + sz * Math.sin(a2)}`, s, 'none', 2.4); };
  const arcPath = (cx, cy, r, a0, a1) => { const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1); const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0; const sw = a1 > a0 ? 1 : 0; return `M${x0} ${y0} A${r} ${r} 0 ${large} ${sw} ${x1} ${y1}`; };
  const pie = (cx, cy, r, n, shaded, col, rot = 0, cut = 1) => { let s = C(cx, cy, r, '#fff', `stroke="${INK}" stroke-width="2"`); for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + rot + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n; if (i < shaded) s += P(`M${cx} ${cy} L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} Z`, INK, col, 1.5); } for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + rot + i * 2 * Math.PI / n; s += Ln(cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a), INK, 1.5, op(cut)); } return s; };
  const numberLine = (x0, x1, y, lo, hi, opts = {}) => { const W = (x1 - x0) / (hi - lo); let s = Ln(x0 - 14, y, x1 + 14, y, INK, 2) + arrowHead(x1 + 16, y, 0) + arrowHead(x0 - 16, y, Math.PI); for (let v = lo; v <= hi; v++) { const x = x0 + (v - lo) * W; const col = opts.color ? (v > 0 ? G : v < 0 ? RD : INK) : INK; s += Ln(x, y - 7, x, y + 7, col, 2) + Tx(x, y + 26, b(v), 14, col); } return s; };
  const nx = (x0, x1, lo, hi, v) => x0 + (v - lo) * (x1 - x0) / (hi - lo);
  const person = (x, y, col = B, face = 1) => C(x, y - 34, 8, '#F4C9A0') + Ln(x, y - 26, x, y - 10, col, 4) + Ln(x, y - 10, x - 6, y, col, 3) + Ln(x, y - 10, x + 6, y, col, 3) + Ln(x, y - 22, x + 9 * face, y - 15, col, 3) + C(x + 3 * face, y - 35, 1.6, INK);
  const hop = (x0, x1, y, h, t, col) => { const xm = (x0 + x1) / 2; const pts = []; for (let i = 0; i <= 20 * t; i++) { const u = i / 20; pts.push(`${lerp(x0, x1, u)} ${y - 4 * h * u * (1 - u)}`); } return pts.length > 1 ? P('M' + pts.join(' L'), col, 'none', 2.2) : ''; };
  const cup = (x, y, col, fill = 1) => P(`M${x - 14} ${y - 34} L${x - 10} ${y} L${x + 10} ${y} L${x + 14} ${y - 34}`, INK, '#fff', 2) + P(`M${x - 14 + 4 * (1 - fill)} ${y - 34 * fill} L${x - 10} ${y} L${x + 10} ${y} L${x + 14 - 4 * (1 - fill)} ${y - 34 * fill} Z`, 'none', col, 0);

  const A = {};

  // ---------- Chapter 1 ----------
  A.numgroup = { h: 230, scenes: [
    { d: 1200, cap: T('একটা বড় সংখ্যা: 123456789। কমা ছাড়া পড়া কঠিন, তাই না?', 'A big number: 123456789. Hard to read without commas, isn\'t it?', 'عدد كبير: 123456789. من الصعب قراءته دون فواصل، أليس كذلك؟'), f: p => digitsRow(0, 0, p) },
    { d: 1800, cap: T('দেশীয় রীতি: ডান দিক থেকে প্রথমে ৩টি অঙ্ক, তারপর ২টি ২টি করে কমা। পড়ি: ১২ কোটি ৩৪ লক্ষ ৫৬ হাজার ৭৮৯।', 'Bangladeshi system: from the right, first 3 digits, then commas after every 2. Read: 12 crore 34 lakh 56 thousand 789.', 'النظام البنغالي: من اليمين أولًا 3 أرقام، ثم فاصلة بعد كل رقمين. نقرأ: 12 كرور و34 لاك و56 ألفًا و789.'), f: p => digitsRow(p, 0, 1) },
    { d: 1800, cap: T('আন্তর্জাতিক রীতি: ডান দিক থেকে ৩টি ৩টি করে কমা। পড়ি: 123 million 456 thousand 789। মান একই, শুধু ভাগ করার নিয়ম আলাদা।', 'International system: commas after every 3 digits from the right. Read: 123 million 456 thousand 789. Same value, different grouping.', 'النظام الدولي: فاصلة بعد كل 3 أرقام من اليمين. نقرأ: 123 مليونًا و456 ألفًا و789. القيمة نفسها، والتقسيم مختلف.'), f: p => digitsRow(1 - p, p, 1) },
  ] };
  function digitsRow(desi, intl, show) {
    const d = '123456789'.split(''); const dg = [2, 4, 6], ig = [3, 6]; let x = 60, s = '';
    const xs = [];
    d.forEach((c, i) => { if (dg.includes(i)) x += 26 * desi; if (ig.includes(i)) x += 26 * intl; xs.push(x); s += R(x - 2, 70, 44, 56, i % 2 ? '#fff' : SOFT, `rx="8" stroke="${LINE}" ${op(show)}`) + Tx(x + 20, 110, b(c), 30, INK, 'middle', `font-weight="700" ${op(show)}`); x += 50; });
    dg.forEach(i => { s += Tx(xs[i] - 15, 122, ',', 34, RD, 'middle', op(desi)); });
    ig.forEach(i => { s += Tx(xs[i] - 15, 122, ',', 34, B, 'middle', op(intl)); });
    const lab = (i0, i1, t, col, o, y) => { const xa = xs[i0], xz = xs[i1] + 40; return P(`M${xa} ${y + 8} L${xa} ${y} L${xz} ${y} L${xz} ${y + 8}`, col, 'none', 2, op(o)) + Tx((xa + xz) / 2, y - 8, t, 15, col, 'middle', `font-weight="600" ${op(o)}`); };
    s += lab(0, 1, 'কোটি', RD, desi, 52) + lab(2, 3, 'লক্ষ', RD, desi, 52) + lab(4, 5, 'হাজার', RD, desi, 52) + lab(6, 8, 'শতক দশক একক', RD, desi, 52);
    const labB = (i0, i1, t, o) => { const xa = xs[i0], xz = xs[i1] + 40, y = 140; return P(`M${xa} ${y} L${xa} ${y + 8} L${xz} ${y + 8} L${xz} ${y}`, B, 'none', 2, op(o)) + Tx((xa + xz) / 2, y + 30, t, 15, B, 'middle', `font-weight="600" ${op(o)}`); };
    return s + labB(0, 2, 'million', intl) + labB(3, 5, 'thousand', intl) + labB(6, 8, 'ones', intl);
  }

  A.lcm = { h: 250, scenes: [
    { d: 2200, cap: T('লাল ব্যাঙ প্রতিবার ৪ ঘর লাফায়: ৪, ৮, ১২, ১৬, ২০, ২৪। এগুলো ৪-এর গুণিতক।', 'The red frog jumps 4 each time: 4, 8, 12, 16, 20, 24. These are multiples of 4.', 'الضفدع الأحمر يقفز 4 كل مرة: 4، 8، 12، 16، 20، 24. هذه مضاعفات العدد 4.'), f: p => lcmScene(p, 0, 0) },
    { d: 2200, cap: T('নীল ব্যাঙ প্রতিবার ৬ ঘর লাফায়: ৬, ১২, ১৮, ২৪। এগুলো ৬-এর গুণিতক।', 'The blue frog jumps 6 each time: 6, 12, 18, 24. These are multiples of 6.', 'الضفدع الأزرق يقفز 6 كل مرة: 6، 12، 18، 24. هذه مضاعفات العدد 6.'), f: p => lcmScene(1, p, 0) },
    { d: 1500, cap: T('দুজনেই ১২ আর ২৪-এ নামে। এরা সাধারণ গুণিতক। সবচেয়ে ছোটটি ১২, তাই ৪ ও ৬-এর ল.সা.গু. = ১২।', 'Both land on 12 and 24: common multiples. The smallest is 12, so the LCM of 4 and 6 is 12.', 'كلاهما يهبط عند 12 و24: مضاعفات مشتركة. أصغرها 12، إذن المضاعف المشترك الأصغر لـ 4 و6 هو 12.'), f: p => lcmScene(1, 1, p) },
  ] };
  function lcmScene(pa, pb, ph) {
    const x0 = 40, x1 = 560, y = 170; let s = Ln(x0 - 10, y, x1 + 10, y); for (let v = 0; v <= 24; v++) { const x = nx(x0, x1, 0, 24, v); s += Ln(x, y - 5, x, y + 5, MU, 1.5) + (v % 2 === 0 ? Tx(x, y + 24, b(v), 13, MU) : ''); }
    for (let j = 0; j < 6; j++) { const t = cl(pa * 6 - j); if (t > 0) s += hop(nx(x0, x1, 0, 24, 4 * j), nx(x0, x1, 0, 24, 4 * j + 4), y, 60, t, RD); }
    for (let j = 0; j < 4; j++) { const t = cl(pb * 4 - j); if (t > 0) s += hop(nx(x0, x1, 0, 24, 6 * j), nx(x0, x1, 0, 24, 6 * j + 6), y + 2, 100, t, B); }
    const fa = Math.min(24, Math.floor(pa * 6) * 4 + 4 * ease(cl(pa * 6 - Math.floor(pa * 6)))) ; const fb = Math.min(24, Math.floor(pb * 4) * 6 + 6 * ease(cl(pb * 4 - Math.floor(pb * 4))));
    s += C(nx(x0, x1, 0, 24, pa >= 1 ? 24 : fa), y - 8, 9, RD) + C(nx(x0, x1, 0, 24, pb >= 1 ? 24 : fb), y - 8 - (pb > 0 ? 0 : 0), 7, B, op(pb > 0 ? 1 : .3));
    [12, 24].forEach((v, i) => { const x = nx(x0, x1, 0, 24, v); s += C(x, y, 16, 'none', `stroke="${Y}" stroke-width="4" ${op(ph)}`); if (i === 0) s += Tx(x, 40, 'ল.সা.গু. = ১২', 22, G, 'middle', `font-weight="800" ${op(ph)}`); });
    s += Tx(30, 30, '৪-এর লাফ', 14, RD, 'start', op(pa ? 1 : .4)) + Tx(30, 50, '৬-এর লাফ', 14, B, 'start', op(pb ? 1 : .4));
    return s;
  }

  A.hcf = { h: 260, scenes: [
    { d: 1400, cap: T('১৮ সেমি × ১২ সেমি একটা কাগজ। সমান মাপের সবচেয়ে বড় বর্গ দিয়ে ঢাকতে চাই, কিছু বাদ যাবে না।', 'A sheet 18 cm × 12 cm. We want to cover it with the biggest equal squares, leaving nothing out.', 'ورقة 18 سم × 12 سم. نريد تغطيتها بأكبر مربعات متساوية دون أن يبقى شيء.'), f: p => hcfScene(0, p) },
    { d: 1600, cap: T('২ সেমির বর্গে ঢাকা যায় (৯ × ৬ = ৫৪টি)। ৩ সেমির বর্গেও যায় (৬ × ৪ = ২৪টি)।', '2 cm squares fit (9 × 6 = 54). 3 cm squares fit too (6 × 4 = 24).', 'مربعات 2 سم تناسب (9 × 6 = 54). ومربعات 3 سم تناسب أيضًا (6 × 4 = 24).'), f: p => hcfScene(p < .5 ? 2 : 3, cl(p < .5 ? p * 2 : (p - .5) * 2)) },
    { d: 1600, cap: T('৬ সেমির বর্গ সবচেয়ে বড় যা ঠিকঠাক বসে (৩ × ২ = ৬টি)। তাই ১৮ ও ১২-এর গ.সা.গু. = ৬।', '6 cm squares are the biggest that fit exactly (3 × 2 = 6). So the HCF of 18 and 12 is 6.', 'مربعات 6 سم هي الأكبر التي تناسب تمامًا (3 × 2 = 6). إذن القاسم المشترك الأكبر لـ 18 و12 هو 6.'), f: p => hcfScene(6, p) + Tx(300, 245, 'গ.সা.গু. = ৬', 22, G, 'middle', `font-weight="800" ${op(p)}`) },
  ] };
  function hcfScene(sz, p) {
    const u = 11, x0 = 300 - 9 * u, y0 = 30; let s = R(x0, y0, 18 * u, 12 * u, '#fff', `stroke="${INK}" stroke-width="2"`);
    s += Tx(300, y0 - 8, '১৮ সেমি', 14, MU) + Tx(x0 - 10, y0 + 6 * u, '১২', 14, MU, 'end');
    if (sz) { const nxs = 18 / sz, nys = 12 / sz, tot = nxs * nys, show = Math.round(tot * p); const col = sz === 6 ? G : sz === 3 ? B : Y; let k = 0; for (let j = 0; j < nys; j++) for (let i = 0; i < nxs; i++) { if (k++ < show) s += R(x0 + i * sz * u + 1.5, y0 + j * sz * u + 1.5, sz * u - 3, sz * u - 3, col, `rx="3" opacity=".75"`); } s += Tx(x0 + 18 * u + 14, y0 + 20, `${b(sz)} সেমি বর্গ`, 15, col, 'start', 'font-weight="700"') + Tx(x0 + 18 * u + 14, y0 + 42, `${b(show)}টি`, 15, col, 'start'); }
    return s;
  }

  A.fraction = { h: 240, scenes: [
    { d: 1400, cap: T('মা একটা রুটির {1/2} অংশ দিলেন, বাবা আরেকটা রুটির {1/4} অংশ। মোট কত হলো?', 'Mother gave {1/2} of a roti, father gave {1/4} of another. How much in total?', 'أعطت الأم {1/2} رغيف، وأعطى الأب {1/4} رغيف آخر. كم المجموع؟'), f: p => pie(150, 115, 75, 2, 1, Y, 0, 1) + Tx(150, 222, '{1/2}'.replace(/[{}]/g, ''), 20, INK) + Tx(300, 122, '+', 34, MU, 'middle', op(p)) + `<g ${op(p)}>` + pie(450, 115, 75, 4, 1, B) + Tx(450, 222, '1/4', 20) + '</g>' },
    { d: 1600, cap: T('হর সমান না হলে যোগ করা যায় না। {1/2} রুটিকে আবার অর্ধেক করে কাটলে হয় {2/4}। ছবিতে পরিমাণ একই!', 'We can\'t add until the denominators match. Cut the {1/2} again: it becomes {2/4}. Same amount in the picture!', 'لا نجمع حتى تتساوى المقامات. اقطع {1/2} مرة أخرى فيصبح {2/4}. الكمية نفسها في الصورة!'), f: p => pie(150, 115, 75, 2, 1, Y) + `<g ${op(p)}>` + pie(150, 115, 75, 4, 2, Y, 0, 1) + '</g>' + Tx(150, 222, p > .5 ? '2/4' : '1/2', 20, p > .5 ? RD : INK) + Tx(300, 122, '+', 34, MU) + pie(450, 115, 75, 4, 1, B) + Tx(450, 222, '1/4', 20) },
    { d: 1600, cap: T('এখন টুকরোগুলো এক রুটিতে রাখি: {2/4} + {1/4} = {3/4}। হর একই থাকে, লব যোগ হয়।', 'Now put the pieces on one roti: {2/4} + {1/4} = {3/4}. The denominator stays, the numerators add.', 'الآن نضع القطع على رغيف واحد: {2/4} + {1/4} = {3/4}. يبقى المقام ويُجمع البسط.'), f: p => { const x = lerp(450, 300, p), x2 = lerp(150, 300, p); return pie(x2, 115, 75, 4, 2, Y) + `<g ${op(1 - p)}>` + pie(x, 115, 75, 4, 1, B) + '</g>' + `<g ${op(p)}>` + pie(300, 115, 75, 4, 3, G) + '</g>' + Tx(300, 222, '2/4 + 1/4 = 3/4', 20, G, 'middle', `font-weight="700" ${op(p)}`); } },
  ] };

  // ---------- Chapter 2 ----------
  A.ratio = { h: 250, scenes: [
    { d: 1400, cap: T('আমের শরবত: ২ কাপ আমের রস আর ৩ কাপ পানি। রস : পানি = ২ : ৩।', 'Mango drink: 2 cups of mango juice and 3 cups of water. Juice : water = 2 : 3.', 'شراب المانجو: كوبان من عصير المانجو و3 أكواب ماء. العصير : الماء = 2 : 3.'), f: p => ratioScene(1, p, 0) },
    { d: 1600, cap: T('সব জগে ঢালি। স্বাদ নির্ভর করে অনুপাতের ওপর।', 'Pour everything into the jug. The taste depends on the ratio.', 'نسكب الكل في الإبريق. الطعم يعتمد على النسبة.'), f: p => ratioScene(1, 1, p) },
    { d: 1600, cap: T('বেশি মানুষের জন্য দ্বিগুণ: ৪ কাপ রস, ৬ কাপ পানি। ৪ : ৬ = ২ : ৩, তাই স্বাদ একই!', 'Double for more people: 4 cups juice, 6 cups water. 4 : 6 = 2 : 3, so the taste is the same!', 'ضاعف لعدد أكبر من الناس: 4 أكواب عصير و6 ماء. 4 : 6 = 2 : 3، فالطعم نفسه!'), f: p => ratioScene(2, p, 0) },
  ] };
  function ratioScene(k, show, pour) {
    let s = ''; const n1 = 2 * k, n2 = 3 * k, gap = k === 1 ? 46 : 32;
    for (let i = 0; i < n1; i++) { const o = cl(show * (n1 + n2) - i); const x = lerp(50 + i * gap, 470, pour), y = lerp(200, 110, pour); s += `<g ${op(o * (1 - pour))}>` + cup(x, y, Y) + '</g>'; }
    for (let i = 0; i < n2; i++) { const o = cl(show * (n1 + n2) - n1 - i); const x = lerp(50 + (n1 + i) * gap + 20, 470, pour), y = lerp(200, 110, pour); s += `<g ${op(o * (1 - pour))}>` + cup(x, y, '#7FB7E8') + '</g>'; }
    const lvl = k === 1 ? pour : 0;
    s += P('M420 90 L430 220 L520 220 L530 90 Z', INK, '#fff', 2.5) + R(431, 220 - 120 * lvl, 88, 120 * lvl, '#F2B544', 'opacity=".9"');
    s += Tx(475, 245, 'জগ', 14, MU);
    s += Tx(150, 40, `রস : পানি = ${b(n1)} : ${b(n2)}`, 22, k === 1 ? INK : G, 'middle', `font-weight="800" ${op(show)}`);
    return s;
  }

  A.share = { h: 260, scenes: [
    { d: 1200, cap: T('২০টি মার্বেল রিমা ও সজীবের মধ্যে ২ : ৩ অনুপাতে ভাগ করতে হবে।', '20 marbles must be shared between Rima and Sajib in the ratio 2 : 3.', 'يجب تقسيم 20 كرة زجاجية بين ريما وساجب بنسبة 2 : 3.'), f: p => shareScene(0, p) },
    { d: 2600, cap: T('প্রতি দফায় রিমা ২টি, সজীব ৩টি নেয়। এক দফায় ৫টি যায়। ২০ ÷ ৫ = ৪ দফা।', 'Each round Rima takes 2, Sajib takes 3. One round uses 5. 20 ÷ 5 = 4 rounds.', 'في كل جولة تأخذ ريما 2 ويأخذ ساجب 3. الجولة الواحدة تستعمل 5. 20 ÷ 5 = 4 جولات.'), f: p => shareScene(p, 1) },
    { d: 1400, cap: T('রিমা পেল ২ × ৪ = ৮টি, সজীব পেল ৩ × ৪ = ১২টি। মোট = ২০ ✓', 'Rima gets 2 × 4 = 8, Sajib gets 3 × 4 = 12. Total = 20 ✓', 'تحصل ريما على 2 × 4 = 8، ويحصل ساجب على 3 × 4 = 12. المجموع = 20 ✓'), f: p => shareScene(1, 1) + Tx(150, 245, 'রিমা: ৮টি', 20, RD, 'middle', `font-weight="800" ${op(p)}`) + Tx(450, 245, 'সজীব: ১২টি', 20, B, 'middle', `font-weight="800" ${op(p)}`) },
  ] };
  function shareScene(p, show) {
    let s = Tx(150, 28, 'রিমা (২)', 16, RD, 'middle', 'font-weight="700"') + Tx(450, 28, 'সজীব (৩)', 16, B, 'middle', 'font-weight="700"') + R(60, 40, 180, 170, '#FDF1F3', 'rx="16"') + R(360, 40, 180, 170, '#EEF4FB', 'rx="16"');
    const moved = Math.floor(p * 20 + 1e-9), frac = p * 20 - moved;
    for (let i = 0; i < 20; i++) {
      const round = Math.floor(i / 5), inR = i % 5, toR = inR < 2; const ix = toR ? round * 2 + inR : round * 3 + inR - 2;
      const tx = toR ? 85 + (ix % 4) * 40 : 385 + (ix % 4) * 40, ty = toR ? 70 + Math.floor(ix / 4) * 36 : 70 + Math.floor(ix / 4) * 36;
      const sx = 270 + (i % 4) * 15, sy = 70 + Math.floor(i / 4) * 26; const t = i < moved ? 1 : i === moved ? ease(frac) : 0;
      s += C(lerp(sx, tx, t), lerp(sy, ty, t), 10, toR && t > 0 ? RD : !toR && t > 0 ? B : Y, `stroke="#fff" stroke-width="2" ${op(show)}`);
    }
    return s;
  }

  A.percent = { h: 270, scenes: [
    { d: 1400, cap: T('শতকরা মানে "প্রতি ১০০-তে"। এখানে ১০০টি ঘর।', 'Percent means "out of every 100". Here are 100 squares.', 'النسبة المئوية تعني "من كل 100". هنا 100 مربع.'), f: p => pctGrid(p, 0) },
    { d: 1800, cap: T('১০০টির মধ্যে ২৫টি রঙিন করি। এটি ২৫%।', 'Colour 25 of the 100. That is 25%.', 'نلوّن 25 من 100. هذا 25%.'), f: p => pctGrid(1, p) },
    { d: 1400, cap: T('২৫% = {25/100} = {1/4}। অর্থাৎ চার ভাগের এক ভাগ!', '25% = {25/100} = {1/4}. That is one quarter!', '25% = {25/100} = {1/4}. أي الربع!'), f: p => pctGrid(1, 1) + Tx(470, 130, '২৫%', 34, G, 'middle', `font-weight="800" ${op(p)}`) + Tx(470, 175, '= ২৫/১০০ = ১/৪', 20, INK, 'middle', op(p)) },
  ] };
  function pctGrid(show, fill) { let s = ''; const k = Math.round(fill * 25); for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10; const o = cl(show * 100 - i); const on = r < 5 && c < 5 && (r * 5 + c) < k; s += R(60 + c * 22, 25 + r * 22, 19, 19, on ? G : '#fff', `rx="3" stroke="${LINE}" ${op(o)}`); } return s; }

  // ---------- Chapter 3 ----------
  A.intline = { h: 260, scenes: [
    { d: 1400, cap: T('সংখ্যারেখার মাঝখানে ০। ডানে ১, ২, ৩... এগুলো ধনাত্মক পূর্ণসংখ্যা।', '0 is in the middle of the number line. To the right are 1, 2, 3... the positive integers.', 'الصفر في منتصف خط الأعداد. على اليمين 1، 2، 3... وهي الأعداد الصحيحة الموجبة.'), f: p => intLine(p, 0, null) },
    { d: 1400, cap: T('বামে −১, −২, −৩... এগুলো ঋণাত্মক পূর্ণসংখ্যা। ০ ধনাত্মকও নয়, ঋণাত্মকও নয়।', 'To the left are −1, −2, −3... the negative integers. 0 is neither positive nor negative.', 'على اليسار −1، −2، −3... وهي الأعداد الصحيحة السالبة. الصفر ليس موجبًا ولا سالبًا.'), f: p => intLine(1, p, null) },
    { d: 2200, cap: T('শীতের রাতে তাপমাত্রা ৩° থেকে ৫° কমে হলো −২°। সংখ্যারেখায় বামে ৫ ঘর গেলাম।', 'On a winter night the temperature fell 5° from 3° to −2°. On the number line we moved 5 steps left.', 'في ليلة شتوية انخفضت الحرارة 5° من 3° إلى −2°. على خط الأعداد تحرّكنا 5 خطوات إلى اليسار.'), f: p => intLine(1, 1, lerp(3, -2, p)) },
  ] };
  function intLine(pp, pn, temp) {
    const x0 = 60, x1 = 540, y = 190; let s = Ln(x0 - 20, y, x1 + 20, y, INK, 2) + arrowHead(x1 + 22, y, 0) + arrowHead(x0 - 22, y, Math.PI);
    for (let v = -6; v <= 6; v++) { const x = nx(x0, x1, -6, 6, v); const o = v > 0 ? cl(pp * 6 - v + 1) : v < 0 ? cl(pn * 6 + v + 1) : 1; const col = v > 0 ? G : v < 0 ? RD : INK; s += `<g ${op(o)}>` + Ln(x, y - 8, x, y + 8, col, 2) + Tx(x, y + 28, b(v), 16, col, 'middle', 'font-weight="700"') + '</g>'; }
    if (temp !== null) { const tx = 300, top = 30, h = 120; s += R(tx - 9, top, 18, h, '#fff', `rx="9" stroke="${INK}" stroke-width="2"`) + C(tx, top + h + 8, 15, RD); const lv = (temp + 6) / 12; s += R(tx - 5, top + h * (1 - lv), 10, h * lv + 4, RD); s += Tx(tx + 24, top + h * (1 - lv) + 6, b(Math.round(temp * 10) / 10) + '°', 18, temp < 0 ? B : RD, 'start', 'font-weight="800"'); const mx = nx(x0, x1, -6, 6, temp); s += C(mx, y, 9, Y, `stroke="${INK}" stroke-width="2"`); }
    return s;
  }
  const walkScene = (start, steps, faceRight, backward, cap) => ({ d: 2400, cap, f: p => {
    const x0 = 60, x1 = 540, y = 200; let s = numberLine(x0, x1, y, -6, 6, { color: 1 });
    const pos = lerp(start, start + steps, ease(p)); const x = nx(x0, x1, -6, 6, pos);
    s += person(x, y - 10, B, faceRight ? 1 : -1);
    if (backward) s += Tx(x, y - 70, 'উল্টো হাঁটা', 13, RD, 'middle', 'font-weight="700"');
    s += Ln(nx(x0, x1, -6, 6, start), y - 6, x, y - 6, steps >= 0 ? G : RD, 5, 'opacity=".6"');
    return s; } });
  A.intadd = { h: 250, scenes: [
    walkScene(0, 3, true, false, T('৩ + (−৫): শূন্য থেকে শুরু। +৩ মানে ডানে ৩ ঘর হাঁটি।', '3 + (−5): start at zero. +3 means walk 3 steps right.', '3 + (−5): نبدأ من الصفر. +3 تعني المشي 3 خطوات إلى اليمين.')),
    walkScene(3, -5, false, false, T('এবার (−৫) যোগ: ঋণাত্মক যোগ মানে বামে ৫ ঘর হাঁটি।', 'Now add (−5): adding a negative means walk 5 steps left.', 'الآن نجمع (−5): جمع عدد سالب يعني المشي 5 خطوات إلى اليسار.')),
    { d: 1200, cap: T('আমরা থামলাম −২-এ। তাই ৩ + (−৫) = −২।', 'We stopped at −2. So 3 + (−5) = −2.', 'توقّفنا عند −2. إذن 3 + (−5) = −2.'), f: p => walkScene(3, -5, false, false).f(1) + Tx(300, 50, '৩ + (−৫) = −২', 26, RD, 'middle', `font-weight="800" ${op(p)}`) },
  ] };
  A.intsub = { h: 250, scenes: [
    walkScene(0, 2, true, false, T('২ − (−৩): আগে ডানে ২ ঘর হেঁটে ২-এ যাই।', '2 − (−3): first walk 2 steps right to 2.', '2 − (−3): أولًا نمشي خطوتين إلى اليمين حتى 2.')),
    walkScene(2, 3, false, true, T('বিয়োগ মানে মুখ ঘুরাও (বামে তাকাও)। কিন্তু −৩ মানে উল্টো হাঁটো, তাই পিছন দিকে ডানে ৩ ঘর যাই!', 'Subtract means turn around (face left). But −3 means walk backwards, so we go 3 steps to the right!', 'الطرح يعني الالتفات (ننظر إلى اليسار). لكن −3 تعني المشي إلى الخلف، فنتحرّك 3 خطوات إلى اليمين!')),
    { d: 1200, cap: T('আমরা থামলাম ৫-এ। তাই ২ − (−৩) = ২ + ৩ = ৫।', 'We stopped at 5. So 2 − (−3) = 2 + 3 = 5.', 'توقّفنا عند 5. إذن 2 − (−3) = 2 + 3 = 5.'), f: p => walkScene(2, 3, false, true).f(1) + Tx(300, 50, '২ − (−৩) = ৫', 26, G, 'middle', `font-weight="800" ${op(p)}`) },
  ] };

  // ---------- Chapter 4 ----------
  const mango = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${9 * s}" ry="${12 * s}" fill="${Y}" stroke="#B07D12" stroke-width="1.5"/>` + Ln(x, y - 12 * s, x + 3 * s, y - 17 * s, G, 2.5);
  A.algbox = { h: 250, scenes: [
    { d: 1600, cap: T('বাক্সে কতগুলো আম আছে জানি না, তাই নাম দিলাম x। বাক্স আর বাইরের ৩টি আম মিলিয়ে: x + 3।', 'We don\'t know how many mangoes are in the box, so we call it x. Box plus 3 loose mangoes: x + 3.', 'لا نعرف عدد حبات المانجو في الصندوق، فنسمّيه x. الصندوق مع 3 حبات خارجه: x + 3.'), f: p => boxScene(null, p) },
    { d: 1600, cap: T('বাক্স খুলে দেখি ৫টি আম। তাহলে x = 5, মোট 5 + 3 = 8টি।', 'Open the box: 5 mangoes. So x = 5, total 5 + 3 = 8.', 'نفتح الصندوق: 5 حبات. إذن x = 5، والمجموع 5 + 3 = 8.'), f: p => boxScene(5, p) },
    { d: 1600, cap: T('অন্য দিনে বাক্সে ৭টি। এবার x = 7, মোট 10টি। x-এর মান বদলায়, তাই x একটি চলক।', 'Another day the box holds 7. Now x = 7, total 10. The value of x changes, so x is a variable.', 'في يوم آخر يحتوي الصندوق على 7. الآن x = 7، والمجموع 10. قيمة x تتغيّر، لذا x متغيّر.'), f: p => boxScene(7, p) },
  ] };
  function boxScene(n, p) {
    let s = '';
    const open = n ? p : 0; s += R(70, 70, 190, 130, '#C98E4B', `rx="8" stroke="${INK}" stroke-width="2"`);
    s += `<g transform="rotate(${-35 * open} 70 70)">` + R(64, 52, 202, 22, '#B37A3B', `rx="5" stroke="${INK}" stroke-width="2"`) + '</g>';
    if (!n || open < .3) s += Tx(165, 150, 'x', 54, '#fff', 'middle', 'font-style="italic" font-weight="700"');
    if (n) for (let i = 0; i < n; i++) s += `<g ${op(cl(open * 2 - .6))}>` + mango(95 + (i % 4) * 44, 110 + Math.floor(i / 4) * 44) + '</g>';
    for (let i = 0; i < 3; i++) s += mango(320 + i * 40, 160);
    s += Tx(300, 150, '+', 30, MU);
    s += Tx(470, 110, n ? `x = ${b(n)}` : 'x + 3', 28, B, 'middle', 'font-weight="800" font-style="italic"');
    if (n) s += Tx(470, 160, `মোট = ${b(n + 3)}`, 22, G, 'middle', `font-weight="700" ${op(p)}`);
    return s;
  }

  A.terms = { h: 240, scenes: [
    { d: 1200, cap: T('একটি বীজগণিতীয় রাশি: 5x² + 3y − 7', 'An algebraic expression: 5x² + 3y − 7', 'عبارة جبرية: 5x² + 3y − 7'), f: p => termsScene(p, 0, 0) },
    { d: 1600, cap: T('+ বা − চিহ্ন দিয়ে আলাদা অংশগুলো হলো পদ। এখানে ৩টি পদ: 5x², 3y, −7।', 'Parts separated by + or − are terms. Here there are 3 terms: 5x², 3y, −7.', 'الأجزاء المفصولة بـ + أو − هي الحدود. هنا 3 حدود: 5x²، 3y، −7.'), f: p => termsScene(1, p, 0) },
    { d: 1800, cap: T('5x²-এ: 5 হলো সহগ (কতগুলো), x হলো চলক, ছোট 2 হলো সূচক (x × x)।', 'In 5x²: 5 is the coefficient (how many), x is the variable, the small 2 is the exponent (x × x).', 'في 5x²: العدد 5 هو المعامل (كم مرة)، وx هو المتغيّر، والعدد الصغير 2 هو الأُس (x × x).'), f: p => termsScene(1, 1, p) },
  ] };
  function termsScene(a, t, c) {
    let s = `<g ${op(a)}>` + Tx(150, 120, '5', 46, c ? RD : INK, 'middle', 'font-weight="700"') + Tx(185, 120, 'x', 46, c ? B : INK, 'middle', 'font-style="italic"') + Tx(212, 92, '2', 26, c ? PL : INK) + Tx(250, 120, '+', 40, MU) + Tx(300, 120, '3', 46) + Tx(330, 120, 'y', 46, INK, 'middle', 'font-style="italic"') + Tx(380, 120, '−', 40, MU) + Tx(425, 120, '7', 46) + '</g>';
    [[128, 98], [282, 70], [400, 50]].forEach(([x, w], i) => { s += R(x, 70, w, 66, 'none', `rx="12" stroke="${[G, B, Y][i]}" stroke-width="3" ${op(cl(t * 3 - i))}`) + Tx(x + w / 2, 160, 'পদ', 16, [G, B, Y][i], 'middle', op(cl(t * 3 - i))); });
    s += `<g ${op(c)}>` + Ln(150, 200, 150, 135, RD, 2) + Tx(150, 222, 'সহগ', 16, RD, 'middle', 'font-weight="700"') + Ln(186, 40, 186, 82, B, 2) + Tx(186, 32, 'চলক', 16, B, 'middle', 'font-weight="700"') + Ln(214, 70, 250, 40, PL, 2) + Tx(262, 36, 'সূচক', 16, PL, 'start', 'font-weight="700"') + '</g>';
    return s;
  }

  A.like = { h: 250, scenes: [
    { d: 1400, cap: T('ঝুড়িতে মিশে আছে: 3a + 2b + 4a − b। এখানে a = আপেল, b = কলা।', 'Mixed in a basket: 3a + 2b + 4a − b. Here a = apple, b = banana.', 'مختلطة في سلة: 3a + 2b + 4a − b. هنا a = تفاحة، b = موزة.'), f: p => likeScene(0, p) },
    { d: 1800, cap: T('একই রকম পদ (সদৃশ পদ) একসাথে রাখি: সব a এক দিকে, সব b আরেক দিকে।', 'Put the same kind of terms (like terms) together: all a on one side, all b on the other.', 'نضع الحدود المتشابهة معًا: كل a في جهة، وكل b في جهة أخرى.'), f: p => likeScene(p, 1) },
    { d: 1400, cap: T('a: 3 + 4 = 7টি। b: 2 − 1 = 1টি। উত্তর: 7a + b। আপেল আর কলা কখনো যোগ করে এক করা যায় না!', 'a: 3 + 4 = 7. b: 2 − 1 = 1. Answer: 7a + b. Apples and bananas can never be added into one!', 'a: 3 + 4 = 7. b: 2 − 1 = 1. الجواب: 7a + b. لا يمكن جمع التفاح والموز في شيء واحد!'), f: p => likeScene(1, 1) + Tx(300, 235, '= 7a + b', 26, G, 'middle', `font-weight="800" ${op(p)}`) },
  ] };
  function likeScene(t, show) {
    const items = [['a', 3], ['b', 2], ['a', 4], ['b', -1]]; let s = ''; let ia = 0, ib = 0, k = 0;
    items.forEach(([v, n], gi) => { for (let i = 0; i < Math.abs(n); i++) { const sx = 40 + gi * 135 + i * 26, sy = 80; const tx = v === 'a' ? 70 + (ia % 7) * 34 : 400 + (ib % 4) * 34; const ty = v === 'a' ? 160 : 160; const x = lerp(sx, tx, t), y = lerp(sy, ty, t); const neg = n < 0; const o = cl(show * 12 - k++);
      if (v === 'a') { s += `<g ${op(o)}>` + C(x, y, 12, RD) + Ln(x, y - 12, x + 2, y - 18, G, 2.5) + '</g>'; ia++; } else { s += `<g ${op(o * (neg ? 1 - t : 1))}>` + P(`M${x - 12} ${y - 6} Q${x} ${y + 14} ${x + 12} ${y - 6}`, '#B08900', 'none', 7) + (neg ? Ln(x - 14, y - 12, x + 14, y + 10, INK, 3) : '') + '</g>'; if (!neg) ib++; } } });
    s += Tx(300, 36, '3a + 2b + 4a − b', 24, INK, 'middle', `font-weight="700" ${op(show)}`);
    s += `<g ${op(t)}>` + R(50, 128, 250, 64, 'none', `rx="14" stroke="${RD}" stroke-dasharray="6 5" stroke-width="2"`) + R(380, 128, 120, 64, 'none', `rx="14" stroke="#B08900" stroke-dasharray="6 5" stroke-width="2"`) + Tx(175, 214, '7a', 20, RD, 'middle', 'font-weight="800"') + Tx(440, 214, '1b = b', 20, '#8A6B00', 'middle', 'font-weight="800"') + '</g>';
    return s;
  }

  // ---------- Chapter 5 ----------
  function balance(left, right, tilt = 0) {
    const cx = 300, top = 70; let s = P(`M${cx - 30} 235 L${cx} 195 L${cx + 30} 235 Z`, INK, '#9AA9A0', 2) + Ln(cx, 195, cx, top, INK, 4);
    const a = tilt * .12; const lx = cx - 170 * Math.cos(a), ly = top - 170 * Math.sin(a), rx = cx + 170 * Math.cos(a), ry = top + 170 * Math.sin(a);
    s += Ln(lx, ly, rx, ry, INK, 5) + C(cx, top, 7, Y);
    const pan = (x, y, content) => Ln(x, y, x - 60, y + 60, MU, 1.5) + Ln(x, y, x + 60, y + 60, MU, 1.5) + P(`M${x - 75} ${y + 60} Q${x} ${y + 85} ${x + 75} ${y + 60} Z`, INK, '#EEF3EF', 2) + content(x, y + 60);
    return s + pan(lx, ly, left) + pan(rx, ry, right);
  }
  const weights = (n, fade = 0, fo = 1) => (x, y) => { let s = ''; for (let i = 0; i < n; i++) { s += `<g ${op(i >= n - fade ? fo : 1)}>` + R(x - 62 + (i % 5) * 25, y - 22 - Math.floor(i / 5) * 22, 21, 20, B, 'rx="4"') + Tx(x - 51.5 + (i % 5) * 25, y - 7 - Math.floor(i / 5) * 22, '১', 12, '#fff') + '</g>'; } return s; };
  const xbox = (n = 1, val = null) => (x, y) => { let s = ''; for (let i = 0; i < n; i++) { s += R(x - 30 * n + i * 60 + 2, y - 46, 52, 44, val !== null ? SOFT : '#C98E4B', `rx="6" stroke="${INK}" stroke-width="2"`) + Tx(x - 30 * n + i * 60 + 28, y - 14, val !== null ? b(val) : 'x', 26, val !== null ? G : '#fff', 'middle', 'font-weight="800" font-style="italic"'); } return s; };
  A.balance1 = { h: 260, scenes: [
    { d: 1500, cap: T('দাঁড়িপাল্লা সমান: বাম দিকে x আর ৩টি বাটখারা, ডান দিকে ৮টি। লিখি: x + 3 = 8।', 'The scale is level: on the left x and 3 weights, on the right 8. We write: x + 3 = 8.', 'الميزان متوازن: على اليسار x و3 أثقال، وعلى اليمين 8. نكتب: x + 3 = 8.'), f: p => balance((x, y) => xbox()(x - 40, y) + weights(3)(x + 50, y), weights(8)) + Tx(300, 30, 'x + 3 = 8', 24, INK, 'middle', `font-weight="800" ${op(p)}`) },
    { d: 1800, cap: T('দুই দিক থেকে ৩টি করে বাটখারা সরাই। দুই পাশে সমান কাজ করলে পাল্লা সমান থাকে।', 'Remove 3 weights from both sides. Doing the same to both sides keeps the scale level.', 'نزيل 3 أثقال من الجانبين. عندما نفعل الشيء نفسه بالجانبين يبقى الميزان متوازنًا.'), f: p => balance((x, y) => xbox()(x - 40, y) + weights(3, 3, 1 - p)(x + 50, y), weights(8, 3, 1 - p)) + Tx(300, 30, 'x + 3 − 3 = 8 − 3', 24, INK, 'middle', 'font-weight="800"') },
    { d: 1500, cap: T('বাকি থাকে x = 5। বাক্স খুললে সত্যিই ৫! যাচাই: 5 + 3 = 8 ✓', 'What remains: x = 5. Open the box: really 5! Check: 5 + 3 = 8 ✓', 'يبقى x = 5. افتح الصندوق: إنه 5 فعلًا! تحقّق: 5 + 3 = 8 ✓'), f: p => balance(xbox(1, p > .5 ? 5 : null), weights(5)) + Tx(300, 30, 'x = 5', 26, G, 'middle', 'font-weight="800"') },
  ] };
  A.balance2 = { h: 260, scenes: [
    { d: 1500, cap: T('দুটি একই রকম বাক্স (2x) আর ডানে ১০টি বাটখারা: 2x = 10।', 'Two identical boxes (2x) and 10 weights on the right: 2x = 10.', 'صندوقان متماثلان (2x) و10 أثقال على اليمين: 2x = 10.'), f: p => balance(xbox(2), weights(10)) + Tx(300, 30, '2x = 10', 24, INK, 'middle', `font-weight="800" ${op(p)}`) },
    { d: 1800, cap: T('দুই দিককে ২ দিয়ে ভাগ করি: অর্ধেক বাক্স, অর্ধেক বাটখারা রাখি।', 'Divide both sides by 2: keep half the boxes and half the weights.', 'نقسم الجانبين على 2: نُبقي نصف الصناديق ونصف الأثقال.'), f: p => balance((x, y) => xbox(1)(x - 30 * p, y) + `<g ${op(1 - p)}>` + R(x + 2, y - 46, 52, 44, '#C98E4B', `rx="6" stroke="${INK}" stroke-width="2"`) + '</g>', (x, y) => weights(5)(x, y) + `<g ${op(1 - p)}>` + weights(5)(x, y - 44) + '</g>') + Tx(300, 30, '2x ÷ 2 = 10 ÷ 2', 24, INK, 'middle', 'font-weight="800"') },
    { d: 1400, cap: T('তাই x = 5। যাচাই: 2 × 5 = 10 ✓', 'So x = 5. Check: 2 × 5 = 10 ✓', 'إذن x = 5. تحقّق: 2 × 5 = 10 ✓'), f: p => balance(xbox(1, 5), weights(5)) + Tx(300, 30, 'x = 5', 26, G, 'middle', `font-weight="800" ${op(.4 + p)}`) },
  ] };

  // ---------- Chapter 6 ----------
  A.lines = { h: 230, scenes: [
    { d: 1100, cap: T('বিন্দু: শুধু অবস্থান, কোনো দৈর্ঘ্য নেই। পেন্সিলের ডগার ছোট্ট ফোঁটার মতো।', 'Point: only a position, no length. Like the tiny dot of a pencil tip.', 'النقطة: موضع فقط، بلا طول. مثل النقطة الصغيرة لرأس القلم.'), f: p => C(150, 115, 6 * p + .1, INK) + Tx(150, 100, 'A', 18, INK, 'middle', op(p)) },
    { d: 1400, cap: T('রেখাংশ AB: দুই প্রান্ত আছে, মাপা যায়। যেমন পেন্সিলের দৈর্ঘ্য।', 'Line segment AB: has two end points and can be measured. Like the length of a pencil.', 'القطعة المستقيمة AB: لها طرفان ويمكن قياسها. مثل طول القلم.'), f: p => C(150, 115, 6, INK) + Tx(150, 100, 'A', 18) + Ln(150, 115, lerp(150, 330, p), 115, G, 3) + C(330, 115, 6, INK, op(p)) + Tx(330, 100, 'B', 18, INK, 'middle', op(p)) },
    { d: 1400, cap: T('রশ্মি AB: এক প্রান্ত A, অন্য দিকে অসীম পর্যন্ত যায়। টর্চের আলোর মতো।', 'Ray AB: one end at A, goes on forever the other way. Like light from a torch.', 'الشعاع AB: له طرف واحد عند A، ويمتد بلا نهاية من الجهة الأخرى. مثل ضوء المصباح.'), f: p => C(150, 115, 6, INK) + Tx(150, 100, 'A', 18) + Ln(150, 115, lerp(330, 540, p), 115, B, 3) + arrowHead(lerp(330, 540, p) + 2, 115, 0, B) + C(330, 115, 6, INK) + Tx(330, 100, 'B', 18) },
    { d: 1400, cap: T('রেখা AB: দুই দিকেই অসীম পর্যন্ত যায়, তাই মাপা যায় না।', 'Line AB: goes on forever in both directions, so it cannot be measured.', 'المستقيم AB: يمتد بلا نهاية في الاتجاهين، لذا لا يمكن قياسه.'), f: p => Ln(lerp(150, 50, p), 115, 545, 115, RD, 3) + arrowHead(lerp(150, 50, p) - 2, 115, Math.PI, RD) + arrowHead(547, 115, 0, RD) + C(150, 115, 6, INK) + Tx(150, 100, 'A', 18) + C(330, 115, 6, INK) + Tx(330, 100, 'B', 18) },
  ] };
  const ANG = [[0, 40, 'সূক্ষ্মকোণ (৯০°-এর ছোট)', 'acute angle'], [40, 90, 'সমকোণ (ঠিক ৯০°)', 'right angle'], [90, 130, 'স্থূলকোণ (৯০° থেকে বড়, ১৮০°-এর ছোট)', 'obtuse angle'], [130, 180, 'সরলকোণ (ঠিক ১৮০°)', 'straight angle']];
  const angCaps = [T('ঘড়ির কাঁটার মতো একটি বাহু ঘুরছে। ৪০° হলে সূক্ষ্মকোণ।', 'One arm turns like a clock hand. At 40° it is an acute angle.', 'ذراع يدور مثل عقرب الساعة. عند 40° تكون زاوية حادة.'), T('ঠিক ৯০° হলে সমকোণ, খাতার কোণার মতো।', 'At exactly 90° it is a right angle, like the corner of a notebook.', 'عند 90° تمامًا تكون زاوية قائمة، مثل زاوية الدفتر.'), T('১৩০°: ৯০°-এর বেশি কিন্তু ১৮০°-এর কম, তাই স্থূলকোণ।', '130°: more than 90° but less than 180°, so an obtuse angle.', '130°: أكبر من 90° وأصغر من 180°، إذن زاوية منفرجة.'), T('১৮০° হলে দুই বাহু এক সরলরেখায়: সরলকোণ।', 'At 180° the two arms make a straight line: a straight angle.', 'عند 180° يكوّن الذراعان خطًا مستقيمًا: زاوية مستقيمة.')];
  A.angle = { h: 250, scenes: ANG.map(([a0, a1, nm], i) => ({ d: 1800, cap: angCaps[i], f: p => { const a = lerp(a0, a1, p) * Math.PI / 180; const cx = 300, cy = 200, r = 160; let s = Ln(cx, cy, cx + r, cy, INK, 4) + Ln(cx, cy, cx + r * Math.cos(-a), cy + r * Math.sin(-a), RD, 4) + C(cx, cy, 6, INK); if (a > .01) s += P(arcPath(cx, cy, 46, 0, -a).replace(/0 1 (\S+) (\S+)$/, '0 0 $1 $2'), G, 'none', 3); if (Math.abs(lerp(a0, a1, p) - 90) < .5) s += R(cx, cy - 22, 22, 22, 'none', `stroke="${G}" stroke-width="2.5"`); s += Tx(cx + 70 * Math.cos(-a / 2), cy + 70 * Math.sin(-a / 2) + 6, b(Math.round(lerp(a0, a1, p))) + '°', 20, G, 'middle', 'font-weight="800"'); s += Tx(300, 238, p > .9 ? nm : '', 18, RD, 'middle', 'font-weight="700"'); return s; } })) };
  A.shapes = { h: 250, scenes: [
    { d: 1600, cap: T('ত্রিভুজ: ৩টি বাহু, ৩টি কোণ, ৩টি শীর্ষবিন্দু। তিন কোণের যোগফল সবসময় ১৮০°।', 'Triangle: 3 sides, 3 angles, 3 vertices. The three angles always add up to 180°.', 'المثلث: 3 أضلاع و3 زوايا و3 رؤوس. مجموع زواياه الثلاث دائمًا 180°.'), f: p => drawPoly([[300, 40], [180, 210], [430, 210]], p, G) },
    { d: 1600, cap: T('চতুর্ভুজ: ৪টি বাহু, ৪টি কোণ। আয়ত আর বর্গ বিশেষ চতুর্ভুজ, এদের প্রতিটি কোণ সমকোণ।', 'Quadrilateral: 4 sides, 4 angles. Rectangles and squares are special ones where every angle is a right angle.', 'الشكل الرباعي: 4 أضلاع و4 زوايا. المستطيل والمربع حالتان خاصتان كل زاوية فيهما قائمة.'), f: p => drawPoly([[180, 50], [420, 50], [420, 200], [180, 200]], p, B) },
    { d: 1800, cap: T('বৃত্ত: কেন্দ্র থেকে পরিধির প্রতিটি বিন্দুর দূরত্ব সমান (ব্যাসার্ধ)। ব্যাস = ২ × ব্যাসার্ধ।', 'Circle: every point on it is the same distance (radius) from the centre. Diameter = 2 × radius.', 'الدائرة: كل نقطة عليها على البعد نفسه (نصف القطر) من المركز. القطر = 2 × نصف القطر.'), f: p => { const cx = 300, cy = 125, r = 95; let s = P(arcPath(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * Math.min(p * 1.4, .9999)), PL, 'none', 3) + C(cx, cy, 5, INK) + Tx(cx - 4, cy - 10, 'O', 15, INK, 'end'); const q = seg(p, .55, .8), q2 = seg(p, .8, 1); s += Ln(cx, cy, cx + r * q, cy, RD, 3) + Tx(cx + 48, cy - 8, 'ব্যাসার্ধ', 14, RD, 'middle', op(q)); s += Ln(cx - r * q2, cy + 2, cx, cy + 2, Y, 3) + Tx(cx, cy + 26, 'ব্যাস', 14, '#9A6B00', 'middle', op(q2)); return s; } },
  ] };
  function drawPoly(pts, p, col) { const n = pts.length; let s = ''; const tot = p * n; for (let i = 0; i < n; i++) { const t = cl(tot - i); if (t <= 0) continue; const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % n]; s += Ln(x0, y0, lerp(x0, x1, t), lerp(y0, y1, t), col, 3.5); } pts.forEach(([x, y], i) => { s += C(x, y, 5, INK, op(cl(tot - i + 1))) + Tx(x + (x < 300 ? -14 : 14), y + (y < 125 ? -6 : 18), 'ABCD'[i], 16, INK, 'middle', op(cl(tot - i + 1))); }); return s; }

  // ---------- Chapter 7 ----------
  const compass = (x, y, x2, y2, o = 1) => { const mx = (x + x2) / 2, my = Math.min(y, y2) - 70; return `<g ${op(o)}>` + Ln(x, y, mx, my, '#555', 3) + Ln(x2, y2, mx, my, '#555', 3) + C(mx, my, 6, '#333') + C(x2, y2, 3, B) + '</g>'; };
  A.copyseg = { h: 250, scenes: [
    { d: 1300, cap: T('AB রেখাংশ দেওয়া আছে। কম্পাসের কাঁটা A-তে, পেন্সিল B-তে রেখে মাপ নিই।', 'Segment AB is given. Put the compass point on A and the pencil on B to take the length.', 'القطعة AB معطاة. ضع رأس الفرجار على A والقلم على B لأخذ الطول.'), f: p => Ln(80, 80, 240, 80, INK, 3) + C(80, 80, 5, INK) + C(240, 80, 5, INK) + Tx(80, 66, 'A', 16) + Tx(240, 66, 'B', 16) + compass(80, 80, lerp(110, 240, p), 80) },
    { d: 1300, cap: T('একটি রেখা টেনে তার ওপর বিন্দু C নিই। কম্পাসের মাপ না বদলে কাঁটা C-তে বসাই।', 'Draw a line and mark a point C on it. Without changing the compass, put its point on C.', 'نرسم مستقيمًا ونعيّن عليه نقطة C. دون تغيير الفرجار نضع رأسه على C.'), f: p => Ln(80, 80, 240, 80, INK, 3) + Tx(80, 66, 'A', 16) + Tx(240, 66, 'B', 16) + Ln(60, 190, lerp(60, 560, p), 190, MU, 2) + C(140, 190, 5, INK, op(p)) + Tx(140, 214, 'C', 16, INK, 'middle', op(p)) + compass(lerp(80, 140, p), lerp(80, 190, p), lerp(240, 300, p), lerp(80, 190, p)) },
    { d: 1600, cap: T('একটা ছোট বৃত্তচাপ আঁকি। রেখাকে যেখানে কাটে সেটা D। তাহলে CD = AB।', 'Draw a small arc. Where it cuts the line is D. Then CD = AB.', 'نرسم قوسًا صغيرًا. حيث يقطع المستقيم تكون D. إذن CD = AB.'), f: p => { const a = lerp(-.5, .5, p); let s = Ln(80, 80, 240, 80, INK, 3) + Tx(80, 66, 'A', 16) + Tx(240, 66, 'B', 16) + Ln(60, 190, 560, 190, MU, 2) + C(140, 190, 5, INK) + Tx(140, 214, 'C', 16); s += P(arcPath(140, 190, 160, -.5, a), B, 'none', 2.5); s += compass(140, 190, 140 + 160 * Math.cos(a), 190 + 160 * Math.sin(a)); if (p > .5) s += C(300, 190, 5, RD) + Tx(300, 214, 'D', 16, RD) + Ln(140, 190, 300, 190, G, 4, op((p - .5) * 2)) + Tx(220, 236, 'CD = AB', 18, G, 'middle', `font-weight="800" ${op((p - .5) * 2)}`); return s; } },
  ] };
  A.bisect = { h: 270, scenes: [
    { d: 1600, cap: T('AB রেখাংশ। কম্পাসে AB-এর অর্ধেকের বেশি মাপ নিয়ে A কেন্দ্র করে ওপরে-নিচে চাপ আঁকি।', 'Segment AB. Open the compass to more than half of AB and, with centre A, draw arcs above and below.', 'القطعة AB. نفتح الفرجار أكثر من نصف AB، ومن المركز A نرسم قوسين فوق وتحت.'), f: p => bisectScene(p, 0, 0) },
    { d: 1600, cap: T('একই মাপে B কেন্দ্র করে আবার চাপ আঁকি। চাপগুলো P ও Q বিন্দুতে কাটে।', 'With the same opening and centre B, draw arcs again. They cross at points P and Q.', 'بالفتحة نفسها ومن المركز B نرسم قوسين مرة أخرى. يتقاطعان في النقطتين P وQ.'), f: p => bisectScene(1, p, 0) },
    { d: 1600, cap: T('P ও Q যোগ করি। AB-কে M বিন্দুতে কাটে: AM = MB। PQ হলো AB-এর লম্ব সমদ্বিখণ্ডক।', 'Join P and Q. It cuts AB at M: AM = MB. PQ is the perpendicular bisector of AB.', 'نصل P وQ. يقطع AB في M: AM = MB. المستقيم PQ هو العمود المنصّف للقطعة AB.'), f: p => bisectScene(1, 1, p) },
  ] };
  function bisectScene(pa, pb, pc) {
    const ax = 170, bx = 430, y = 140, r = 180; let s = Ln(ax, y, bx, y, INK, 3) + C(ax, y, 5, INK) + C(bx, y, 5, INK) + Tx(ax - 14, y + 6, 'A', 16, INK, 'end') + Tx(bx + 14, y + 6, 'B', 16, INK, 'start');
    const h = Math.sqrt(r * r - 130 * 130); const ang = Math.atan2(h, 130);
    if (pa > 0) { s += P(arcPath(ax, y, r, -ang - .25, -ang - .25 + .5 * pa), B, 'none', 2.2) + P(arcPath(ax, y, r, ang - .25, ang - .25 + .5 * pa), B, 'none', 2.2); }
    if (pb > 0) { s += P(arcPath(bx, y, r, Math.PI + ang + .25, Math.PI + ang + .25 - .5 * pb), RD, 'none', 2.2) + P(arcPath(bx, y, r, Math.PI - ang + .25, Math.PI - ang + .25 - .5 * pb), RD, 'none', 2.2); }
    if (pb >= 1) s += C(300, y - h, 5, INK) + C(300, y + h, 5, INK) + Tx(314, y - h + 4, 'P', 16, INK, 'start') + Tx(314, y + h + 6, 'Q', 16, INK, 'start');
    if (pc > 0) { s += Ln(300, y - h, 300, lerp(y - h, y + h, pc), G, 3); if (pc > .6) s += C(300, y, 6, Y) + Tx(288, y - 10, 'M', 16, '#8A6B00', 'end') + R(300, y - 16, 16, 16, 'none', `stroke="${G}" stroke-width="2"`) + Tx(235, y + 24, 'AM', 15, G) + Tx(365, y + 24, 'MB', 15, G); }
    return s;
  }
  A.protractor = { h: 260, scenes: [
    { d: 1200, cap: T('৬০° কোণ আঁকব। প্রথমে OA রশ্মি টানি।', 'We will draw a 60° angle. First draw ray OA.', 'سنرسم زاوية 60°. أولًا نرسم الشعاع OA.'), f: p => Ln(140, 210, lerp(140, 480, p), 210, INK, 3) + C(140, 210, 5, INK) + Tx(130, 232, 'O', 16) + Tx(480, 232, 'A', 16, INK, 'middle', op(p)) },
    { d: 1800, cap: T('চাঁদার কেন্দ্র O-তে, শূন্য দাগ OA বরাবর রাখি। ০ থেকে গুনে ৬০ দাগে একটি বিন্দু দিই।', 'Put the protractor\'s centre on O with its zero line along OA. Count from 0 and mark a point at 60.', 'نضع مركز المنقلة على O وخط الصفر على امتداد OA. نعدّ من 0 ونضع نقطة عند 60.'), f: p => { let s = Ln(140, 210, 480, 210, INK, 3) + C(140, 210, 5, INK) + Tx(130, 232, 'O', 16) + Tx(480, 232, 'A', 16); s += `<g ${op(p)}>` + P(arcPath(140, 210, 150, Math.PI, 2 * Math.PI) + ' Z', B, 'rgba(29,95,168,.08)', 2); for (let d = 0; d <= 180; d += 10) { const a = -d * Math.PI / 180; s += Ln(140 + 140 * Math.cos(a), 210 + 140 * Math.sin(a), 140 + 150 * Math.cos(a), 210 + 150 * Math.sin(a), B, 1.5); if (d % 30 === 0) s += Tx(140 + 124 * Math.cos(a), 210 + 124 * Math.sin(a) + 5, b(d), 11, B); } s += '</g>'; const a6 = -Math.PI / 3; if (p > .7) s += C(140 + 150 * Math.cos(a6), 210 + 150 * Math.sin(a6), 6, RD); return s; } },
    { d: 1500, cap: T('চাঁদা সরিয়ে O থেকে ওই বিন্দু পর্যন্ত রশ্মি OB টানি। ∠AOB = ৬০°।', 'Remove the protractor and draw ray OB from O through that point. ∠AOB = 60°.', 'نُبعد المنقلة ونرسم الشعاع OB من O مرورًا بتلك النقطة. ∠AOB = 60°.'), f: p => { const a6 = -Math.PI / 3; const L2 = lerp(0, 250, p); return Ln(140, 210, 480, 210, INK, 3) + C(140, 210, 5, INK) + Tx(130, 232, 'O', 16) + Tx(480, 232, 'A', 16) + C(140 + 150 * Math.cos(a6), 210 + 150 * Math.sin(a6), 6, RD) + Ln(140, 210, 140 + L2 * Math.cos(a6), 210 + L2 * Math.sin(a6), RD, 3) + Tx(140 + 262 * Math.cos(a6), 210 + 262 * Math.sin(a6), 'B', 16, INK, 'middle', op(p)) + P(arcPath(140, 210, 46, 0, a6).replace(/0 1 (\S+) (\S+)$/, '0 0 $1 $2'), G, 'none', 3) + Tx(205, 185, '৬০°', 18, G, 'middle', `font-weight="800" ${op(p)}`); } },
  ] };

  // ---------- Chapter 8 ----------
  const MARKS = [45, 40, 50, 42, 47, 45, 50, 40, 45];
  A.sort = { h: 250, scenes: [
    { d: 1300, cap: T('৯ জনের গণিতের নম্বর এলোমেলো: এটা অবিন্যস্ত উপাত্ত।', 'The maths marks of 9 students, jumbled: this is unordered data.', 'درجات الرياضيات لـ 9 طلاب مبعثرة: هذه بيانات غير مرتبة.'), f: p => sortScene(0, p, 0) },
    { d: 2000, cap: T('ছোট থেকে বড় ক্রমে সাজাই: এটা বিন্যস্ত উপাত্ত। এখন সহজে সিদ্ধান্ত নেওয়া যায়।', 'Arrange from smallest to largest: this is ordered data. Now it is easy to draw conclusions.', 'نرتّبها من الأصغر إلى الأكبر: هذه بيانات مرتبة. الآن يسهل استخلاص النتائج.'), f: p => sortScene(p, 1, 0) },
    { d: 1600, cap: T('মাঝের মানটি (৫ম) হলো মধ্যক = ৪৫। সবচেয়ে বেশিবার আসে ৪৫ (৩ বার), তাই প্রচুরক = ৪৫।', 'The middle value (5th) is the median = 45. 45 appears most often (3 times), so the mode = 45.', 'القيمة الوسطى (الخامسة) هي الوسيط = 45. يتكرر 45 أكثر (3 مرات)، إذن المنوال = 45.'), f: p => sortScene(1, 1, p) },
  ] };
  function sortScene(t, show, hl) {
    const sorted = MARKS.map((v, i) => [v, i]).sort((a, z) => a[0] - z[0] || a[1] - z[1]); const rank = []; sorted.forEach(([v, i], r) => { rank[i] = r; });
    let s = ''; MARKS.forEach((v, i) => { const x = lerp(50 + i * 58, 50 + rank[i] * 58, ease(t)); const y = lerp(80 + (i % 2) * 40, 110, ease(t)); const isMid = rank[i] === 4, is45 = v === 45; const col = hl && isMid ? G : hl && is45 ? Y : SOFT; s += `<g ${op(cl(show * 9 - i))}>` + R(x, y - 30, 50, 46, col, `rx="10" stroke="${LINE}"`) + Tx(x + 25, y + 2, b(v), 20, INK, 'middle', 'font-weight="700"') + '</g>'; });
    s += `<g ${op(hl)}>` + Tx(50 + 4 * 58 + 25, 175, '▲ মধ্যক', 15, G, 'middle', 'font-weight="700"') + Tx(300, 215, 'প্রচুরক = ৪৫ (৩ বার)', 18, '#8A6B00', 'middle', 'font-weight="700"') + '</g>';
    return s;
  }
  const FRUIT = [['আম', 7, Y], ['কাঁঠাল', 4, G], ['লিচু', 6, RD], ['কলা', 3, '#B08900']];
  A.bars = { h: 260, scenes: [
    { d: 1800, cap: T('ক্লাসে প্রিয় ফল জিজ্ঞেস করি। প্রতিটি উত্তরে একটা দাগ; প্রতি ৫ম দাগ আড়াআড়ি: এগুলো ট্যালি চিহ্ন।', 'Ask the class their favourite fruit. One mark per answer; every 5th mark crosses the others: these are tally marks.', 'نسأل الصف عن الفاكهة المفضلة. علامة لكل إجابة؛ والعلامة الخامسة تعبر الأربع: هذه علامات العدّ.'), f: p => barsScene(p, 0, 0) },
    { d: 1200, cap: T('দাগ গুনে গণসংখ্যা লিখি: আম ৭, কাঁঠাল ৪, লিচু ৬, কলা ৩।', 'Count the marks to write the frequency: mango 7, jackfruit 4, lychee 6, banana 3.', 'نعدّ العلامات لنكتب التكرار: مانجو 7، جاك فروت 4، ليتشي 6، موز 3.'), f: p => barsScene(1, p, 0) },
    { d: 1800, cap: T('গণসংখ্যা দিয়ে স্তম্ভলেখ আঁকি। এক নজরে বোঝা যায়, আম সবচেয়ে প্রিয়!', 'Draw a bar graph from the frequencies. At a glance: mango is the favourite!', 'نرسم تمثيلًا بالأعمدة من التكرارات. من نظرة واحدة: المانجو هي المفضّلة!'), f: p => barsScene(1, 1, p) },
  ] };
  function barsScene(tp, fp, bp) {
    let s = ''; FRUIT.forEach(([nm, n, col], i) => { const y = 40 + i * 50; s += Tx(20, y + 6, nm, 16, INK, 'start', 'font-weight="600"'); const k = Math.round(tp * n); for (let j = 0; j < k; j++) { const grp = Math.floor(j / 5), inG = j % 5; if (inG < 4) s += Ln(90 + grp * 46 + inG * 8, y - 10, 90 + grp * 46 + inG * 8, y + 12, INK, 2.5); else s += Ln(84 + grp * 46, y + 8, 122 + grp * 46, y - 8, RD, 2.5); } s += Tx(200, y + 7, b(n), 20, G, 'middle', `font-weight="800" ${op(fp)}`); });
    const bx = 280, by = 225; s += `<g ${op(Math.min(1, bp * 3))}>` + Ln(bx, by, 580, by, INK, 2) + Ln(bx, by, bx, 30, INK, 2) + '</g>';
    FRUIT.forEach(([nm, n, col], i) => { const h = n * 25 * ease(bp); s += R(bx + 20 + i * 72, by - h, 46, h, col, 'rx="4"') + Tx(bx + 43 + i * 72, by + 18, nm, 13, INK, 'middle', op(bp)) + Tx(bx + 43 + i * 72, by - h - 6, b(n), 14, INK, 'middle', op(bp)); });
    return s;
  }
  const STK = [4, 6, 2, 8];
  A.mean = { h: 250, scenes: [
    { d: 1200, cap: T('৪ বন্ধুর কাছে ৪, ৬, ২, ৮টি চকলেট।', '4 friends have 4, 6, 2 and 8 chocolates.', 'مع 4 أصدقاء 4 و6 و2 و8 قطع شوكولاتة.'), f: p => meanScene(0, p) },
    { d: 2200, cap: T('বেশি যার আছে সে কম যার আছে তাকে দেয়, যতক্ষণ না সবার সমান হয়। সবাই পেল ৫টি করে।', 'Those with more give to those with less until everyone has the same. Each gets 5.', 'مَن لديه أكثر يعطي مَن لديه أقل حتى يتساوى الجميع. يحصل كلٌّ على 5.'), f: p => meanScene(p, 1) },
    { d: 1400, cap: T('এটাই গড়: (৪ + ৬ + ২ + ৮) ÷ ৪ = ২০ ÷ ৪ = ৫।', 'This is the mean: (4 + 6 + 2 + 8) ÷ 4 = 20 ÷ 4 = 5.', 'هذا هو المتوسط: (4 + 6 + 2 + 8) ÷ 4 = 20 ÷ 4 = 5.'), f: p => meanScene(1, 1) + Tx(300, 34, 'গড় = ২০ ÷ ৪ = ৫', 24, G, 'middle', `font-weight="800" ${op(p)}`) },
  ] };
  function meanScene(t, show) { let s = Ln(80, 220, 520, 220, INK, 2); STK.forEach((n, i) => { const h = lerp(n, 5, ease(t)); const full = Math.floor(h + 1e-9), part = h - full; for (let j = 0; j < full; j++) s += R(110 + i * 105, 220 - (j + 1) * 20, 60, 17, '#8B4A2B', `rx="3" ${op(cl(show * 4 - i))}`); if (part > .02) s += R(110 + i * 105, 220 - (full + 1) * 20 + 17 * (1 - part), 60, 17 * part, '#8B4A2B', `rx="3" opacity=".6"`); s += Tx(140 + i * 105, 240, b(Math.round(h * 10) / 10), 16, INK, 'middle', op(cl(show * 4 - i))); }); if (t > .98) s += Ln(95, 120, 505, 120, G, 2, 'stroke-dasharray="7 5"'); return s; }

  window.ANIMS = A;

  // ---------- player ----------
  window.mountAnim = (el, id, L) => {
    const def = A[id]; if (!def) { el.innerHTML = ''; return null; }
    const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.innerHTML = `<div class="anim"><button class="bigplay" type="button" data-a="play" aria-label="চালাও">▶<small>দেখো ও শোনো</small></button><svg viewBox="0 0 600 ${def.h}" role="img" aria-label="অ্যানিমেশন"></svg><div class="cap" aria-live="polite"></div>
      <div class="ctl"><button class="navbtn" data-a="prev" type="button" aria-label="আগের দৃশ্য">⏮</button><button class="navbtn" data-a="play" type="button">⏸ থামাও</button><button class="navbtn" data-a="next" type="button" aria-label="পরের দৃশ্য">⏭</button><button class="navbtn" data-a="again" type="button">⟲ আবার দেখি</button>${window.AalSound ? AalSound.button() : ''}<span class="dots">${def.scenes.map(() => '<i></i>').join('')}</span></div></div>`;
    const svg = el.querySelector('svg'), cap = el.querySelector('.cap'), playBtn = el.querySelector('.ctl [data-a="play"]'), dots = [...el.querySelectorAll('.dots i')];
    const SND = window.AalSound;
    let i = 0, t0 = 0, playing = false, raf = 0, hold = 0, alive = true, pAt = 0, talking = false, started = false;
    const speak = () => { if (!SND || !started) return; SND.chime('scene'); talking = true; SND.say(SND.teach(def.scenes[i].cap, i, def.scenes.length, null), () => { talking = false; }, window.aalMedium && aalMedium()); };
    const draw = p => { pAt = p; try { svg.innerHTML = def.scenes[i].f(p); } catch (e) { console.error(id, e); } };
    const setScene = k => { i = Math.max(0, Math.min(def.scenes.length - 1, k)); cap.innerHTML = L(def.scenes[i].cap); dots.forEach((d, j) => d.classList.toggle('on', j <= i)); t0 = performance.now(); hold = 0; if (playing) speak(); };
    const loop = now => {
      if (!alive) return;
      if (playing) {
        const d = def.scenes[i].d; const p = Math.min(1, (now - t0) / d); draw(p);
        if (p >= 1 && !talking) { if (!hold) hold = now; if (now - hold > 1200) { if (i < def.scenes.length - 1) setScene(i + 1); else { playing = false; playBtn.textContent = '▶ চালাও'; if (SND) SND.chime('done'); } } }
      }
      raf = requestAnimationFrame(loop);
    };
    el.querySelector('.ctl').addEventListener('click', e => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      const act = a.dataset.a;
      if (act === 'play') { if (playing) { playing = false; talking = false; if (SND) SND.hush(); a.textContent = '▶ চালাও'; } else { const first = !started; started = true; playing = true; a.textContent = '⏸ থামাও'; el.querySelector('.anim').classList.add('live'); if (first || (i === def.scenes.length - 1 && pAt >= 1)) setScene(first ? i : 0); else { t0 = performance.now() - pAt * def.scenes[i].d; speak(); } } }
      if (act === 'again') { started = true; el.querySelector('.anim').classList.add('live'); playing = true; playBtn.textContent = '⏸ থামাও'; setScene(0); }
      if (act === 'next') { setScene(i + 1); if (!playing) draw(1); }
      if (act === 'prev') { setScene(i - 1); if (!playing) draw(1); }
    });
    el.querySelector('.bigplay').addEventListener('click', () => playBtn.click());
    if (SND) SND.wire(el);
    setScene(0); draw(1);
    playBtn.textContent = '▶ চালাও';
    raf = requestAnimationFrame(loop);
    return { stop() { alive = false; cancelAnimationFrame(raf); if (SND) SND.hush(); } };
  };
})();
