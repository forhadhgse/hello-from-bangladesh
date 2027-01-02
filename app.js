(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const app = $('app');
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- language ----------
  let LANG = LS.get('aal.lang', 'en') === 'bn' ? 'bn' : 'en';   // 'bn' = main language only, 'en' = main + second language
  // The student's textbook version (medium): 'bn' = Bangla version, 'en' = English version.
  // It decides the main language: Bangla version shows Bangla → English; English version shows English → Bangla.
  // School subjects are in Bangla and English only. Arabic belongs to the language section; the one textbook that
  // teaches Arabic (সচিত্র আরবি পাঠ) keeps its Arabic lines, because Arabic is its subject matter.
  let MEDIUM = LS.get('aal.medium', 'bn');
  window.aalMedium = () => MEDIUM;

  // ---------- on-site text editing (admins) ----------
  // Every text is a {bn, en, ar} object. Its key is a hash of its ORIGINAL words, so an edit saved on the server
  // finds the same text again on every device. Edits are applied to the course data when the site loads.
  let EDITING = false, EDITS = {};
  const KEYMAP = {};                         // key -> list of text objects shown with that key
  const hashTxt = t => {
    const s = `${t.bn || ''}\u0001${t.en || ''}\u0001${t.ar || ''}`;
    let a = 2166136261, b = 5381;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = (Math.imul(b, 33) ^ c) | 0; }
    return 'e' + (a >>> 0).toString(36) + (b >>> 0).toString(36);
  };
  const isTxt = o => o && typeof o === 'object' && typeof o.bn === 'string' && ('en' in o) && !Array.isArray(o);
  function markTxt(o) {
    if (!o.__k) {
      Object.defineProperty(o, '__o', { value: { bn: o.bn, en: o.en, ar: o.ar }, enumerable: false });
      Object.defineProperty(o, '__k', { value: hashTxt(o), enumerable: false });
    }
    const e = EDITS[o.__k];
    const src = e || o.__o;
    o.bn = src.bn || ''; o.en = src.en || ''; if (src.ar != null || o.__o.ar != null) o.ar = src.ar || '';
    return o;
  }
  const regKey = t => { if (!isTxt(t)) return ''; if (!t.__k) markTxt(t); (KEYMAP[t.__k] = KEYMAP[t.__k] || new Set()).add(t); return t.__k; };
  function applyEdits() {
    const seen = new Set();
    const walk = o => {
      if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
      if (isTxt(o)) { markTxt(o); (KEYMAP[o.__k] = KEYMAP[o.__k] || new Set()).add(o); return; }
      (Array.isArray(o) ? o : Object.values(o)).forEach(walk);
    };
    [window.CHAPTERS, window.ASSESS, window.SUBJECTS, window.CLASSES].forEach(walk);
  }
  { const T0 = window.T; window.T = (bn, en, ar) => markTxt(T0(bn, en, ar)); }
  EDITS = LS.get('aal.edits', {}) || {};
  applyEdits();
  window.aalLang = () => LANG;
  const DIG = { bn: '০১২৩৪৫৬৭৮৯', ar: '٠١٢٣٤٥٦٧٨٩' };
  const digits = (s, lang) => DIG[lang] ? String(s).replace(/[0-9]/g, d => DIG[lang][d]) : String(s);
  const fmt = (s, lang) => {
    let t = esc(digits(s, lang));
    t = t.replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    return t.replace(/\n/g, '<br>');
  };
  const enDigits = s => String(s).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  // a short Bangla label shown inside English text: Latin digits and English unit names
  const EN_UNITS = [['সেন্টিমিটার', 'centimetre'], ['মিলিমিটার', 'millimetre'], ['কিলোমিটার', 'kilometre'], ['কিলোগ্রাম', 'kilogram'], ['মিলিগ্রাম', 'milligram'], ['গ্রাম', 'gram'], ['মিটার', 'metre'], ['সেকেন্ড', 'second'], ['মিনিট', 'minute'], ['ঘণ্টা', 'hour'], ['লিটার', 'litre'], ['বিঘত', 'hand span']];
  const enLabel = s => { let t = enDigits(s); EN_UNITS.forEach(([b, e]) => { t = t.split(b).join(e); }); return t; };
  const arBook = () => SID === 'arabic' && /^\/c\/\d+\/arabic(\/|$)/.test(path());
  // L(): show a text in the version's own language first, then the second language (Bangla/English)
  const L = (t, inline) => {
    if (t == null) return '';
    if (typeof t === 'string') t = { bn: t };
    const sep = inline ? '<span class="sep" aria-hidden="true"> · </span>' : '';
    const pr = (fn, s, cls) => { const v = window[fn] ? window[fn](s) : ''; return v ? `<span class="t-pr ${cls}" lang="bn">(${esc(v)})</span>` : ''; };
    const noEn = MEDIUM === 'en' && !t.en;   // English version, text with no English: keep its digits Latin
    const bnS = `<span class="t-bn">${noEn ? fmt(enDigits(t.bn), 'en') : fmt(t.bn, 'bn')}</span>`;
    const enS = t.en ? `<span class="t-en" lang="en">${fmt(t.en, 'en')}</span>${MEDIUM === 'en' ? '' : pr('pronEn', t.en, 'pr-en')}` : '';
    const arS = t.ar && LANG !== 'bn' && arBook() ? `<bdi class="t-ar" lang="ar" dir="rtl">${fmt(t.ar, 'ar')}</bdi>${pr('pronAr', t.ar, 'pr-ar')}` : '';
    const order = MEDIUM === 'en' && enS ? [enS, bnS] : [bnS, enS];
    let h = [...order.slice(0, LANG === 'bn' ? 1 : 2), arS].filter(Boolean).join(sep);
    return `<span class="tri${inline ? ' inl' : ''}"${EDITING ? ` data-ek="${regKey(t)}"` : ''}>${h}</span>`;
  };
  const bn = n => digits(n, 'bn');
  // English version: the lesson pages' own words (buttons, marks, labels) and digits in English.
  // Lesson texts (.tri), word lists and what the student types are never touched.
  const N_ = '([0-9.,/]+)', EN_UI = [
    ['উত্তর দেওয়া হয়েছে', 'answered'], [`${N_} উত্তর দেওয়া হয়েছে`, '$1 answered'], ['উত্তর দেওয়া হয়নি', 'Not answered'], ['তোমার উত্তর:', 'Your answer:'], ['সঠিক উত্তর:', 'Right answer:'], ['\\(কিছু লেখা হয়নি\\)', '(nothing written)'],
    [`${N_}টি প্রশ্নের উত্তর বাকি \\(লাল দাগ দেওয়া\\)।.*ভুল ধরা হবে।`, '$1 question(s) left (marked in red). To submit anyway, press "Submit" again; the rest will count as wrong.'],
    [`${N_}টি প্রশ্নের উত্তর বাকি \\(লাল দাগ দেওয়া\\)।.*`, '$1 question(s) left (marked in red). To submit anyway, press "Submit" again.'],
    ['⏱️ ([0-9]+) মিনিট ([0-9]+) সেকেন্ড · (.*)', '⏱️ $1 min $2 s · $3'], [`অধ্যায় ${N_} · ${N_}`, 'Chapter $1 · $2'], [`অধ্যায় ${N_} · ${N_} নম্বর`, 'Chapter $1 · $2 marks'], [`অধ্যায় ${N_}`, 'Chapter $1'], [`অধ্যায় ${N_}-এর কুইজ →`, 'Chapter $1 quiz →'], ['🎯 অধ্যায় ১-এর কুইজ দাও|🎯 অধ্যায় 1-এর কুইজ দাও', '🎯 Take the Chapter 1 quiz'],
    ['পরের (অঙ্ক|প্রশ্ন) →', 'Next question →'], ['ফলাফল দেখো →', 'See your result →'], ['উত্তর', 'Answer'], ['উত্তর লেখো', 'Write your answer'], ['যাচাই', 'Check'], ['🆘 আটকে গেছি', '🆘 I am stuck'], ['আটকে গেছি', 'I am stuck'], [`ইঙ্গিত ${N_}:`, 'Hint $1:'], ['🆘 আরেকটু সাহায্য', '🆘 A little more help'], ['🆘 ধাপটা বুঝিয়ে দাও', '🆘 Explain this step'], ['✓ বোঝানো হয়েছে', '✓ Explained'],
    [`উদাহরণ ${N_}`, 'Example $1'], [`ধাপ ${N_}:`, 'Step $1:'], ['✅ উত্তর:', '✅ Answer:'], ['🎖️ ব্যাজ জিতেছ!', '🎖️ You won the badge!'], ['এই অধ্যায়ের পাঠ', 'Lessons of this chapter'],
    ['দেখো ও শোনো', 'Watch and listen'], ['চালাও', 'Play'], ['▶ চালাও', '▶ Play'], ['⏸ থামাও', '⏸ Pause'], ['⟲ আবার দেখি', '⟲ Watch again'], ['🔊 শব্দ', '🔊 Sound'], ['🔇 শব্দ বন্ধ', '🔇 Sound off'], [`দৃশ্য ${N_}`, 'Scene $1'],
    ['শিক্ষকের জন্য:', 'For the teacher:'], ['জ্ঞান', 'Knowledge'], ['অনুধাবন', 'Comprehension'], ['প্রয়োগ', 'Application'], ['উচ্চতর দক্ষতা', 'Higher-order skills'],
    ['প্রথম তিনটি প্রশ্ন \\(মনে রাখা.*', 'The first three questions (remember, understand, apply) match the knowledge, comprehension and application parts of a creative question; the last three (analyse, evaluate, create) are higher-order skills. A "create" question can have more than one right answer: judge the reasoning and the working. They can be set as group work or homework.'],
    ['👩‍🏫 শিক্ষক হিসেবে দেখছেন:.*', '👩‍🏫 You are viewing as a teacher: students can open this after finishing every chapter quiz.'], ['বিভাগ', 'Section'], ['প্রশ্ন', 'Questions'], ['নম্বর', 'Marks'], ['মোট', 'Total'],
    ['ক\\. বহুনির্বাচনি( \\(MCQ\\))?', 'A. Multiple choice$1'], ['খ\\. সত্য/মিথ্যা', 'B. True or false'], ['গ\\. সংক্ষিপ্ত উত্তর', 'C. Short answers'], ['ঘ\\. রচনামূলক \\(সৃজনশীল\\)', 'D. Long answers (creative)'], ['গ\\. সংক্ষিপ্ত উত্তর \\(নিজে মূল্যায়িত\\)', 'C. Short answers (self-marked)'], ['ঘ\\. রচনামূলক \\(নিজে মূল্যায়িত\\)', 'D. Long answers (self-marked)'],
    ['ক\\.', 'A.'], ['খ\\.', 'B.'], ['গ\\.', 'C.'], ['ঘ\\.', 'D.'], [`\\(${N_}টি × ${N_} = ${N_} নম্বর\\)`, '($1 × $2 = $3 marks)'],
    [`⏱️ সম্ভাব্য সময়: প্রায় ${N_} মিনিট। ${N_}টি অধ্যায়ের.*`, '⏱️ Expected time: about $1 minutes. The questions cover the learning outcomes of all $2 chapters. If you leave while writing, your answers stay saved on this phone.'],
    ['নমুনার সঙ্গে মিলিয়ে নিজের নম্বর দাও:', 'Compare with the sample and give yourself a mark:'], ['এখানে উত্তর লেখো.*', 'Write your answer here (or write in your notebook and put the main points here)'],
    ...[['পূর্ণ উত্তর', 'Full answer'], ['আংশিক', 'Partly'], ['হয়নি', 'Not yet'], ['পূর্ণ ও যুক্তিসহ', 'Full, with reasons'], ['বেশিরভাগ ঠিক', 'Mostly right'], ['কিছুটা', 'A little']].map(([b, e]) => [`${b} \\(${N_}\\)`, `${e} ($1)`]),
    ['শিখনফলের হিসাব ক ও খ.*', 'Learning outcomes are worked out from sections A and B; you marked sections C and D yourself against the sample answers. You can show those answers to your teacher.'], ['গ ও ঘ বিভাগের প্রতিটি উত্তরে.*', 'Give yourself a mark for every answer in sections C and D by comparing with the sample (marked in red).'],
    ['দেওয়া হয়নি', 'Not taken'], ['প্রতিটি কুইজের সর্বশেষ চেষ্টা থেকে হিসাব।', 'Worked out from your latest try at each quiz.'], ['📖 আবার শিখি', '📖 Learn it again'], ['🎯 কুইজ', '🎯 Quiz'], ['অধ্যায়', 'Chapter'], ['সেরা নম্বর', 'Best score'], ['কতবার', 'Tries'],
  ].map(([b, e]) => [new RegExp(`^(?:${b.normalize('NFC')})$`, 's'), e]);
  const enText = s => { const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), t = enDigits(m[2]).normalize('NFC'); for (const [re, e] of EN_UI) if (re.test(t)) return m[1] + t.replace(re, e) + m[3]; return /[\u0980-\u09E5]/.test(s) ? s : enDigits(s); };
  const EN_SKIP = '.tri,.gloss td:first-child + td,.terms,#l2box,.cover,textarea,script,style,#app [lang="bn"]';
  function enUI(root) {
    if (MEDIUM !== 'en' || !/^\/c\//.test(path())) return;
    const fix = n => { if (/[\u0980-\u09FF]/.test(n.data) && n.parentElement && !n.parentElement.closest(EN_SKIP)) { const v = enText(n.data); if (v !== n.data) n.data = v; } };
    if (root.nodeType === 3) return fix(root);
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) fix(w.currentNode);
    [root, ...root.querySelectorAll('[placeholder]')].forEach(x => { if (x.placeholder) { const v = enText(x.placeholder); if (v !== x.placeholder) x.placeholder = v; } });
  }
  new MutationObserver(ms => ms.forEach(m => m.type === 'characterData' ? enUI(m.target) : m.addedNodes.forEach(enUI))).observe(app, { childList: true, subtree: true, characterData: true });
  // Starting page of each chapter in the NCTB 2026 Class 6 Mathematics book (Bangla version); PDF page = book page + 5
  const BOOK_PAGE = [1, 38, 59, 76, 95, 106, 124, 137], BOOK_ANS = 150, PDF_OFF = 5;
  // The subject being viewed: set by the router from #/c/:class/:subject.
  let CLS = 6, SID = 'math', B = '/c/6/math', K = '6-math';
  const SUBJ = () => (CLASSES.find(c => c.id === CLS) || CLASSES[0]).subjects.find(x => x.id === SID) || { id: SID, name: T(SID, SID, SID), bv: '', ev: '' };
  const META = () => (window.BOOKMETA || {})[K] || (K === '6-math' ? { pages: BOOK_PAGE, off: PDF_OFF, ans: BOOK_ANS } : { pages: [] });
  const QW = () => (SID === 'math' ? T('অঙ্ক', 'problem', 'مسألة') : T('প্রশ্ন', 'question', 'سؤال'));
  const BN_ORD = ['প্রথম', 'দ্বিতীয়', 'তৃতীয়', 'চতুর্থ', 'পঞ্চম', 'ষষ্ঠ', 'সপ্তম', 'অষ্টম', 'নবম', 'দশম', 'একাদশ', 'দ্বাদশ', 'ত্রয়োদশ', 'চতুর্দশ', 'পঞ্চদশ'];

  const MSG = {
    right: [T('দারুণ! একদম ঠিক।', 'Excellent! Exactly right.', 'ممتاز! إجابة صحيحة تمامًا.'), T('বাহ! তুমি পেরেছ।', 'Wow! You did it.', 'رائع! لقد نجحت.'), T('চমৎকার! এগিয়ে চলো।', 'Great! Keep going.', 'أحسنت! واصل التقدّم.')],
    wrong: [T('প্রায় হয়েছে! আরেকবার ভেবে দেখো।', 'Almost! Think once more.', 'اقتربت! فكّر مرة أخرى.'), T('এখনো মেলেনি। ভয় নেই, আবার চেষ্টা করো।', 'Not yet. No worries, try again.', 'ليس بعد. لا بأس، حاول مرة أخرى.')],
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- accounts (online, synced through /api) ----------
  // Older device-only accounts (aal.accounts) are kept only so they can be moved online once.
  const legacy = () => LS.get('aal.accounts', []);
  const me = () => LS.get('aal.user', null);
  const token = () => LS.get('aal.token', null);
  async function hashPin(pin) {
    const data = new TextEncoder().encode('aalonova:' + pin);
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 2166136261; for (const b of data) { h ^= b; h = Math.imul(h, 16777619); } return 'f' + (h >>> 0).toString(16);
  }
  async function api(path, method = 'GET', body) {
    const headers = { 'Content-Type': 'application/json' };
    if (token()) headers.Authorization = 'Bearer ' + token();
    let r;
    try { r = await fetch('/api/' + path, { method, headers, body: body ? JSON.stringify(body) : undefined }); }
    catch (e) { return { ok: false, error: 'offline' }; }
    let j = {}; try { j = await r.json(); } catch (e) {}
    if (r.status === 401 && path !== 'login') { if (token()) { LS.del('aal.token'); LS.del('aal.user'); } }
    return r.ok ? j : { ok: false, error: j.error || 'server', status: r.status };
  }
  const progKey = () => 'aal.prog.' + (me() ? me().id : 'x');
  const prog = () => LS.get(progKey(), {});
  const mergeProg = (a, b) => { const p = { ...a }; Object.entries(b || {}).forEach(([k, v]) => { if (!p[k] || p[k] < v) p[k] = v; }); return p; };
  const setStars = (pid, s) => {
    const p = prog(); if (!p[pid] || p[pid] < s) { p[pid] = s; LS.set(progKey(), p); }
    const pend = LS.get('aal.pending', {}); pend[pid] = Math.max(pend[pid] || 0, s); LS.set('aal.pending', pend);
    syncPending();
  };
  async function syncPending() {
    const pend = LS.get('aal.pending', {});
    if (!token() || !Object.keys(pend).length) return;
    const r = await api('progress', 'POST', { progress: pend });
    if (r.ok) { LS.set('aal.pending', {}); LS.set(progKey(), mergeProg(prog(), r.progress)); }
  }
  // Quiz attempts: kept on the device, uploaded when online, merged by their client id.
  const quizKey = () => 'aal.quiz.' + (me() ? me().id : 'x');
  // chapter 1 of Class 6 science moved from 3 to the textbook's 8 outcomes (29 Dec 2026): old 0→1, 1→3, 2→4
  // Old three-outcome rows → the textbook's outcomes, per chapter, for attempts saved before that chapter changed.
  const OUTMIG = { '6-science': {
    1: { before: '2026-12-29T09:00:00Z', map: { 0: 1, 1: 3, 2: 4 } },
    2: { before: '2026-12-31T16:48:00Z', map: { 0: 0, 1: 1, 2: 1 } }, 3: { before: '2026-12-31T16:48:00Z', map: { 0: 0, 1: 0, 2: 1 } },
    4: { before: '2026-12-31T16:48:00Z', map: { 0: 0, 1: 0, 2: 1 } }, 5: { before: '2026-12-31T17:08:00Z', map: { 0: 0, 1: 0, 2: 1 } },
    6: { before: '2026-12-31T17:08:00Z', map: { 0: 0, 1: 0, 2: 2 } }, 7: { before: '2026-12-31T17:08:00Z', map: { 0: 0, 1: 5, 2: 5 } },
    8: { before: '2026-12-31T17:20:00Z', map: { 0: 0, 1: 0, 2: 5 } }, 9: { before: '2026-12-31T17:27:00Z', map: { 0: 0, 1: 0, 2: 5 } },
    10: { before: '2026-12-31T17:35:00Z', map: { 0: 0, 1: 2, 2: 5 } }, 11: { before: '2026-12-31T17:43:00Z', map: { 0: 0, 1: 1, 2: 2 } },
    12: { before: '2026-12-31T17:52:00Z', map: { 0: 0, 1: 1, 2: 3 } }, 13: { before: '2026-12-31T18:00:00Z', map: { 0: 1, 1: 1, 2: 2 } },
    14: { before: '2026-12-31T18:06:00Z', map: { 0: 1, 1: 2, 2: 3 } } } };
  const migOut = a => { const c = a && OUTMIG[String(a.qid).split('-').slice(0, 2).join('-')]; if (!c || !a.out || a.outMig) return a;
    const out = {}; Object.entries(a.out).forEach(([k, v]) => { const [n, oi] = k.split('-').map(Number); const m = c[n]; const nk = m && a.at < m.before && m.map[oi] != null ? `${n}-${m.map[oi]}` : k; out[nk] = out[nk] ? [out[nk][0] + v[0], out[nk][1] + v[1]] : v; }); return { ...a, out, outMig: 1 }; };
  const quizzes = () => LS.get(quizKey(), []).map(migOut);
  const mergeQuiz = (a, b) => { const m = {}; [...(a || []), ...(b || [])].forEach(x => { if (x && x.cid) m[x.cid] = x; }); return Object.values(m).sort((x, y) => (y.at > x.at ? 1 : -1)).slice(0, 200); };
  const saveAttempt = att => {
    LS.set(quizKey(), mergeQuiz(quizzes(), [att]));
    LS.set('aal.qpending', [...LS.get('aal.qpending', []), att].slice(-50));
    syncQuiz();
  };
  async function syncQuiz() {
    const pend = LS.get('aal.qpending', []);
    if (!token() || !pend.length) return;
    const r = await api('quiz', 'POST', { attempts: pend });
    if (r.ok) { LS.set('aal.qpending', []); LS.set(quizKey(), mergeQuiz(quizzes(), r.quizzes)); }
  }
  function signedIn(r) {
    const gP = LS.get('aal.prog.x', {}), gQ = LS.get('aal.quiz.x', []);   // what was done before signing in
    LS.set('aal.token', r.token); LS.set('aal.user', r.user);
    LS.set(progKey(), mergeProg(mergeProg(prog(), r.progress), gP)); LS.set('aal.pending', gP);
    if (gQ.length) { LS.set(quizKey(), mergeQuiz(quizzes(), gQ)); LS.set('aal.qpending', mergeQuiz(LS.get('aal.qpending', []), gQ)); }
    LS.del('aal.prog.x'); LS.del('aal.quiz.x'); setTimeout(() => { syncPending(); syncQuiz(); }, 50);
    LS.set(quizKey(), mergeQuiz(quizzes(), r.quizzes));
    if (r.user.cls) LS.set('aal.cls', r.user.cls);
    if (r.user.role) LS.set('aal.role', r.user.role);
  }
  async function refreshMe() {
    if (!token()) return;
    const r = await api('me');
    if (r.ok) { LS.set('aal.user', r.user); LS.set(progKey(), mergeProg(prog(), r.progress)); LS.set(quizKey(), mergeQuiz(quizzes(), r.quizzes)); syncPending(); syncQuiz(); }
  }
  const EB = (b, e) => MEDIUM === 'en' ? e : b;   // the site's own words in the chosen version
  const ERR_EN = {
    offline: 'No internet connection. Check your connection and try again.',
    taken: 'This username is already taken. Choose another one.',
    username: 'A username is 3 to 20 characters: lower-case letters (a-z), numbers (0-9), _ or .',
    password: 'The password must be at least 6 characters.',
    consent: 'Tick the consent box.',
    wrong: 'The username or password is not right.',
    too_many: 'Too many wrong tries. Try again after 15 minutes.',
    db_not_configured: 'The server is not ready yet. Try again a little later.',
    server: 'There is a problem on the server. Try again a little later.',
    name: 'Type your name.', school: 'Type the name of the school.', location: 'Fill in the address boxes.',
  };
  const ERR = {
    offline: 'ইন্টারনেট সংযোগ পাওয়া যাচ্ছে না। সংযোগ দেখে আবার চেষ্টা করো।',
    taken: 'এই ইউজারনেম আগেই কেউ নিয়েছে। অন্য একটি বেছে নাও।',
    username: 'ইউজারনেম ৩ থেকে ২০ অক্ষরের হবে: ইংরেজি ছোট হাতের অক্ষর (a-z), সংখ্যা (0-9), _ বা .',
    password: 'পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।',
    consent: 'সম্মতির ঘরে টিক দাও।',
    wrong: 'ইউজারনেম বা পাসওয়ার্ড মেলেনি।',
    too_many: 'অনেকবার ভুল হয়েছে। ১৫ মিনিট পর আবার চেষ্টা করো।',
    db_not_configured: 'সার্ভার এখনো প্রস্তুত নয়। একটু পরে চেষ্টা করো।',
    server: 'সার্ভারে সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করো।',
    name: 'নাম লেখো।', school: 'বিদ্যালয়ের নাম লেখো।', location: 'ঠিকানার ঘরগুলো পূরণ করো।',
  };
  const errText = e => MEDIUM === 'en' ? ERR_EN[e] || ERR_EN.server : ERR[e] || ERR.server;

  // ---------- routing with our own Back / Forward ----------
  let idx = 0, maxIdx = Number(sessionStorage.getItem('aal.max') || 0);
  const st0 = history.state;
  if (st0 && typeof st0.i === 'number') idx = st0.i; else history.replaceState({ i: 0 }, '', location.hash || '#/');
  const setMax = v => { maxIdx = v; try { sessionStorage.setItem('aal.max', String(v)); } catch (e) {} };
  function go(path, replace) {
    if (replace) history.replaceState({ i: idx }, '', '#' + path);
    else { idx += 1; history.pushState({ i: idx }, '', '#' + path); setMax(idx); }
    render();
  }
  window.addEventListener('popstate', e => { idx = e.state && typeof e.state.i === 'number' ? e.state.i : 0; render(); });
  document.addEventListener('click', e => {
    const m = e.target.closest('[data-med]'); if (m) { setMedium(m.dataset.med); return; }
    const a = e.target.closest('a[href^="#/"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); go(a.getAttribute('href').slice(1));
  });
  $('nav-back').addEventListener('click', () => { const h = $('nav-back').dataset.href; if (h) go(h); else if (idx > 0) history.back(); else go('/', true); });
  $('nav-fwd').addEventListener('click', () => { if (idx < maxIdx) history.forward(); });
  const langLabels = () => { const o = $('lang-sel').options; const en = MEDIUM === 'en';
    const sm = window.innerWidth < 600;
    o[0].textContent = en ? 'English only' : 'শুধু বাংলা'; o[1].textContent = en ? (sm ? 'Eng + বাং' : 'English + বাংলা') : (sm ? 'বাং + Eng' : 'বাংলা + English');
    document.body.classList.toggle('med-en', en); };
  let lastSm = window.innerWidth < 600; window.addEventListener('resize', () => { const sm = window.innerWidth < 600; if (sm !== lastSm) { lastSm = sm; langLabels(); } });
  const setMedium = m => { MEDIUM = m === 'en' ? 'en' : 'bn'; LS.set('aal.medium', MEDIUM); langLabels(); render(true); };
  langLabels();
  $('lang-sel').value = LANG;
  $('lang-sel').addEventListener('change', e => { LANG = e.target.value; LS.set('aal.lang', LANG); render(true); });
  $('user-chip').addEventListener('click', () => go('/home'));

  const ROLES = ['student', 'teacher', 'parent'];
  const ROLE_IC = { student: '🧒', teacher: '👩‍🏫', parent: '👪' };
  const ROLE_N = { student: ['শিক্ষার্থী', 'Student'], teacher: ['শিক্ষক', 'Teacher'], parent: ['অভিভাবক', 'Parent'] };
  const isGuide = u => !!u && (u.role === 'teacher' || u.role === 'parent');   // teachers and parents both follow children's work through groups
  let NEXT = null, WHERE = '';
  function chrome() {
    $('nav-back').disabled = idx <= 0 && path() === '/';
    $('nav-fwd').disabled = idx >= maxIdx;
    $('nav-where').textContent = WHERE;
    const nb = $('nav-next');
    // inside a chapter: the next page of the same chapter is "সামনে"; only leaving a finished chapter is "পরের অধ্যায়"
    const cm = path().match(/^\/c\/(\d+)\/([a-z0-9]+)\/(\d+)(?:\/|$)/);
    if (NEXT && cm) {
      const nm = String(NEXT.href).match(/^\/c\/(\d+)\/([a-z0-9]+)\/(\d+)(?:\/|$)/);
      if (nm && nm[1] === cm[1] && nm[2] === cm[2]) NEXT = { ...NEXT, label: nm[3] === cm[3] ? 'সামনে' : 'পরের অধ্যায়' };
      else if (String(NEXT.href).endsWith('/test')) NEXT = { ...NEXT, label: 'সমাপনী মূল্যায়ন' };
    }
    $('nav-fwd').hidden = true;   // one clear way forward only: the big button on the right
    // left: "পেছনে" inside a chapter, "আগের অধ্যায়" on a chapter's first page; middle: home and the page number
    const back = $('nav-back'); delete back.dataset.href;
    let backLbl = 'পেছনে', pageNo = '';
    if (cm && typeof ch === 'function' && K === `${cm[1]}-${cm[2]}` && ch(+cm[3])) {
      const n0 = +cm[3], ps = chapterParts(n0), i0 = ps.findIndex(x => x.id === pathId(n0, path().split('/').filter(Boolean).slice(4))), i = Math.max(0, i0);
      if (i0 < 0 && path().split('/').filter(Boolean)[4]) { back.dataset.href = `${B}/${n0}`; backLbl = 'অধ্যায়ের পাতা'; }   // a page outside the lesson path (e.g. "listen to the whole chapter")
      else if (i > 0) { back.dataset.href = ps[i - 1].href; backLbl = 'পেছনে'; }
      else if (n0 > 1) { back.dataset.href = `${B}/${n0 - 1}`; backLbl = 'আগের অধ্যায়'; }
      else { back.dataset.href = B; backLbl = 'সূচিপত্র'; }
      back.disabled = false;
      pageNo = i0 < 0 && path().split('/').filter(Boolean)[4] ? '' : MEDIUM === 'en' ? `Lesson ${i + 1}/${ps.length}` : `পাঠ ${bn(i + 1)}/${bn(ps.length)}`;
    }
    const EN = { 'অধ্যায়ের পাতা': 'Chapter page', 'পেছনে': 'Back', 'আগের অধ্যায়': 'Previous chapter', 'সূচিপত্র': 'Contents', 'সামনে': 'Next', 'পরের অধ্যায়': 'Next chapter', 'সমাপনী মূল্যায়ন': 'Final assessment', 'কোর্স নির্বাচন': 'Choose a course', 'চালিয়ে যাও': 'Carry on', 'সব বিষয়': 'All subjects', 'আমার ফলাফল': 'My results' };
    if (MEDIUM === 'en') { backLbl = EN[backLbl] || backLbl; if (NEXT && EN[NEXT.label]) NEXT = { ...NEXT, label: EN[NEXT.label] }; }
    back.innerHTML = `← <span class="lbl">${backLbl}</span>`;
    $('nav-page').textContent = pageNo;
    // one place for each thing: the logo is the start page, the name button is "আমার পাতা", the bottom bar only goes back and forward
    const en2 = MEDIUM === 'en', u = me();
    document.querySelector('.brand').setAttribute('href', u ? '#/home' : '#/');
    const TN = en2 ? { shelf: 'Textbooks', languages: 'Languages', how: 'How it works' } : { shelf: 'পাঠ্যবই', languages: 'ভাষা শিখি', how: 'কীভাবে শিখবে' };
    const TT = en2 ? { shelf: 'All books of your class', languages: 'Learn Bangla, English and Arabic', how: 'How Aalonova works, for students, teachers and parents' } : { shelf: 'তোমার শ্রেণির সব বই', languages: 'বাংলা, ইংরেজি ও আরবি শেখো', how: 'Aalonova কীভাবে কাজ করে: শিক্ষার্থী, শিক্ষক ও অভিভাবকের জন্য' };
    document.querySelectorAll('.topnav a').forEach(a => { if (TN[a.dataset.nav]) { a.textContent = TN[a.dataset.nav]; a.title = TT[a.dataset.nav]; } });
    if (NEXT) { nb.hidden = false; nb.setAttribute('href', '#' + NEXT.href); nb.textContent = (NEXT.label || EB('এরপর', 'Next')) + ' →'; } else nb.hidden = true;
    // (u is set above)
    const top = path().split('/')[1] || 'home';
    document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.dataset.nav === top || (a.dataset.nav === 'how' && top === 'teachers')));
    $('signin-btn').hidden = !!u || ['signin', 'signup', 'home'].includes(top) || path() === '/';
    $('signin-btn').textContent = en2 ? 'Sign in' : 'ঢোকো';
    const chip = $('user-chip');
    if (u) { chip.hidden = false; chip.textContent = ROLE_IC[u.role] + ' ' + u.name; chip.title = en2 ? 'My page' : 'আমার পাতা'; chip.classList.toggle('on', top === 'home' || top === 'account'); } else chip.hidden = true;
    document.body.classList.toggle('role-teacher', !!u && u.role === 'teacher');
    document.body.classList.toggle('guest', !u);
    document.body.classList.toggle('at-start', path() === '/');
    edBtn();
  }
  const path = () => (location.hash || '#/').slice(1) || '/';

  function render(keepScroll) {
    const p = path();
    const parts = p.split('/').filter(Boolean);
    NEXT = null; WHERE = ''; app.classList.remove('withside');
    stopAnims(); stopListen(); if (window.speechSynthesis) speechSynthesis.cancel();
    const open = ['', 'signup', 'signin', 'privacy', 'shelf', 'how', 'teachers', 'languages', 'c', 'subject', 'soon', 'home'];   // learning is open to everyone; an account keeps progress on every device
    if (!me() && !open.includes(parts[0] || '')) { history.replaceState({ i: idx }, '', '#/signin'); return render(); }
    try {
      if (!parts.length) { if (me()) { history.replaceState({ i: idx }, '', '#/home'); return render(); } pageStart(); }
      else if (parts[0] === 'shelf') pageShelf();
      else if (parts[0] === 'how' || parts[0] === 'teachers') pageWelcome(parts[0] === 'teachers' ? 'teachers' : '');
      else if (parts[0] === 'languages') pageLanguages(parts[1], parts[2], parts[3]);
      else if (parts[0] === 'signup') pageSignup(ROLES.includes(parts[1]) ? parts[1] : 'student', parts[2]);
      else if (parts[0] === 'privacy') pagePrivacy();
      else if (parts[0] === 'signin') pageSignin(parts[1]);
      else if (parts[0] === 'account') (parts[1] === 'edit' ? pageAccountEdit() : pageAccount());
      else if (parts[0] === 'home') pageHome();
      else if (parts[0] === 'groups') (parts[1] ? pageGroup(parts[1], parts[2], parts[3]) : pageGroups());
      else if (parts[0] === 'task') pageTask(parts[1]);
      else if (parts[0] === 'soon' || parts[0] === 'subject') pageSubject(+parts[1], parts[2]);
      else if (parts[0] === 'c' && (window.MANIFEST || {})[`${+parts[1]}-${parts[2]}`] && !LOADED[`${+parts[1]}-${parts[2]}`]) {
        const key = `${+parts[1]}-${parts[2]}`, here = p;
        WHERE = 'লোড হচ্ছে…';
        app.innerHTML = `<div class="wrap"><div class="card load-card" style="margin-top:1.4rem"><div class="spin" aria-hidden="true"></div><p>${L(T('পাঠ লোড হচ্ছে…', 'Loading the lessons…', 'جارٍ تحميل الدروس…'), true)}</p><p class="muted" style="font-size:.9rem">একবার লোড হলে পরেরবার ইন্টারনেট ছাড়াও খুলবে।</p></div></div>`;
        loadSubj(key).then(() => { if (path() === here) render(); }).catch(() => {
          if (path() !== here) return;
          app.innerHTML = `<div class="wrap"><div class="card" style="margin-top:1.4rem"><p class="err">ইন্টারনেট সংযোগ নেই বা খুব দুর্বল, তাই পাঠটি লোড হয়নি।</p><p class="muted" style="margin-top:.4rem">যে বিষয় একবার খোলা হয়েছে, সেটি পরে ইন্টারনেট ছাড়াও খোলে। এই বিষয়টি প্রথমবার খুলতে ইন্টারনেট লাগবে।</p><p style="margin-top:.8rem"><button class="btn btn-solid" id="retry" type="button">আবার চেষ্টা করো</button></p></div></div>`;
          $('retry').addEventListener('click', () => render());
        });
      }
      else if (parts[0] === 'c' && (window.CHAPTERS || {})[`${+parts[1]}-${parts[2]}`]) {
        CLS = +parts[1]; SID = parts[2]; B = `/c/${CLS}/${SID}`; K = `${CLS}-${SID}`;
        const n = +parts[3];
        if (parts[3] === 'test') pageFinal();
        else if (parts[3] === 'results') pageResults();
        else if (!n) pageChapters();
        else if (!parts[4]) { pageChapter(n); lessonSide(n, 'intro'); }
        else if (parts[4] === 'learn') pageConcept(n, +parts[5] || 1);
        else if (parts[4] === 'part') pagePart(n, +parts[5] || 1);
        else if (parts[4] === 'ex') pageExample(n, +parts[5] || 1);
        else if (parts[4] === 'practice') pagePractice(n);
        else if (parts[4] === 'p') pageProblem(n, +parts[5] || 1);
        else if (parts[4] === 'bloom') pageBloom(n);
        else if (parts[4] === 'listen') pageListen(n);
        else if (parts[4] === 'quiz') pageQuiz(n);
        else pageChapters();
        const n2 = +parts[3];
        if (n2 && parts[4] && ch(n2)) {
          const SN = LS.get('aal.seen', {}); SN[`${K}-${n2}-${partId(parts.slice(4))}`] = 1; LS.set('aal.seen', SN);
          const w = app.querySelector('.wrap'); if (w) w.insertAdjacentHTML('beforeend', partNav(n2, pathId(n2, parts.slice(4))));
          lessonSide(n2, pathId(n2, parts.slice(4)));
          if (!app.querySelector('.ribbon')) app.insertAdjacentHTML('afterbegin', ribbonHTML(n2));
        }
        LS.set('aal.last', { cls: CLS, sid: SID, href: p, label: WHERE });
      } else pageStart();
    } catch (err) {
      console.error(err);
      app.innerHTML = `<div class="wrap"><h1 class="pt">দুঃখিত, পাতাটি খুলতে সমস্যা হয়েছে।</h1><p><a href="#/home">হোমে ফিরে যাও</a></p></div>`;
    }
    chrome();
    if (!keepScroll) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
    mountAnims();
  }

  // ---------- small view helpers ----------
  const crumbs = items => `<nav class="crumbs" aria-label="অবস্থান">${items.map(([t, h]) => h ? `<a href="#${h}">${esc(t)}</a>` : esc(t)).join(' › ')}</nav>`;
  const ch = n => (window.CHAPTERS[K] || [])[n - 1];
  const chStars = n => { const c = ch(n); if (!c) return [0, 0]; const p = prog(); let s = 0; c.problems.forEach((_, i) => { s += p[`${K}-${n}-p${i + 1}`] || 0; }); return [s, c.problems.length * 3]; };
  const starStr = s => '★'.repeat(s) + '☆'.repeat(3 - s);
  const roleSVG = {
    student: '<svg viewBox="0 0 150 120" aria-hidden="true"><rect x="10" y="96" width="130" height="8" rx="4" fill="#DCE6DE"/><circle cx="75" cy="34" r="17" fill="#F4C9A0"/><path d="M58 30 q17 -22 34 0 q-6 -10 -17 -10 q-11 0 -17 10z" fill="#10251D"/><path d="M47 96 q0 -38 28 -38 q28 0 28 38z" fill="#006A4E"/><path d="M45 74 l30 8 l30 -8 v22 l-30 6 l-30 -6z" fill="#FFFFFF" stroke="#10251D" stroke-width="2"/><path d="M75 82 v20" stroke="#10251D" stroke-width="2"/><path d="M52 82 h14 M52 88 h14 M84 82 h14 M84 88 h14" stroke="#E3A82B" stroke-width="2" stroke-linecap="round"/></svg>',
    teacher: '<svg viewBox="0 0 150 120" aria-hidden="true"><rect x="62" y="10" width="80" height="56" rx="6" fill="#004A37"/><path d="M72 46 q10 -26 20 0 t20 0" fill="none" stroke="#E3A82B" stroke-width="3" stroke-linecap="round"/><text x="116" y="34" font-size="15" fill="#FFFFFF">π</text><rect x="10" y="104" width="130" height="8" rx="4" fill="#DCE6DE"/><circle cx="40" cy="40" r="15" fill="#E0B088"/><path d="M25 38 q15 -20 30 0 q-4 -9 -15 -9 q-11 0 -15 9z" fill="#10251D"/><path d="M16 104 q0 -44 24 -44 q24 0 24 44z" fill="#F42A41"/><path d="M58 72 l14 -18" stroke="#10251D" stroke-width="4" stroke-linecap="round"/></svg>',
  };

  // ---------- teacher groups, set work and homework ----------
  const ACT_INFO = {
    book: ['📖', 'পাঠ্যবইয়ে অধ্যায়টি পড়া', 'Read the chapter in the textbook', 'قراءة الفصل في الكتاب المدرسي'],
    learn: ['🎬', 'পাঠ দেখা (গল্পে বুঝি)', 'Watch the lesson', 'مشاهدة الدرس'],
    practice: ['✏️', 'অনুশীলনের সব প্রশ্ন', 'All practice questions', 'جميع أسئلة التمرين'],
    quiz: ['❓', 'অধ্যায়ের কুইজ (ধারাবাহিক মূল্যায়ন)', 'Chapter quiz (formative)', 'اختبار الفصل (تكويني)'],
    test: ['🏁', 'সমাপনী মূল্যায়ন (কোর্স শেষে)', 'Final assessment (end of course)', 'التقييم الختامي (نهاية المقرّر)'],
    homework: ['📝', 'বাড়ির কাজ জমা দেওয়া', 'Hand in homework', 'تسليم الواجب المنزلي'],
  };
  const clsOf = id => CLASSES.find(c => c.id === +id) || CLASSES[0];
  const subjOf = (cls, sid) => clsOf(cls).subjects.find(s => s.id === sid);
  const liveSubjects = cls => clsOf(cls).subjects.filter(s => (window.MANIFEST || {})[`${clsOf(cls).id}-${s.id}`]);
  // the subjects a list of set work needs (to count practice questions and show chapter names)
  const workKeys = (as, clsFor) => as.filter(a => a.sid).map(a => `${clsFor(a)}-${a.sid}`);
  const pidKeys = obj => Object.keys(obj || {}).map(k => k.split('-').slice(0, 2).join('-'));
  const bnTime = d => { try { return new Date(d).toLocaleString('bn-BD', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); } catch (e) { return d; } };
  const nl = s => esc(s).replace(/\n/g, '<br>');
  const loading = (title) => `<div class="wrap">${title}<div class="card" style="margin-top:1rem"><p class="muted">লোড হচ্ছে…</p></div></div>`;
  const GERR = {
    bad_code: 'এই কোডের কোনো গ্রুপ পাওয়া যায়নি। শিক্ষকের কাছ থেকে কোডটি আবার দেখে নাও।',
    acts: 'অন্তত একটি কাজ বেছে নিন।', subject: 'বিষয় বেছে নিন।', chapter: 'অধ্যায় বেছে নিন।', title: 'কাজের একটি শিরোনাম লিখুন।',
    file_type: 'শুধু ছবি (JPG, PNG) বা PDF ফাইল জমা দেওয়া যায়।', file_big: 'ফাইলটি অনেক বড়। ৩ মেগাবাইটের ছোট ফাইল দাও।',
    empty: 'উত্তর লেখো, লিংক দাও বা একটি ফাইল যুক্ত করো।', reviewed: 'শিক্ষক এটি মূল্যায়ন করে ফেলেছেন, তাই আর বদলানো যাবে না।',
    not_found: 'খুঁজে পাওয়া যায়নি।', too_many_groups: 'সর্বোচ্চ ৩০টি গ্রুপ খোলা যায়।', not_teacher: 'এটি শুধু শিক্ষকের জন্য।', not_student: 'এটি শুধু শিক্ষার্থীর জন্য।',
  };
  const gErr = e => GERR[e] || errText(e);

  // How far a student has got with one piece of set work.
  function workStatus(a, cls, P, Q, sub) {
    P = P || {}; Q = Q || [];
    const Kx = `${cls}-${a.sid}`, n = a.chapter, c = a.sid && n ? ((window.CHAPTERS || {})[Kx] || [])[n - 1] : null;
    const best = qid => { const t = Q.filter(x => x.qid === qid); if (!t.length) return null; return t.reduce((m, x) => (x.score / x.total > m.score / m.total ? x : m)); };
    const items = a.acts.map(act => {
      if (act === 'book') return { act, done: !!P[`${Kx}-${n}-book`] };
      if (act === 'learn') return { act, done: !!(P[`${Kx}-${n}-learn`] || P[`${Kx}-${n}-listen`]), part: P[`${Kx}-${n}-listen`] ? '🎧 শুনেছে' : '' };
      if (act === 'practice') {
        const tot = c ? c.problems.length : 0; let got = 0, st = 0;
        for (let i = 1; i <= tot; i++) { const v = P[`${Kx}-${n}-p${i}`] || 0; if (v) got++; st += v; }
        return { act, done: tot > 0 && got >= tot, part: tot ? `${bn(got)}/${bn(tot)} · ★${bn(st)}` : '', started: got > 0 };
      }
      if (act === 'quiz' || act === 'test') {
        const b = best(act === 'quiz' ? `${Kx}-q${n}` : `${Kx}-test`);
        return { act, done: !!b, part: b ? `${bn(b.score)}/${bn(b.total)} (${bn(Math.round(100 * b.score / b.total))}%)` : '' };
      }
      if (act === 'homework') return { act, done: !!sub, part: sub ? (sub.reviewed ? `নম্বর: ${esc(sub.marks || '—')}` : 'জমা হয়েছে') : '' };
      return { act, done: false };
    });
    const done = items.filter(x => x.done).length;
    return { items, done, total: items.length, started: items.some(x => x.done || x.started) };
  }
  const statusChip = (s, due) => {
    if (s.done === s.total) return `<span class="wk wk-done">✅ সম্পন্ন</span>`;
    const late = due && Date.now() > Date.parse(due);
    if (s.done || s.started) return `<span class="wk wk-part${late ? ' wk-late' : ''}">🟡 ${bn(s.done)}/${bn(s.total)}</span>`;
    return `<span class="wk ${late ? 'wk-late' : 'wk-none'}">${late ? '⏰ বাকি' : '⬜ শুরু হয়নি'}</span>`;
  };
  const actLink = (a, cls, act) => {
    const base = `#/c/${cls}/${a.sid}`;
    return { book: `${base}/${a.chapter}`, learn: `${base}/${a.chapter}/learn/1`, practice: `${base}/${a.chapter}/practice`, quiz: `${base}/${a.chapter}/quiz`, test: `${base}/test` }[act] || null;
  };
  const workWhere = (a, cls) => { const s = a.sid && subjOf(cls, a.sid); return [s ? s.name.bn : '', a.chapter ? `অধ্যায় ${bn(a.chapter)}` : ''].filter(Boolean).join(' · '); };

  function pageGroups() { return isGuide(me()) ? pageGroupsTeacher() : pageGroupsStudent(); }

  // Teacher: list of groups + make a new one.
  function pageGroupsTeacher() {
    const par = me().role === 'parent';
    WHERE = par ? 'সন্তানের অগ্রগতি' : 'আমার শিক্ষার্থী গ্রুপ';
    const head = `${crumbs([['আমার পাতা', '/home'], [WHERE]])}<h1 class="pt">${par ? L(T('সন্তানের অগ্রগতি', 'My child\'s progress', 'تقدّم ابني')) : L(T('আমার শিক্ষার্থী গ্রুপ', 'My student groups', 'مجموعات طلابي'))}</h1>`;
    app.innerHTML = loading(head);
    api('groups?a=mine').then(r => {
      if (path() !== '/groups') return;
      if (!r.ok) { app.innerHTML = `<div class="wrap">${head}<p class="err">${gErr(r.error)}</p></div>`; return; }
      app.innerHTML = `<div class="wrap">${head}
        ${par ? '<p class="muted">একটি গ্রুপ খুলে কোডটি সন্তানকে দিন। সে নিজের শিক্ষার্থী অ্যাকাউন্ট থেকে কোড দিয়ে যুক্ত হলে আপনি তার পাঠ, কুইজ ও বাড়ির কাজ দেখতে এবং কাজ দিতে পারবেন।</p>' : `<p class="muted">গ্রুপ খুলে কোডটি শিক্ষার্থীদের দিন। তারা নিজের অ্যাকাউন্ট থেকে কোড দিয়ে যুক্ত হলে আপনি তাদের অগ্রগতি দেখতে, কাজ দিতে ও বাড়ির কাজ মূল্যায়ন করতে পারবেন।</p>`}
        <div class="grp-grid">${r.groups.map(g => `<a class="card grp" href="#/groups/${g.id}"><b>${esc(g.name)}</b><span class="muted">${clsOf(g.cls).name.bn} · ${bn(g.members)} জন শিক্ষার্থী · ${bn(g.assignments)}টি কাজ</span><span class="grp-code">কোড: <b lang="en">${esc(g.code)}</b></span></a>`).join('') || '<p class="muted">এখনো কোনো গ্রুপ নেই।</p>'}</div>
        <form class="card form" id="gnew" style="margin-top:1.2rem;max-width:560px">
          <h2 style="font-size:1.15rem">➕ নতুন গ্রুপ খুলুন</h2>
          <div><label for="g-name">গ্রুপের নাম</label><input class="in" id="g-name" maxlength="60" placeholder="${par ? 'যেমন: রাফির পড়া' : 'যেমন: ষষ্ঠ শ্রেণি, ক শাখা, ২০২৬'}"></div>
          <div><label for="g-cls">শ্রেণি</label><select class="in" id="g-cls">${CLASSES.map(c => `<option value="${c.id}">${c.name.bn}</option>`).join('')}</select></div>
          <p class="err" id="g-err" role="alert"></p>
          <button class="btn btn-solid" type="submit">গ্রুপ খুলুন</button>
        </form></div>`;
      $('gnew').addEventListener('submit', async e => {
        e.preventDefault();
        const name = $('g-name').value.trim(); if (!name) { $('g-err').textContent = 'গ্রুপের নাম লিখুন।'; return; }
        const x = await api('groups?a=create', 'POST', { name, cls: +$('g-cls').value });
        if (!x.ok) { $('g-err').textContent = gErr(x.error); return; }
        go('/groups/' + x.group.id);
      });
    });
  }

  // Teacher: one group. tab = '' (progress), 'new' (set work), 'a/<id>' (one piece of work), 's/<id>' (one student).
  let GCACHE = null;
  function pageGroup(id, tab, sub) {
    const here = path();
    const show = r => {
      if (path() !== here) return;
      if (!r.ok) { app.innerHTML = `<div class="wrap">${crumbs([['হোম', '/home'], ['আমার শিক্ষার্থী গ্রুপ', '/groups']])}<p class="err">${gErr(r.error)}</p></div>`; return; }
      GCACHE = r;
      if (tab === 'new') return groupNewWork(r);
      if (tab === 'a') return groupWork(r, sub);
      if (tab === 's') return groupStudent(r, sub);
      return groupMain(r);
    };
    const prep = r => {
      if (!r.ok) return show(r);
      const keys = workKeys(r.assignments, () => r.group.cls);
      if (tab === 's') { keys.push(...pidKeys(r.progress[sub])); (r.quizzes[sub] || []).forEach(q => keys.push(q.qid.split('-').slice(0, 2).join('-'))); }
      ensure(keys).catch(() => {}).then(() => show(r));
    };
    if (GCACHE && GCACHE.group.id === String(id) && tab) prep(GCACHE);
    else app.innerHTML = loading(crumbs([['হোম', '/home'], ['আমার শিক্ষার্থী গ্রুপ', '/groups']]));
    api('groups?a=group&id=' + encodeURIComponent(id)).then(prep);
  }
  const gHead = (r, extra) => `${crumbs([['হোম', '/home'], ['আমার শিক্ষার্থী গ্রুপ', '/groups'], [r.group.name, extra ? '/groups/' + r.group.id : null], ...(extra ? [[extra]] : [])])}`;

  // the questions this group gets wrong most often: each student's first attempt at each quiz
  function errBoard(r) {
    const per = {}, tried = {};
    Object.values(r.quizzes || {}).forEach(list => {
      const first = {}; (list || []).forEach(a => { if (!first[a.qid] || a.at < first[a.qid].at) first[a.qid] = a; });
      Object.values(first).forEach(a => { tried[a.qid] = (tried[a.qid] || 0) + 1; (a.wq || []).forEach(([k, t]) => { const id = a.qid + '|' + k; (per[id] = per[id] || { qid: a.qid, t, n: 0 }).n++; }); });
    });
    const rows = Object.values(per).filter(x => x.n >= 1).map(x => ({ ...x, of: tried[x.qid], p: Math.round(100 * x.n / tried[x.qid]) })).sort((a, b) => b.p - a.p || b.n - a.n).slice(0, 12);
    const where = qid => { const m = qid.match(/^(\d+)-([a-z0-9]+)-(q(\d+)|test)$/); if (!m) return qid; const S = (window.SUBJECTS || {})[m[1]] ? null : null; return m[4] ? `অধ্যায় ${bn(+m[4])}-এর কুইজ` : 'সমাপনী মূল্যায়ন'; };
    return `<h2 class="sec-h">❌ যে প্রশ্নে বেশি ভুল হচ্ছে</h2>
      <div class="card">${rows.length ? `<p class="muted" style="margin:0 0 .5rem">প্রতিটি শিক্ষার্থীর প্রথম চেষ্টা ধরে হিসাব। এই প্রশ্নগুলো ক্লাসে আবার বুঝিয়ে দিলে ভালো।</p>
        <table class="errt"><thead><tr><th>প্রশ্ন</th><th>কোথায়</th><th>ভুল করেছে</th></tr></thead><tbody>${rows.map(x => `<tr><td>${esc(x.t)}</td><td class="muted">${where(x.qid)}</td><td><b>${bn(x.n)}/${bn(x.of)}</b> জন <span class="bar3"><i style="width:${x.p}%"></i></span></td></tr>`).join('')}</tbody></table>`
        : '<p class="muted" style="margin:0">শিক্ষার্থীরা কুইজ দিলে এখানে দেখাবে কোন প্রশ্নে বেশি ভুল হচ্ছে।</p>'}</div>`;
  }
  function groupMain(r) {
    const g = r.group; WHERE = g.name;
    const subOf = (aid, uid) => r.submissions.find(s => s.assignment === aid && s.user === uid);
    const cols = r.assignments;
    app.innerHTML = `<div class="wrap">${gHead(r)}
      <h1 class="pt">${esc(g.name)}</h1>
      <div class="card grp-top">
        <div><p class="muted">${clsOf(g.cls).name.bn} · ${bn(r.members.length)} জন শিক্ষার্থী</p>
          <p style="margin-top:.4rem">শিক্ষার্থীদের যুক্ত হওয়ার কোড: <span class="code-big" lang="en">${esc(g.code)}</span></p>
          <p class="muted" style="font-size:.9rem">শিক্ষার্থী নিজের অ্যাকাউন্টে ঢুকে "শিক্ষকের দেওয়া কাজ" থেকে এই কোডটি দেবে।</p></div>
        <div class="grp-acts"><a class="btn btn-solid" href="#/groups/${g.id}/new">➕ নতুন কাজ দিন</a><button class="btn btn-quiet" id="g-recode" type="button">🔄 নতুন কোড</button></div>
      </div>
      <h2 class="sec-h">📊 কাজের অগ্রগতি</h2>
      ${!r.members.length ? '<p class="muted">এখনো কোনো শিক্ষার্থী যুক্ত হয়নি। কোডটি শিক্ষার্থীদের দিন।</p>'
        : !cols.length ? '<p class="muted">এখনো কোনো কাজ দেওয়া হয়নি। "নতুন কাজ দিন" চাপুন।</p>'
        : `<div class="mx-wrap"><table class="mx"><thead><tr><th>শিক্ষার্থী</th>${cols.map(a => `<th><a href="#/groups/${g.id}/a/${a.id}">${esc(a.title)}</a><br><small class="muted">${a.due ? 'শেষ: ' + bnDate(a.due) : ''}</small></th>`).join('')}</tr></thead>
          <tbody>${r.members.map(m => `<tr><th><a href="#/groups/${g.id}/s/${m.id}">${esc(m.name)}</a></th>${cols.map(a => `<td><a href="#/groups/${g.id}/a/${a.id}">${statusChip(workStatus(a, g.cls, r.progress[m.id], r.quizzes[m.id], subOf(a.id, m.id)), a.due)}</a></td>`).join('')}</tr>`).join('')}
          <tr class="mx-sum"><th>সম্পন্ন করেছে</th>${cols.map(a => { const k = r.members.filter(m => { const s = workStatus(a, g.cls, r.progress[m.id], r.quizzes[m.id], subOf(a.id, m.id)); return s.done === s.total; }).length; return `<td><b>${bn(k)}/${bn(r.members.length)}</b></td>`; }).join('')}</tr></tbody></table></div>`}
      ${errBoard(r)}
      <h2 class="sec-h">👥 শিক্ষার্থী</h2>
      <div class="card">${r.members.length ? `<ul class="mem">${r.members.map(m => `<li><a href="#/groups/${g.id}/s/${m.id}">${esc(m.name)}</a> <span class="muted" lang="en">@${esc(m.username)}</span> <span class="muted">· যুক্ত: ${bnDate(m.joined)}</span> <button class="btn-x" data-kick="${m.id}" type="button" title="গ্রুপ থেকে বাদ দিন">✕</button></li>`).join('')}</ul>` : '<p class="muted">কেউ যুক্ত হয়নি।</p>'}</div>
      <details style="margin-top:1.4rem"><summary class="muted">গ্রুপ মুছে ফেলুন</summary>
        <p class="muted" style="margin-top:.5rem">গ্রুপ মুছলে এর সব কাজ ও জমা দেওয়া বাড়ির কাজ মুছে যাবে। শিক্ষার্থীদের নিজেদের অ্যাকাউন্ট ও অগ্রগতি থাকবে।</p>
        <p style="margin-top:.5rem"><label><input type="checkbox" id="gdel-ok"> আমি বুঝেছি</label> <button class="btn btn-quiet" id="gdel" type="button" style="border-color:var(--red);color:#B3122A">গ্রুপ মুছুন</button></p><p class="err" id="gdel-err"></p></details>
    </div>`;
    $('g-recode').addEventListener('click', async () => { const x = await api('groups?a=recode', 'POST', { group: g.id }); if (x.ok) { GCACHE = null; render(true); } });
    app.querySelectorAll('[data-kick]').forEach(b => b.addEventListener('click', async () => {
      const m = r.members.find(x => x.id === b.dataset.kick);
      if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'বাদ দিন?'; b.classList.add('sure'); return; }
      await api('groups?a=kick', 'POST', { group: g.id, user: m.id }); GCACHE = null; render(true);
    }));
    $('gdel').addEventListener('click', async () => {
      if (!$('gdel-ok').checked) { $('gdel-err').textContent = 'আগে টিক দিন।'; return; }
      const x = await api('groups?a=delete', 'POST', { group: g.id });
      if (!x.ok) { $('gdel-err').textContent = gErr(x.error); return; }
      GCACHE = null; go('/groups', true);
    });
  }

  function groupNewWork(r) {
    const g = r.group; WHERE = 'নতুন কাজ';
    const subs = liveSubjects(g.cls);
    const chOpts = sid => ((window.CHAPTERS || {})[`${g.cls}-${sid}`] || []).map((c, i) => `<option value="${i + 1}">অধ্যায় ${bn(i + 1)}: ${esc(c.title.bn)}</option>`).join('');
    const today = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
    app.innerHTML = `<div class="wrap">${gHead(r, WHERE)}
      <h1 class="pt">${L(T('নতুন কাজ দিন', 'Set new work', 'كلّف بعمل جديد'))}</h1>
      <form class="card form" id="wk" novalidate style="max-width:720px">
        ${subs.length ? `<div><label for="w-sid">বিষয়</label><select class="in" id="w-sid"><option value="">শুধু বাড়ির কাজ (কোনো বিষয়ের পাঠ নয়)</option>${subs.map(s => `<option value="${s.id}">${esc(s.name.bn)}</option>`).join('')}</select></div>
        <div id="w-chwrap" hidden><label for="w-ch">অধ্যায়</label><select class="in" id="w-ch"></select></div>`
        : `<p class="muted">${clsOf(g.cls).name.bn}র পাঠ এখনো Aalonova-তে চালু হয়নি, তাই এখন শুধু বাড়ির কাজ দেওয়া যাবে।</p>`}
        <fieldset class="acts"><legend>শিক্ষার্থীরা কী কী করবে</legend>
          ${Object.entries(ACT_INFO).map(([k, v]) => `<label class="act-opt" data-act="${k}"><input type="checkbox" value="${k}"${k === 'homework' && !subs.length ? ' checked' : ''}> ${v[0]} ${v[1]}</label>`).join('')}
        </fieldset>
        <div><label for="w-title">কাজের শিরোনাম</label><input class="in" id="w-title" maxlength="120" placeholder="যেমন: অধ্যায় ২ শেষ করো ও প্রশ্নের উত্তর লিখে আনো"></div>
        <div><label for="w-ins">নির্দেশনা (ঐচ্ছিক; বাড়ির কাজের প্রশ্ন এখানে লিখুন)</label><textarea class="in" id="w-ins" rows="5" maxlength="3000"></textarea></div>
        <div><label for="w-due">জমার শেষ তারিখ (ঐচ্ছিক)</label><input class="in" type="date" id="w-due" value="${today}" style="max-width:240px"></div>
        <p class="err" id="w-err" role="alert"></p>
        <div style="display:flex;gap:.6rem;flex-wrap:wrap"><button class="btn btn-solid" type="submit">কাজটি দিন</button><a class="btn btn-quiet" href="#/groups/${g.id}">বাতিল</a></div>
      </form></div>`;
    const sidSel = $('w-sid');
    const sync = () => {
      const sid = sidSel ? sidSel.value : '';
      if ($('w-chwrap')) {
        $('w-chwrap').hidden = !sid;
        if (sid) { $('w-ch').innerHTML = '<option>লোড হচ্ছে…</option>'; loadSubj(`${g.cls}-${sid}`).then(() => { if (sidSel.value === sid) { $('w-ch').innerHTML = chOpts(sid); autoTitle(); } }).catch(() => { $('w-ch').innerHTML = '<option value="1">অধ্যায় ১</option>'; }); }
      }
      app.querySelectorAll('.act-opt').forEach(l => { const k = l.dataset.act, off = k !== 'homework' && !sid; l.classList.toggle('off', off); const i = l.querySelector('input'); i.disabled = off; if (off) i.checked = false; });
      autoTitle();
    };
    let typed = false;
    $('w-title').addEventListener('input', () => { typed = true; });
    const autoTitle = () => {
      if (typed) return;
      const sid = sidSel ? sidSel.value : '', s = sid && subjOf(g.cls, sid);
      const acts = [...app.querySelectorAll('.acts input:checked')].map(i => i.value);
      const chosen = acts.includes('test') && acts.length === 1 ? `${s ? s.name.bn + ': ' : ''}সমাপনী মূল্যায়ন` : s ? `${s.name.bn}: অধ্যায় ${bn($('w-ch').value || 1)}` : acts.includes('homework') ? 'বাড়ির কাজ' : '';
      $('w-title').value = chosen;
    };
    if (sidSel) sidSel.addEventListener('change', sync);
    if ($('w-ch')) $('w-ch').addEventListener('change', autoTitle);
    app.querySelectorAll('.acts input').forEach(i => i.addEventListener('change', autoTitle));
    sync();
    $('wk').addEventListener('submit', async e => {
      e.preventDefault();
      const acts = [...app.querySelectorAll('.acts input:checked')].map(i => i.value);
      const sid = sidSel ? sidSel.value : '';
      const d = $('w-due').value;
      const body = { group: g.id, acts, sid: sid || null, chapter: sid && acts.some(a => a !== 'test') ? +$('w-ch').value : null,
        title: $('w-title').value.trim(), instructions: $('w-ins').value.trim(), due: d ? new Date(d + 'T23:59:00').toISOString() : null };
      const x = await api('groups?a=assign', 'POST', body);
      if (!x.ok) { $('w-err').textContent = gErr(x.error); return; }
      GCACHE = null; go('/groups/' + g.id, true);
    });
  }

  // Teacher: one piece of work, every student's status and homework.
  function groupWork(r, aid) {
    const g = r.group, a = r.assignments.find(x => x.id === String(aid));
    if (!a) return groupMain(r);
    WHERE = a.title;
    const subOf = uid => r.submissions.find(s => s.assignment === a.id && s.user === uid);
    const hw = a.acts.includes('homework');
    app.innerHTML = `<div class="wrap">${gHead(r, a.title)}
      <h1 class="pt">${esc(a.title)}</h1>
      <div class="card"><p class="muted">${workWhere(a, g.cls) || 'বাড়ির কাজ'}${a.due ? ' · জমার শেষ তারিখ: <b>' + bnDate(a.due) + '</b>' : ''} · দেওয়া হয়েছে: ${bnDate(a.at)}</p>
        <p style="margin-top:.5rem">${a.acts.map(k => `<span class="act-tag">${ACT_INFO[k][0]} ${ACT_INFO[k][1]}</span>`).join(' ')}</p>
        ${a.instructions ? `<div class="ins">${nl(a.instructions)}</div>` : ''}
        <p style="margin-top:.8rem"><button class="btn btn-quiet" id="w-del" type="button" style="border-color:var(--red);color:#B3122A">এই কাজটি মুছুন</button> <span class="err" id="w-err"></span></p></div>
      <h2 class="sec-h">শিক্ষার্থীদের অবস্থা</h2>
      ${r.members.map(m => {
        const s = subOf(m.id), st = workStatus(a, g.cls, r.progress[m.id], r.quizzes[m.id], s);
        return `<div class="card stu-w"><div class="stu-h"><b><a href="#/groups/${g.id}/s/${m.id}">${esc(m.name)}</a></b> ${statusChip(st, a.due)}</div>
          <ul class="act-list">${st.items.map(it => `<li class="${it.done ? 'ok' : ''}">${it.done ? '✅' : '⬜'} ${ACT_INFO[it.act][1]}${it.part ? ` <span class="muted">· ${it.part}</span>` : ''}</li>`).join('')}</ul>
          ${hw ? (s ? `<div class="sub-box"><p class="muted">জমা: ${bnTime(s.at)}${a.due && Date.parse(s.at) > Date.parse(a.due) ? ' <span class="wk wk-late">দেরিতে</span>' : ''}</p>
              ${s.body ? `<div class="ans">${nl(s.body)}</div>` : ''}
              ${s.link ? `<p>🔗 <a href="${esc(s.link)}" target="_blank" rel="noopener noreferrer nofollow">${esc(s.link)}</a></p>` : ''}
              ${s.file ? `<p><button class="btn btn-quiet" type="button" data-file="${s.id}">📎 ${esc(s.file.name)} দেখুন</button></p><div class="file-view" id="fv-${s.id}"></div>` : ''}
              <form class="rev" data-rev="${s.id}"><label>নম্বর <input class="in" name="marks" maxlength="20" value="${esc(s.marks)}" style="max-width:110px"></label>
                <label style="flex:1">মন্তব্য <textarea class="in" name="feedback" rows="2" maxlength="2000">${esc(s.feedback)}</textarea></label>
                <button class="btn btn-solid" type="submit">${s.reviewed ? 'হালনাগাদ' : 'মূল্যায়ন সংরক্ষণ'}</button><span class="muted rev-ok"></span></form></div>`
            : '<p class="muted">বাড়ির কাজ এখনো জমা দেয়নি।</p>') : ''}
        </div>`;
      }).join('') || '<p class="muted">এখনো কোনো শিক্ষার্থী নেই।</p>'}
    </div>`;
    $('w-del').addEventListener('click', async e => {
      const b = e.currentTarget; if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'নিশ্চিত? আবার চাপুন'; return; }
      const x = await api('groups?a=unassign', 'POST', { id: a.id }); if (!x.ok) { $('w-err').textContent = gErr(x.error); return; }
      GCACHE = null; go('/groups/' + g.id, true);
    });
    wireFiles();
    app.querySelectorAll('[data-rev]').forEach(f => f.addEventListener('submit', async e => {
      e.preventDefault();
      const x = await api('groups?a=review', 'POST', { id: f.dataset.rev, marks: f.marks.value.trim(), feedback: f.feedback.value.trim() });
      f.querySelector('.rev-ok').textContent = x.ok ? '✓ সংরক্ষিত' : gErr(x.error);
      if (x.ok) { const i = r.submissions.findIndex(s => s.id === x.submission.id); if (i >= 0) r.submissions[i] = x.submission; }
    }));
  }
  // Open an attached file inside the page (pictures shown, PDFs opened in a new tab).
  function wireFiles() {
    app.querySelectorAll('[data-file]').forEach(b => b.addEventListener('click', async () => {
      const box = $('fv-' + b.dataset.file); box.textContent = 'খুলছে…';
      const x = await api('groups?a=file&id=' + b.dataset.file);
      if (!x.ok) { box.textContent = gErr(x.error); return; }
      const bin = atob(x.data), arr = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([arr], { type: x.type }));
      box.innerHTML = x.type.startsWith('image/') ? `<a href="${url}" target="_blank" rel="noopener"><img src="${url}" alt="${esc(x.name)}"></a>`
        : `<a class="btn btn-solid" href="${url}" target="_blank" rel="noopener">📄 ${esc(x.name)} খুলুন</a> <a class="btn btn-quiet" href="${url}" download="${esc(x.name)}">⬇ ডাউনলোড</a>`;
    }));
  }

  // Teacher: one student's progress across the class's subjects, and their set work.
  function groupStudent(r, uid) {
    const g = r.group, m = r.members.find(x => x.id === uid);
    if (!m) return groupMain(r);
    WHERE = m.name;
    const P = r.progress[m.id] || {}, Q = r.quizzes[m.id] || [];
    const subOf = aid => r.submissions.find(s => s.assignment === aid && s.user === m.id);
    const subjRows = liveSubjects(g.cls).map(s => {
      const Kx = `${g.cls}-${s.id}`, chs = window.CHAPTERS[Kx] || [];
      const rows = chs.map((c, i) => {
        const n = i + 1, tot = c.problems.length; let got = 0, st = 0;
        for (let k = 1; k <= tot; k++) { const v = P[`${Kx}-${n}-p${k}`] || 0; if (v) got++; st += v; }
        const qs = Q.filter(x => x.qid === `${Kx}-q${n}`), b = qs.length ? Math.max(...qs.map(x => Math.round(100 * x.score / x.total))) : null;
        return { n, title: c.title.bn, book: !!P[`${Kx}-${n}-book`], learn: !!P[`${Kx}-${n}-learn`], listen: !!P[`${Kx}-${n}-listen`], got, tot, st, q: b, qn: qs.length };
      });
      const tests = Q.filter(x => x.qid === `${Kx}-test`);
      const any = rows.some(x => x.book || x.learn || x.listen || x.got || x.qn) || tests.length;
      return { s, rows, tests, any };
    });
    const active = subjRows.filter(x => x.any);
    app.innerHTML = `<div class="wrap">${gHead(r, m.name)}
      <h1 class="pt">${esc(m.name)}</h1>
      <p class="muted"><span lang="en">@${esc(m.username)}</span> · যুক্ত: ${bnDate(m.joined)}</p>
      <h2 class="sec-h">📝 দেওয়া কাজ</h2>
      <div class="card">${r.assignments.length ? `<ul class="act-list">${r.assignments.map(a => { const st = workStatus(a, g.cls, P, Q, subOf(a.id)); return `<li><a href="#/groups/${g.id}/a/${a.id}">${esc(a.title)}</a> ${statusChip(st, a.due)} <span class="muted">${st.items.map(it => `${ACT_INFO[it.act][0]}${it.done ? '✓' : '✗'}`).join(' ')}</span></li>`; }).join('')}</ul>` : '<p class="muted">এই গ্রুপে এখনো কোনো কাজ দেওয়া হয়নি।</p>'}</div>
      <h2 class="sec-h">📈 বিষয়ভিত্তিক অগ্রগতি</h2>
      ${active.length ? active.map(x => `<div class="card" style="margin-top:.8rem"><h3 style="font-size:1.1rem">${x.s.ic || ''} ${esc(x.s.name.bn)}</h3>
        <div class="mx-wrap"><table class="mx mx-s"><thead><tr><th>অধ্যায়</th><th>📖 বই</th><th>🎬 পাঠ / 🎧 শোনা</th><th>✏️ অনুশীলন</th><th>❓ কুইজ (সেরা)</th></tr></thead>
        <tbody>${x.rows.map(c => `<tr><th>${bn(c.n)}. ${esc(c.title)}</th><td>${c.book ? '✅' : '—'}</td><td>${c.learn ? '✅' : ''}${c.listen ? '🎧' : ''}${c.learn || c.listen ? '' : '—'}</td><td>${c.got ? `${bn(c.got)}/${bn(c.tot)} · ★${bn(c.st)}` : '—'}</td><td>${c.q === null ? '—' : `${bn(c.q)}% <small class="muted">(${bn(c.qn)} বার)</small>`}</td></tr>`).join('')}</tbody></table></div>
        ${x.tests.length ? `<p style="margin-top:.6rem">🎯 সম্পূর্ণ মূল্যায়ন: ${x.tests.map(t => `${bn(t.score)}/${bn(t.total)} <small class="muted">(${bnDate(t.at)})</small>`).join(', ')}</p>` : ''}</div>`).join('')
        : '<p class="muted">এই শিক্ষার্থী এখনো কোনো পাঠ শুরু করেনি।</p>'}
    </div>`;
  }

  // Student: join a group and see the work their teachers set.
  function pageGroupsStudent() {
    WHERE = 'শিক্ষকের দেওয়া কাজ';
    const head = `${crumbs([['হোম', '/home'], [WHERE]])}<h1 class="pt">${L(T('শিক্ষকের দেওয়া কাজ', 'Work from my teacher', 'واجبات من معلّمي'))}</h1>`;
    app.innerHTML = loading(head);
    api('groups?a=mine').then(r => {
      if (path() !== '/groups') return;
      if (!r.ok) { app.innerHTML = `<div class="wrap">${head}<p class="err">${gErr(r.error)}</p></div>`; return; }
      const gMap = {}; r.groups.forEach(g => { gMap[g.id] = g; });
      ensure(workKeys(r.assignments, a => gMap[a.group].cls)).catch(() => {}).then(() => { if (path() === '/groups') studentList(r, gMap, head); });
    });
  }
  function studentList(r, gMap, head) {
    {
      const P = prog(), Q = quizzes();
      const subOf = aid => r.submissions.find(s => s.assignment === aid);
      const rows = r.assignments.map(a => ({ a, g: gMap[a.group], st: workStatus(a, gMap[a.group].cls, P, Q, subOf(a.id)) }));
      const todo = rows.filter(x => x.st.done < x.st.total), done = rows.filter(x => x.st.done === x.st.total);
      const item = x => `<a class="card task" href="#/task/${x.a.id}"><span><b>${esc(x.a.title)}</b><br><span class="muted">${esc(x.g.name)} · ${workWhere(x.a, x.g.cls) || 'বাড়ির কাজ'}${x.a.due ? ' · শেষ তারিখ: ' + bnDate(x.a.due) : ''}</span></span>${statusChip(x.st, x.a.due)}</a>`;
      app.innerHTML = `<div class="wrap">${head}
        ${r.groups.length ? `<h2 class="sec-h">⏳ করতে হবে (${bn(todo.length)})</h2>${todo.map(item).join('') || '<p class="muted">সব কাজ শেষ! 🎉</p>'}
          ${done.length ? `<h2 class="sec-h">✅ শেষ হয়েছে (${bn(done.length)})</h2>${done.map(item).join('')}` : ''}` : ''}
        <form class="card form" id="join" style="margin-top:1.4rem;max-width:520px">
          <h2 style="font-size:1.1rem">🔑 শিক্ষকের গ্রুপে যুক্ত হও</h2>
          <p class="muted">শিক্ষক তোমাকে ৬ অক্ষরের একটি কোড দেবেন। সেটি এখানে লেখো। যুক্ত হলে শিক্ষক তোমার পাঠের অগ্রগতি, কুইজের ফল আর জমা দেওয়া কাজ দেখতে পারবেন।</p>
          <div><label for="j-code">গ্রুপ কোড</label><input class="in" id="j-code" maxlength="8" autocapitalize="characters" autocomplete="off" spellcheck="false" lang="en" style="max-width:200px;text-transform:uppercase;letter-spacing:.15em"></div>
          <p class="err" id="j-err" role="alert"></p>
          <button class="btn btn-solid" type="submit">যুক্ত হও</button>
        </form>
        ${r.groups.length ? `<div class="card" style="margin-top:1rem"><h2 style="font-size:1.05rem">আমার গ্রুপ</h2><ul class="mem">${r.groups.map(g => `<li><b>${esc(g.name)}</b> <span class="muted">· শিক্ষক: ${esc(g.teacher)}</span> <button class="btn-x" type="button" data-leave="${g.id}">গ্রুপ ছাড়ো</button></li>`).join('')}</ul></div>` : ''}
      </div>`;
      $('join').addEventListener('submit', async e => {
        e.preventDefault();
        const code = $('j-code').value.trim(); if (!code) { $('j-err').textContent = 'কোড লেখো।'; return; }
        const x = await api('groups?a=join', 'POST', { code });
        if (!x.ok) { $('j-err').textContent = gErr(x.error); return; }
        render(true);
      });
      app.querySelectorAll('[data-leave]').forEach(b => b.addEventListener('click', async () => {
        if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'নিশ্চিত?'; return; }
        await api('groups?a=leave', 'POST', { group: b.dataset.leave }); render(true);
      }));
    }
  }

  // Student: one piece of work: links to each activity, and the homework form.
  function pageTask(aid) {
    WHERE = 'শিক্ষকের দেওয়া কাজ';
    const here = path(), head = crumbs([['হোম', '/home'], ['শিক্ষকের দেওয়া কাজ', '/groups'], ['কাজ']]);
    app.innerHTML = loading(head);
    api('groups?a=mine').then(r => {
      if (path() !== here) return;
      const a = r.ok && r.assignments.find(x => x.id === String(aid));
      if (!a) { app.innerHTML = `<div class="wrap">${head}<p class="err">${gErr(r.ok ? 'not_found' : r.error)}</p></div>`; return; }
      const g = r.groups.find(x => x.id === a.group), sub = r.submissions.find(s => s.assignment === a.id);
      if (a.sid && !LOADED[`${g.cls}-${a.sid}`]) { loadSubj(`${g.cls}-${a.sid}`).catch(() => {}).then(() => { if (path() === here) render(true); }); return; }
      const st = workStatus(a, g.cls, prog(), quizzes(), sub);
      WHERE = a.title;
      app.innerHTML = `<div class="wrap">${head}
        <h1 class="pt">${esc(a.title)}</h1>
        <div class="card"><p class="muted">${esc(g.name)} · শিক্ষক: ${esc(g.teacher)}${workWhere(a, g.cls) ? ' · ' + workWhere(a, g.cls) : ''}</p>
          ${a.due ? `<p style="margin-top:.3rem">জমার শেষ তারিখ: <b>${bnDate(a.due)}</b> ${Date.now() > Date.parse(a.due) && st.done < st.total ? '<span class="wk wk-late">সময় পেরিয়ে গেছে</span>' : ''}</p>` : ''}
          ${a.instructions ? `<div class="ins"><b>শিক্ষকের নির্দেশনা:</b><br>${nl(a.instructions)}</div>` : ''}</div>
        <h2 class="sec-h">যা যা করতে হবে ${statusChip(st, a.due)}</h2>
        <div class="task-steps">${st.items.map(it => { const h = actLink(a, g.cls, it.act); const I = ACT_INFO[it.act];
          return `<div class="card step ${it.done ? 'ok' : ''}"><span class="ic">${it.done ? '✅' : I[0]}</span><span class="body"><b>${L(T(I[1], I[2], I[3]), true)}</b>${it.part ? `<br><span class="muted">${it.part}</span>` : ''}</span>${h ? `<a class="btn ${it.done ? 'btn-quiet' : 'btn-solid'}" href="${h}">${it.done ? 'আবার দেখো' : 'শুরু করো'} →</a>` : ''}</div>`; }).join('')}</div>
        ${a.acts.includes('homework') ? hwForm(sub) : ''}
      </div>`;
      if (a.acts.includes('homework')) wireHw(a, sub);
    });
  }
  function hwForm(sub) {
    const locked = sub && sub.reviewed;
    return `<h2 class="sec-h">📝 বাড়ির কাজ</h2>
      ${sub && sub.reviewed ? `<div class="card fb"><p><b>শিক্ষকের মূল্যায়ন</b> <span class="muted">(${bnTime(sub.reviewed)})</span></p>${sub.marks ? `<p style="font-size:1.3rem;margin-top:.3rem">নম্বর: <b>${esc(sub.marks)}</b></p>` : ''}${sub.feedback ? `<div class="ins">${nl(sub.feedback)}</div>` : ''}</div>` : ''}
      ${sub ? `<div class="card sub-box" style="margin-top:.8rem"><p class="muted">✅ জমা দিয়েছ: ${bnTime(sub.at)}</p>${sub.body ? `<div class="ans">${nl(sub.body)}</div>` : ''}${sub.link ? `<p>🔗 <a href="${esc(sub.link)}" target="_blank" rel="noopener noreferrer nofollow">${esc(sub.link)}</a></p>` : ''}${sub.file ? `<p><button class="btn btn-quiet" type="button" data-file="${sub.id}">📎 ${esc(sub.file.name)}</button></p><div class="file-view" id="fv-${sub.id}"></div>` : ''}</div>` : ''}
      ${locked ? '' : `<form class="card form" id="hw" style="margin-top:.8rem;max-width:720px">
        <p class="muted">${sub ? 'শিক্ষক মূল্যায়ন করার আগ পর্যন্ত আবার জমা দিয়ে আগেরটি বদলাতে পারবে।' : 'উত্তর লিখতে পারো, খাতার ছবি তুলে দিতে পারো, বা একটি লিংক দিতে পারো।'}</p>
        <div><label for="hw-body">তোমার উত্তর</label><textarea class="in" id="hw-body" rows="6" maxlength="5000">${sub ? esc(sub.body) : ''}</textarea></div>
        <div><label for="hw-file">খাতার ছবি বা PDF (ঐচ্ছিক, সর্বোচ্চ ৩ মেগাবাইট)</label><input class="in" type="file" id="hw-file" accept="image/*,application/pdf">${sub && sub.file ? `<p class="muted" style="font-size:.9rem">নতুন ফাইল না দিলে আগের ফাইল (${esc(sub.file.name)}) থেকে যাবে।</p>` : ''}</div>
        <div><label for="hw-link">লিংক (ঐচ্ছিক)</label><input class="in" type="url" id="hw-link" maxlength="500" lang="en" placeholder="https://" value="${sub ? esc(sub.link) : ''}"></div>
        <p class="err" id="hw-err" role="alert"></p>
        <button class="btn btn-solid btn-lg" type="submit" id="hw-go">${sub ? 'আবার জমা দাও' : 'জমা দাও'}</button>
      </form>`}`;
  }
  // Phone photos are large: shrink pictures to a sharp, readable JPEG before sending.
  function readFile(f) {
    return new Promise((ok, bad) => {
      if (f.type === 'application/pdf') {
        if (f.size > 3 * 1024 * 1024) return bad('file_big');
        const fr = new FileReader(); fr.onload = () => ok({ name: f.name, type: f.type, data: String(fr.result).split(',')[1] }); fr.onerror = () => bad('file_type'); fr.readAsDataURL(f); return;
      }
      if (!f.type.startsWith('image/')) return bad('file_type');
      const img = new Image(), url = URL.createObjectURL(f);
      img.onload = () => {
        let w = img.naturalWidth, h = img.naturalHeight; const s = Math.min(1, 1800 / Math.max(w, h)); w = Math.round(w * s); h = Math.round(h * s);
        const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        let qy = 0.82, d = c.toDataURL('image/jpeg', qy);
        while (d.length * 0.75 > 2.8 * 1024 * 1024 && qy > 0.4) { qy -= 0.12; d = c.toDataURL('image/jpeg', qy); }
        ok({ name: f.name.replace(/\.[^.]+$/, '') + '.jpg', type: 'image/jpeg', data: d.split(',')[1] });
      };
      img.onerror = () => { URL.revokeObjectURL(url); bad('file_type'); };
      img.src = url;
    });
  }
  function wireHw(a, sub) {
    wireFiles();
    const f = $('hw'); if (!f) return;
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const err = $('hw-err'), btn = $('hw-go'); err.textContent = '';
      const body = $('hw-body').value.trim(), link = $('hw-link').value.trim(), file = $('hw-file').files[0];
      let fd = null;
      if (file) { try { btn.disabled = true; btn.textContent = 'ফাইল প্রস্তুত হচ্ছে…'; fd = await readFile(file); } catch (x) { err.textContent = gErr(x); btn.disabled = false; btn.textContent = 'জমা দাও'; return; } }
      if (!body && !link && !fd && !(sub && sub.file)) { err.textContent = GERR.empty; btn.disabled = false; btn.textContent = 'জমা দাও'; return; }
      btn.disabled = true; btn.textContent = 'জমা হচ্ছে…';
      const x = await api('groups?a=submit', 'POST', { assignment: a.id, body, link, file: fd, keepFile: !fd && !!(sub && sub.file) });
      if (!x.ok) { err.textContent = gErr(x.error); btn.disabled = false; btn.textContent = 'জমা দাও'; return; }
      window.AalSound && window.AalSound.chime && window.AalSound.chime('win');
      render(true);
    });
  }
  // A short "work from teacher" box on the home page.
  function homeWorkBox() {
    const u = me(); if (!u) return '';
    if (u.role === 'parent') return `<a class="card home-work" href="#/groups"><span class="ic">👪</span><span><b>${L(T('সন্তানের অগ্রগতি', 'My child\'s progress', 'تقدّم ابني'), true)}</b><br><span class="muted">${MEDIUM === 'en' ? 'Open a group, give the code to your child, then see lessons, quizzes and homework' : 'গ্রুপ খুলে কোডটি সন্তানকে দিন; তারপর তার পাঠ, কুইজ ও বাড়ির কাজ দেখুন'}</span></span><span class="go">→</span></a>`;
    if (isGuide(u)) return `<a class="card home-work" href="#/groups"><span class="ic">👩‍🏫</span><span><b>${L(T('আমার শিক্ষার্থী গ্রুপ', 'My student groups', 'مجموعات طلابي'), true)}</b><br><span class="muted">${EB('শিক্ষার্থীদের অগ্রগতি দেখুন, কাজ দিন, বাড়ির কাজ মূল্যায়ন করুন', 'See students\' progress, set work and mark homework')}</span></span><span class="go">→</span></a>`;
    return `<a class="card home-work" href="#/groups" id="hw-box"><span class="ic">📝</span><span><b>${L(T('শিক্ষকের দেওয়া কাজ', 'Work from my teacher', 'واجبات من معلّمي'), true)}</b><br><span class="muted" id="hw-box-t">${EB('শিক্ষকের গ্রুপে যুক্ত হও, দেওয়া কাজ দেখো ও বাড়ির কাজ জমা দাও', 'Join your teacher\'s group, see the work set and hand in homework')}</span></span><span class="go">→</span></a>`;
  }
  function fillHomeWorkBox() {
    if (!$('hw-box')) return;
    api('groups?a=mine').then(r => {
      const t = $('hw-box-t'); if (!t || !r.ok || !r.groups.length) return;
      const P = prog(), Q = quizzes(), gm = {}; r.groups.forEach(g => { gm[g.id] = g; });
      if (workKeys(r.assignments, a => gm[a.group].cls).some(k => !LOADED[k])) { ensure(workKeys(r.assignments, a => gm[a.group].cls)).then(fillHomeWorkBox).catch(() => {}); return; }
      const left = r.assignments.filter(a => { const s = workStatus(a, gm[a.group].cls, P, Q, r.submissions.find(x => x.assignment === a.id)); return s.done < s.total; }).length;
      t.innerHTML = left ? `<b style="color:#B3122A">${EB(`${bn(left)}টি কাজ বাকি আছে`, `${left} task${left === 1 ? '' : 's'} left`)}</b>` : EB('সব কাজ শেষ! 🎉', 'All work done! 🎉');
    });
  }

  // ---------- audiobook: listen to the whole chapter (phone's own voice, nothing downloaded) ----------
  // Turns written maths into words a voice can read: 1/100, =, ×, units after numbers, short forms.
  const VERB_O = new Set('আঁকব আঁকল আসত আসব উঠব উঠল এসেছিল কমল করছিল করত করব করল করেছিল কাটব কাটল কিনল খাব খেল গড়ল গাইব গিয়েছিল গেল ঘটল চলব চলল চাইব চাইল চিনব চেয়েছিল ছিল ছেড়েছিল জমল জানত জানব জানল জানাব জানাল তাকাব তুলব তুলল থাকত থাকব থামল দাঁড়াব দিত দিয়েছিল দিল দেখব দেখল দেখাব দেখাল ধরব ধরল নামল নিত নিয়েছিল নিল পড়ত পড়ব পড়ল পাঠাব পাব পারত পারব পারল পেত পেয়েছিল পেল পৌঁছাল ফেলব ফেলল বদলাব বদলাল বলত বলব বলল বলেছিল বসল বসাব বাঁচাল বানাত বানাব বানাল বুঝল বোঝাল ভাবব ভাবল মাপব মাপল মেশাব মেশাল রইল রাখত রাখব রাখল লাগল লাগাব লিখব লিখল লিখেছিল লুকাল শিখব শিখল শুনব শুনল শেখাল হাঁটব দেব নেব যাব হব হত যেত থাকল খেলল বুঝব বুঝত শেখাব খুঁজব খুঁজল মেলাব মেলাল এল'.split(' '));
  function speakable(s, lang) {
    s = String(s || '').replace(/\*\*/g, '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, '');
    if (lang === 'bn') {
      const DW = ['শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়'], dg = d => '০১২৩৪৫৬৭৮৯'.indexOf(d) >= 0 ? '০১২৩৪৫৬৭৮৯'.indexOf(d) : +d;
      const LET = { A: 'এ', B: 'বি', C: 'সি', D: 'ডি', E: 'ই', F: 'এফ', G: 'জি', H: 'এইচ', I: 'আই', J: 'জে', K: 'কে', L: 'এল', M: 'এম', N: 'এন', O: 'ও', P: 'পি', Q: 'কিউ', R: 'আর', S: 'এস', T: 'টি', U: 'ইউ', V: 'ভি', W: 'ডাবলিউ', X: 'এক্স', Y: 'ওয়াই', Z: 'জেড' };
      s = s.replace(/\s*\((?:[A-Za-z]{1,4}|[A-Za-z]{1,3}\/[A-Za-z]{1,3})\)/g, '')                       // "মিটার (m)": the Bangla word is already said
        .replace(/([0-9০-৯])\s*(km|cm|mm|kg|mg|ml|m|g|L|l|s)\b/g, (_, d, u) => d + ' ' + ({ km: 'কিলোমিটার', cm: 'সেন্টিমিটার', mm: 'মিলিমিটার', kg: 'কিলোগ্রাম', mg: 'মিলিগ্রাম', ml: 'মিলিলিটার', m: 'মিটার', g: 'গ্রাম', L: 'লিটার', l: 'লিটার', s: 'সেকেন্ড' }[u]))
        .replace(/([0-9০-৯]+)\.([0-9০-৯]+)/g, (_, a, b) => `${/^[0০]+$/.test(a) ? 'শূন্য' : a} দশমিক ${[...b].map(d => DW[dg(d)]).join(' ')}`)   // ০.১৫ = শূন্য দশমিক এক পাঁচ
        .replace(/([0-9০-৯]+)\s*[-–]\s*([0-9০-৯]+)(?=\s*[:\u0980-\u09FF])/g, '$1 থেকে $2')                   // ধাপ ২-৩
        .replace(/([\u0980-\u09FF])-(?=[\u0980-\u09FF])/g, '$1 ')                                          // থামা-ঘড়ি
        .replace(/([\u0980-\u09FF\u09E6-\u09EF)"”'’!?])\.(?=\s|$)/g, '$1।')                               // a Bangla sentence ends with ।
        .replace(/\b([A-Z]{2,5})\b/g, w => [...w].map(c => LET[c] || c).join(' '))                         // SI = এস আই
        .replace(/[“”"]/g, '').replace(/\s*[:;]\s*/g, ', ').replace(/\s*\(\s*/g, ', ').replace(/\s*\)\s*/g, ', ')
        .replace(/,\s*(?=[,।?!]|$)/g, '').replace(/^\s*,\s*/, '')
      s = s.replace(/\{([^{}\/]+)\/([^{}]+)\}/g, (_, a, b) => `${b} ভাগের ${a}`)
        .replace(/ল\.সা\.গু\./g, 'লসাগু').replace(/গ\.সা\.গু\./g, 'গসাগু')
        .replace(/(\d)\s*(km|cm|mm|kg|mg|ml|m|g|L|l|s)\b/g, (_, d, u) => d + ' ' + ({ km: 'কিলোমিটার', cm: 'সেন্টিমিটার', mm: 'মিলিমিটার', kg: 'কিলোগ্রাম', mg: 'মিলিগ্রাম', ml: 'মিলিলিটার', m: 'মিটার', g: 'গ্রাম', L: 'লিটার', l: 'লিটার', s: 'সেকেন্ড' }[u]))
        .replace(/\s*=\s*/g, ' সমান ').replace(/\s*×\s*/g, ' গুণ ').replace(/\s*÷\s*/g, ' ভাগ ').replace(/\s+\+\s+/g, ' যোগ ').replace(/\s+[−-]\s+/g, ' বিয়োগ ')
        .replace(/\s*→\s*/g, ', তারপর ').replace(/%/g, ' শতাংশ').replace(/°/g, ' ডিগ্রি').replace(/²/g, ' বর্গ').replace(/³/g, ' ঘন')
        .replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[d]);
      // spoken Bangla: শিখব is said শিখবো, ভাবল is said ভাবলো (the page keeps the standard spelling)
      s = s.replace(/[\u0980-\u09FF]+/g, w => (VERB_O.has(w) || /(?:ে|য়ে)ছিল$/.test(w)) ? w + 'ো' : w);
    } else {
      s = s.replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '$1 over $2')
        .replace(/(\d)\s*(km|cm|mm|kg|mg|ml|m|g|L|l|s)\b/g, (_, d, u) => d + ' ' + ({ km: 'kilometres', cm: 'centimetres', mm: 'millimetres', kg: 'kilograms', mg: 'milligrams', ml: 'millilitres', m: 'metres', g: 'grams', L: 'litres', l: 'litres', s: 'seconds' }[u]))
        .replace(/\s*=\s*/g, ' equals ').replace(/\s*×\s*/g, ' times ').replace(/\s*÷\s*/g, ' divided by ').replace(/\s+\+\s+/g, ' plus ').replace(/\s+[−-]\s+/g, ' minus ')
        .replace(/\s*→\s*/g, ', then ').replace(/%/g, ' percent').replace(/°/g, ' degrees').replace(/²/g, ' squared').replace(/³/g, ' cubed');
    }
    return s.replace(/\s+/g, ' ').trim();
  }
  const shown = s => esc(String(s || '').replace(/\*\*/g, '').replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '$1/$2'));
  // split into sentences so the voice never stops mid-way and the reader can follow line by line
  const sentences = s => String(s || '').split(/\n+|(?<=[।?!])\s+|(?<=[a-z\u0980-\u09FF)"'”]\.)\s+(?=[A-Z"\u0980-\u09FF“])/).map(x => x.trim()).filter(Boolean);
  function chapterScript(c, n, lang) {
    const t = o => (o && (o[lang] || (lang === 'en' ? '' : o.bn))) || '';
    const W = lang === 'en'
      ? { ch: `Chapter ${n}`, why: 'Why learn this?', out: 'After studying this chapter properly, you will be able to:', idea: 'Idea', key: 'The key points.', rule: 'Remember the rule.', life: 'In daily life.', ex: 'Worked example', sol: 'Solution.', ans: 'Answer:', sum: 'Summary', sumIn: 'Let us remember what we learned in this chapter.', words: 'Key words of this chapter:', end: 'This is the end of the chapter. Now try the practice questions and the quiz.', intro: 'Introduction' }
      : { ch: `অধ্যায় ${bn(n)}`, why: 'কেন শিখব?', out: 'এই অধ্যায় যথাযথভাবে অধ্যয়ন শেষে তুমি যা পারবে:', idea: 'ধারণা', key: 'মূল কথাগুলো।', rule: 'নিয়মটি মনে রাখো।', life: 'দৈনন্দিন জীবনে।', ex: 'উদাহরণ', sol: 'সমাধান।', ans: 'উত্তর:', sum: 'সারসংক্ষেপ', sumIn: 'চলো, এই অধ্যায়ে যা শিখলাম তা মনে করি।', words: 'এই অধ্যায়ের মূল শব্দ:', end: 'অধ্যায়টি এখানে শেষ। এবার অনুশীলনের প্রশ্ন আর কুইজ করে দেখো।', intro: 'ভূমিকা' };
    const nums = lang === 'en' ? ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'] : ['এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট'];
    const secs = [];
    secs.push({ h: W.intro, lines: [lang === 'en' ? `${W.ch}. ${t(c.title)}.`.replace('..', '.') : `${W.ch}। ${t(c.title)}।`, W.why, ...sentences(t(c.why))] });
    if ((c.outcomes || []).length) secs.push({ h: lang === 'en' ? 'What you will learn' : 'যা শিখবে', lines: [W.out, ...c.outcomes.map((o, i) => `${nums[i] || i + 1}. ${t(o)}`)] });
    (c.concepts || []).forEach((cp, i) => {
      const L2 = [`${W.idea} ${lang === 'en' ? i + 1 : bn(i + 1)}: ${t(cp.title)}.`, ...sentences(t(cp.story))];
      if (cp.scenes && cp.scenes.length) { L2.push(W.key); cp.scenes.forEach(x => L2.push(...sentences(t(x.t)))); }
      if (t(cp.rule)) { L2.push(W.rule); L2.push(...sentences(t(cp.rule))); }
      if (t(cp.apply)) { L2.push(W.life); L2.push(...sentences(t(cp.apply))); }
      secs.push({ h: t(cp.title), lines: L2.filter(Boolean) });
    });
    (c.examples || []).forEach((ex, i) => {
      const L2 = [`${W.ex} ${lang === 'en' ? i + 1 : bn(i + 1)}.`, ...sentences(t(ex.q)), W.sol];
      (ex.steps || []).forEach(st => L2.push(...sentences(t(st))));
      if (t(ex.ans)) L2.push(`${W.ans} ${t(ex.ans)}`);
      secs.push({ h: `${W.ex} ${lang === 'en' ? i + 1 : bn(i + 1)}`, lines: L2 });
    });
    const S2 = [W.sumIn];
    (c.concepts || []).forEach(cp => { if (t(cp.rule)) S2.push(...sentences(t(cp.rule))); });
    const words = (c.gloss || []).map(g => (lang === 'en' ? g[1] : g[0])).filter(Boolean);
    if (words.length) S2.push(`${W.words} ${words.join(', ')}.`);
    S2.push(W.end);
    secs.push({ h: W.sum, lines: S2 });
    return secs;
  }

  // for tools/narrate: the exact lines the audiobook shows, with the words a voice should say
  window.aalScript = (key, n, lang) => {
    const c = ((window.CHAPTERS || {})[key] || [])[n - 1]; if (!c) return null;
    return chapterScript(c, n, lang).map(sec => ({ h: sec.h, lines: sec.lines.map(l => ({ text: l, say: speakable(l, lang) })) }));
  };
  let LISTEN = null;   // the player that is running, so leaving the page stops the voice
  function stopListen() { if (LISTEN) { LISTEN.stop(); LISTEN = null; } }
  function pageListen(n) {
    const c = ch(n); if (!c) return pageChapters();
    const SND = window.AalSound;
    WHERE = `অধ্যায় ${bn(n)} · শুনি`;
    const hasEn = !!(c.title && c.title.en);
    let lang = MEDIUM === 'en' && hasEn ? 'en' : 'bn';
    const posKey = `aal.listen.${K}-${n}`;
    const speeds = [0.75, 1, 1.25, 1.5];
    let speed = LS.get('aal.listen.speed', 1);
    const draw = () => {
      const secs = chapterScript(c, n, lang);
      const voice = SND && SND.pick(lang);
      const other = lang === 'bn' ? 'en' : 'bn';
      const otherVoice = SND && hasEn && SND.pick(other);
      let flat = []; secs.forEach((s, si) => s.lines.forEach((l, li) => flat.push({ si, li, text: l })));
      const saved = LS.get(posKey, null);
      let at = saved && saved.lang === lang && saved.i < flat.length ? saved.i : 0;
      // a teacher's recording, when this chapter has one that still matches the text line by line
      // recorded voices for this chapter: the AI narrators and/or a teacher; each must still match the text line by line
      const V = window.VOICES || {}, fits = v => v && v.t.length === flat.length ? v : null;
      const srcs = [
        { id: 'ai', v: fits(V[`${K}-${n}-${lang}-ai`]), label: lang === 'en' ? '🎙️ AI voice' : '🎙️ AI কণ্ঠ' },
      ].filter(x => x.v);
      const want = LS.get('aal.listen.src', srcs[0] ? srcs[0].id : 'phone');
      const pick = want === 'phone' ? null : (srcs.find(x => x.id === want) || srcs[0] || null);
      const recOk = srcs.length ? srcs[0].v : null, rec = pick ? pick.v : null;
      app.innerHTML = `<div class="wrap">${chapterCrumbs(n, lang === 'en' ? 'Listen' : 'শুনি')}
        <h1 class="pt">🎧 ${L(T(`অধ্যায়টি শোনো`, `Listen to the chapter`, `استمع إلى الفصل`))}</h1>
        <p class="muted">${esc(c.title[lang] || c.title.bn)}</p>
        ${hasEn ? `<div class="books med-pick lis-lang" role="radiogroup" aria-label="ভাষা">
          <button type="button" class="btn ${lang === 'bn' ? 'btn-solid' : 'btn-quiet'}" data-ll="bn" role="radio" aria-checked="${lang === 'bn'}">বাংলায় শোনো</button>
          <button type="button" class="btn ${lang === 'en' ? 'btn-solid' : 'btn-quiet'}" data-ll="en" role="radio" aria-checked="${lang === 'en'}" lang="en">Listen in English</button></div>` : ''}
        ${srcs.length ? `<div class="books med-pick lis-lang" role="radiogroup" aria-label="কার কণ্ঠে শুনবে">
          ${srcs.map(x => `<button type="button" class="btn ${pick && pick.id === x.id ? 'btn-solid' : 'btn-quiet'}" data-src="${x.id}" role="radio" aria-checked="${!!(pick && pick.id === x.id)}">${x.label} (${lang === 'en' ? x.v.mb : bn(x.v.mb)} MB)</button>`).join('')}
          <button type="button" class="btn ${pick ? 'btn-quiet' : 'btn-solid'}" data-src="phone" role="radio" aria-checked="${!pick}">📱 ${lang === 'en' ? 'Phone\'s voice (no data)' : 'ফোনের কণ্ঠ (ডেটা লাগে না)'}</button></div>` : ''}
        ${rec ? '' : !window.speechSynthesis ? `<div class="card lis-warn"><p>এই ব্রাউজারে পড়ে শোনানোর সুবিধা নেই। Chrome দিয়ে খোলো।</p></div>`
          : !voice ? `<div class="card lis-warn"><p><b>${lang === 'bn' ? 'এই ফোনে বাংলা কণ্ঠ এখনো নামানো নেই।' : 'This phone has no English voice yet.'}</b></p>
            <p style="margin-top:.4rem">একবার নামিয়ে নিলে ইন্টারনেট ছাড়াই শোনা যাবে। Android ফোনে: <b>Settings → System → Languages &amp; input → Text-to-speech output → Google (Speech Recognition &amp; Synthesis) → ⚙ → Install voice data → ${lang === 'bn' ? 'বাংলা (বাংলাদেশ)' : 'English (United Kingdom)'}</b>। তারপর এই পাতাটি আবার খোলো।</p>
            ${otherVoice ? `<p style="margin-top:.6rem"><button class="btn btn-solid" type="button" data-ll="${other}">${other === 'en' ? 'ততক্ষণ English-এ শোনো' : 'বাংলায় শোনো'}</button></p>` : ''}</div>` : ''}
        <div class="card lis-player" aria-label="অডিও প্লেয়ার">
          <div class="lis-now" id="lis-now" aria-live="polite"></div>
          <div class="lis-bar"><i id="lis-prog"></i></div>
          <div class="lis-ctl">
            <button class="lis-b" id="lis-prev" type="button" aria-label="আগের অংশ">⏮</button>
            <button class="lis-b" id="lis-back" type="button" aria-label="আগের বাক্য">↺</button>
            <button class="lis-play" id="lis-play" type="button" aria-label="চালাও">▶</button>
            <button class="lis-b" id="lis-fwd" type="button" aria-label="পরের বাক্য">↻</button>
            <button class="lis-b" id="lis-next" type="button" aria-label="পরের অংশ">⏭</button>
          </div>
          <div class="lis-sp">${lang === 'en' ? 'Speed' : 'গতি'}: ${speeds.map(v => `<button type="button" class="chip-b${v === speed ? ' on' : ''}" data-sp="${v}">${lang === 'en' ? v + '×' : bn(v) + '×'}</button>`).join('')}</div>
        </div>
        <div class="lis-text" id="lis-text">${secs.map((s, si) => `<section class="lis-sec" id="ls-${si}"><h2 class="lis-h"><button type="button" data-go="${si}">▶</button> ${shown(s.h)}</h2><p>${s.lines.map((l, li) => `<span class="lis-s" data-i="${flat.findIndex(f => f.si === si && f.li === li)}">${shown(l)}</span>`).join(' ')}</p></section>`).join('')}</div>
        <p class="muted" style="margin-top:1rem;font-size:.92rem">${lang === 'en' ? 'This audio reads Aalonova\'s lesson for this chapter, written to follow the NCTB textbook. Read the textbook chapter too.' : (pick && pick.id === 'rec' ? 'এই অধ্যায়টি পড়ে শুনিয়েছেন একজন শিক্ষক। ' : pick && pick.id === 'ai' ? 'এই অধ্যায়টি পড়েছে Microsoft Azure-এর AI কণ্ঠ। ' : '') + 'এই অডিওতে পাঠ্যবইয়ের অধ্যায় অনুসরণ করে লেখা Aalonova-র পাঠটি পড়ে শোনানো হয়। পাঠ্যবইয়ের অধ্যায়টিও পড়ো বা কাউকে পড়ে শোনাতে বলো।'}</p>
      </div>`;
      app.querySelectorAll('[data-ll]').forEach(b => b.addEventListener('click', () => { stopListen(); lang = b.dataset.ll; draw(); }));
      app.querySelectorAll('[data-src]').forEach(b => b.addEventListener('click', () => { stopListen(); LS.set('aal.listen.src', b.dataset.src); draw(); }));
      if (!rec && (!window.speechSynthesis || !voice)) { app.querySelectorAll('.lis-player button').forEach(b => { b.disabled = true; }); return; }
      let playing = false, gen = 0, lock = null;
      const spans = [...app.querySelectorAll('.lis-s')];
      const mark = () => {
        spans.forEach(s => s.classList.toggle('on', +s.dataset.i === at));
        const f = flat[at] || flat[flat.length - 1];
        $('lis-now').textContent = `${secs[f.si].h} · ${lang === 'en' ? `part ${f.si + 1} of ${secs.length}` : `অংশ ${bn(f.si + 1)}/${bn(secs.length)}`}`;
        $('lis-prog').style.width = Math.round(100 * at / Math.max(1, flat.length - 1)) + '%';
        const on = spans[at]; if (on && playing) { const r = on.getBoundingClientRect(); if (r.top < 120 || r.bottom > innerHeight - 110) window.scrollBy({ top: r.top - innerHeight / 3, behavior: 'smooth' }); }
        LS.set(posKey, { lang, i: at });
      };
      const setBtn = () => { const b = $('lis-play'); b.textContent = playing ? '⏸' : '▶'; b.setAttribute('aria-label', playing ? 'থামাও' : 'চালাও'); };
      const wake = async on => { try { if (on && navigator.wakeLock && !lock) lock = await navigator.wakeLock.request('screen'); if (!on && lock) { lock.release(); lock = null; } } catch (e) {} };
      const finish = () => {
        playing = false; setBtn(); wake(false); at = flat.length - 1; mark();
        SND.chime('done'); if (me() && me().role !== 'teacher') setStars(`${K}-${n}-listen`, 1);
        LS.set(posKey, { lang, i: 0 });
      };
      // recorded voice: one audio file, streamed; the line being read is found from its start time
      let au = null;
      const audio = () => {
        if (au) return au;
        au = new Audio(); au.preload = 'none'; au.src = rec.src;
        au.addEventListener('timeupdate', () => {
          if (!playing || au.seeking) return;
          let i = 0; while (i + 1 < rec.t.length && rec.t[i + 1] <= au.currentTime + 0.05) i++;
          if (i !== at) { at = i; mark(); }
        });
        au.addEventListener('waiting', () => { if (playing) $('lis-now').textContent = 'অডিও লোড হচ্ছে…'; });
        au.addEventListener('playing', () => mark());
        au.addEventListener('pause', () => { if (playing && !au.ended) { playing = false; setBtn(); wake(false); mark(); } });
        au.addEventListener('ended', () => { finish(); at = 0; fetch(rec.src).catch(() => {}); });   // the fetch keeps a copy for listening offline
        au.addEventListener('error', () => { if (!playing) return; playing = false; setBtn(); wake(false); au = null; $('lis-now').textContent = 'অডিও আসছে না। ইন্টারনেট দেখে আবার ▶ চাপো, অথবা "ফোনের কণ্ঠ" বেছে নাও।'; });
        return au;
      };
      const recAt = () => {
        const x = audio(); mark(); x.currentTime = rec.t[at]; x.defaultPlaybackRate = x.playbackRate = speed;
        const p = x.play(); if (p && p.catch) p.catch(() => {});
      };
      const speakAt = () => {
        if (rec) return recAt();
        const my = ++gen;
        speechSynthesis.cancel();
        if (at >= flat.length) return finish();
        mark();
        const u = new SpeechSynthesisUtterance(speakable(flat[at].text, lang));
        try { u.voice = voice; } catch (e) {} u.lang = voice.lang; u.rate = (lang === 'en' ? 0.88 : 0.85) * speed; u.pitch = 0.84;   // a little deeper and slower: calm, clear reading
        const nextOne = () => { if (my !== gen || !playing) return; at++; setTimeout(() => { if (my === gen && playing) speakAt(); }, flat[at] && flat[at].li === 0 ? 1100 : 380); };   // natural breath between sentences, a longer pause between parts
        u.onend = nextOne; u.onerror = e => { if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; nextOne(); };
        speechSynthesis.speak(u);
      };
      const play = () => { playing = true; setBtn(); wake(true); speakAt(); };
      const hush = () => { gen++; if (au) au.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); };
      const pause = () => { playing = false; hush(); setBtn(); wake(false); mark(); };
      const jump = i => { at = Math.max(0, Math.min(flat.length - 1, i)); if (playing) speakAt(); else mark(); };
      const secStart = si => flat.findIndex(f => f.si === si);
      $('lis-play').addEventListener('click', () => (playing ? pause() : play()));
      $('lis-back').addEventListener('click', () => jump(at - 1));
      $('lis-fwd').addEventListener('click', () => jump(at + 1));
      $('lis-prev').addEventListener('click', () => { const si = flat[at].si; const st = secStart(si); jump(at > st + 1 ? st : secStart(Math.max(0, si - 1))); });
      $('lis-next').addEventListener('click', () => { const si = flat[at].si; if (si + 1 < secs.length) jump(secStart(si + 1)); });
      app.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { at = secStart(+b.dataset.go); play(); }));
      spans.forEach(s => s.addEventListener('click', () => { at = +s.dataset.i; play(); }));
      app.querySelectorAll('[data-sp]').forEach(b => b.addEventListener('click', () => {
        speed = +b.dataset.sp; LS.set('aal.listen.speed', speed);
        app.querySelectorAll('[data-sp]').forEach(x => x.classList.toggle('on', x === b));
        if (playing) { if (rec) audio().playbackRate = speed; else speakAt(); }
      }));
      LISTEN = { stop: () => { playing = false; hush(); if (au) { au.removeAttribute('src'); au = null; } wake(false); } };
      mark();
    };
    draw();
    NEXT = { href: `${B}/${n}/learn/1`, label: 'শিখি' };
  }
  // ---------- pages ----------
  // ===== 2027 redesign: landing, bookshelf, book page, chapter page =====
  // the site's own words (menus, cards, book names) in the chosen version only; lessons show both Bangla and English
  const L1 = o => (o && (typeof o === 'string' ? o : MEDIUM === 'en' ? (o.en || o.bn) : o.bn)) || '';
  const LM = o => esc(L1(o));
  const COVERS = ['#0F6E5C', '#B4233C', '#1D5FA8', '#C2741B', '#6B3FA0', '#2E7D32', '#A23B72', '#00838F', '#8D5524', '#3949AB', '#AD1457', '#558B2F', '#5D4037', '#C62828', '#00695C', '#283593', '#9E6A00', '#4E342E', '#7B1FA2', '#1565C0', '#EF6C00', '#37474F'];
  const MS = k => (window.MSTAT || {})[k] || [0, 0, 0];
  const bookDone = k => { const n = MS(k)[0]; if (!n) return 0; const Q = quizzes(); let d = 0; for (let i = 1; i <= n; i++) if (Q.some(a => a.qid === `${k}-q${i}`)) d++; return d / n; };
  function coverHTML(C, s, i, big) {
    const k = `${C.id}-${s.id}`, live = subjectStatus(C.id, s.id) === 'live', n = MS(k)[0];
    const nm = MEDIUM === 'en' && s.ev && s.ev !== s.bv ? s.name.en : s.name.bn;
    return `<span class="cover${live ? '' : ' soon'}" style="background:linear-gradient(150deg, ${COVERS[i % COVERS.length]}, ${COVERS[i % COVERS.length]}cc)">
      <span class="cv-cls">${MEDIUM === 'en' ? 'Class ' + C.id : C.name.bn}</span>
      ${live && n ? `<span class="chip">${MEDIUM === 'en' ? n + ' chapters' : bn(n) + 'টি অধ্যায়'}</span>` : !live ? `<span class="chip" style="background:#E8DCC4">${MEDIUM === 'en' ? 'soon' : 'শীঘ্রই'}</span>` : ''}
      <span class="ic" aria-hidden="true">${s.ic}</span><span class="tt"${MEDIUM === 'en' ? ' lang="en"' : ''}>${esc(nm)}</span></span>`;
  }
  let SHELF_CLS = null;
  function shelfHTML(opts = {}) {
    const u = me(); let cls = SHELF_CLS || LS.get('aal.cls', (u && u.cls) || 6); if (cls === 10) cls = 9;
    const C = CLASSES.find(c => c.id === cls) || CLASSES[0], en = MEDIUM === 'en';
    const live = C.subjects.filter(s => subjectStatus(C.id, s.id) === 'live').length;
    return `<section class="shelf" id="shelf">
      <div class="shelf-head"><div><p class="eyebrow">${en ? 'Academic learning · NCTB 2026' : 'একাডেমিক শিক্ষা · NCTB ২০২৬'}</p><h2>${opts.title || (en ? 'Choose your book' : 'তোমার বই বেছে নাও')}</h2></div>
      ${opts.noMed ? '' : `<div class="tabs" role="radiogroup" aria-label="ভার্সন"><button type="button" data-med="bn" aria-pressed="${!en}">বাংলা ভার্সন</button><button type="button" data-med="en" aria-pressed="${en}" lang="en">English Version</button></div>`}</div>
      <div class="tabs" role="group" aria-label="শ্রেণি" style="margin-top:.8rem">${CLASSES.map(c => `<button type="button" data-shelf="${c.id}" aria-pressed="${c.id === C.id}">${en ? 'Class ' + c.id : c.name.bn}</button>`).join('')}</div>
      <p class="shelf-note">${en ? `${C.name.en}: ${live} of ${C.subjects.length} books have full lessons; the others open the NCTB textbook.` : `${C.name.bn}: ${bn(C.subjects.length)}টি বইয়ের ${bn(live)}টিতে পূর্ণ পাঠ আছে; বাকিগুলোতে এখন NCTB পাঠ্যবই খোলে।`}</p>
      <div class="shelf-row">${C.subjects.map((s, i) => {
        const k = `${C.id}-${s.id}`, stt = subjectStatus(C.id, s.id), d = stt === 'live' ? bookDone(k) : 0;
        const href = stt === 'live' ? `#/c/${C.id}/${s.id}` : `#/subject/${C.id}/${s.id}`;
        return `<a class="book" href="${href}">${coverHTML(C, s, i)}<span class="bk-nm"${en ? ' lang="en"' : ''}>${esc(en && s.ev && s.ev !== s.bv ? s.name.en : s.name.bn)}</span>${stt === 'live' ? `<span class="meter" title="${Math.round(d * 100)}%"><i style="width:${Math.round(d * 100)}%"></i></span>` : ''}</a>`;
      }).join('')}</div>
    </section>`;
  }
  function wireShelf() {
    app.querySelectorAll('[data-shelf]').forEach(b => b.addEventListener('click', () => { SHELF_CLS = +b.dataset.shelf; LS.set('aal.cls', SHELF_CLS); const y = window.scrollY; render(true); window.scrollTo(0, y); }));
  }
  // speak a word in English (British) or Arabic with the phone's own voice
  // Arabic words play from their own recording (pron/<subject>.js lists where each word sits); otherwise the device voice
  let arAud = null, arStop = 0;
  const arFind = t => { const W = window.ARW || {}, k0 = String(t).trim(), k1 = k0.replace(/[.,؟!?:،]+$/, ''); for (const k in W) { const x = W[k].w[k0] || W[k].w[k1]; if (x) return { src: W[k].src, s: x[0], e: x[1] }; } return null; };
  function sayWord(text, lang) {
    if (lang === 'ar') {
      const f = arFind(text);
      if (f) {
        if (window.speechSynthesis) speechSynthesis.cancel(); clearTimeout(arStop);
        if (!arAud || arAud.dataset.src !== f.src) { if (arAud) arAud.pause(); arAud = new Audio(f.src); arAud.dataset.src = f.src; arAud.preload = 'auto'; }
        const go = () => {
          arAud.currentTime = f.s;
          arAud.play().then(() => { if (Math.abs(arAud.currentTime - f.s) > .3) arAud.currentTime = f.s; arStop = setTimeout(() => arAud.pause(), Math.max(300, (f.e - f.s) * 1000 + 120)); }).catch(() => {});
        };
        if (arAud.readyState >= 1) go(); else arAud.addEventListener('loadedmetadata', go, { once: true });
        return;
      }
    }
    if (!window.speechSynthesis || !text) return;
    const vs = speechSynthesis.getVoices(), pref = lang === 'ar' ? ['ar-SA', 'ar'] : lang === 'bn' ? ['bn-BD', 'bn'] : ['en-GB', 'en-IN', 'en'];
    let v = null; for (const p of pref) { v = vs.find(x => x.lang && x.lang.replace('_', '-').startsWith(p)); if (v) break; }
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang === 'ar' ? 'ar-SA' : lang === 'bn' ? 'bn-BD' : 'en-GB'; if (v) u.voice = v; u.rate = .85; speechSynthesis.speak(u);
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { e.preventDefault(); sayWord(b.dataset.say, b.dataset.lang); } });
  const NOVA_ART = `<svg class="nova-art" viewBox="0 0 460 400" role="img" aria-label="আলোনোভা: শিক্ষা আর ভাষার আলো">
    <defs><radialGradient id="sunG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE9B0"/><stop offset=".55" stop-color="#F5A623"/><stop offset="1" stop-color="#F5A623" stop-opacity="0"/></radialGradient></defs>
    <circle cx="230" cy="200" r="150" fill="url(#sunG)" opacity=".55"/>
    <g class="spin-slow"><ellipse cx="230" cy="200" rx="185" ry="70" fill="none" stroke="#FFFFFF" stroke-opacity=".25" stroke-width="2" stroke-dasharray="4 8"/></g>
    <path d="M230 120 L248 182 L312 200 L248 218 L230 280 L212 218 L148 200 L212 182 Z" fill="#FFF3D1"/><circle cx="230" cy="200" r="22" fill="#F5A623"/>
    <g class="floaty"><rect x="18" y="70" width="150" height="88" rx="18" fill="#FFFFFF"/><text x="38" y="104" font-size="26">📚</text><text x="74" y="104" font-size="17" font-weight="700" fill="#13254F" font-family="Anek Bangla, sans-serif">পাঠ্যবই</text><text x="38" y="138" font-size="14" fill="#5B6478" font-family="Hind Siliguri, sans-serif">৬ষ্ঠ–১০ম শ্রেণি</text></g>
    <g class="floaty d2"><rect x="292" y="40" width="152" height="104" rx="18" fill="#0E9F87"/><text x="310" y="74" font-size="20" font-weight="700" fill="#fff" font-family="Anek Bangla, sans-serif">আলো</text><text x="310" y="100" font-size="18" fill="#E2F5F0">light</text><text x="430" y="128" font-size="22" fill="#FFE3A3" text-anchor="end" font-family="Noto Naskh Arabic, serif">نُور</text></g>
    <g class="floaty d3"><rect x="270" y="270" width="170" height="80" rx="18" fill="#FFFFFF"/><text x="290" y="320" font-size="28">🎧</text><text x="330" y="305" font-size="16" font-weight="700" fill="#13254F" font-family="Anek Bangla, sans-serif">শুনে শিখি</text><text x="330" y="330" font-size="13" fill="#5B6478" font-family="Hind Siliguri, sans-serif">অধ্যায় অডিওবুক</text></g>
    <g class="floaty d2"><rect x="30" y="268" width="150" height="80" rx="18" fill="#FFFFFF"/><text x="50" y="318" font-size="28">🎯</text><text x="90" y="303" font-size="16" font-weight="700" fill="#13254F" font-family="Anek Bangla, sans-serif">যাচাই করি</text><text x="90" y="328" font-size="13" fill="#5B6478" font-family="Hind Siliguri, sans-serif">কুইজ ও পরীক্ষা</text></g>
  </svg>`;
  const siteFoot = () => `<footer class="site-foot"><div class="wrap cols">
      <div><b>Aalonova</b> · ${MEDIUM === 'en' ? 'school subjects and languages, free, for Classes 6–10.' : 'ষষ্ঠ–দশম শ্রেণির পাঠ্যবিষয় ও ভাষা শিক্ষা, বিনামূল্যে।'}<br><span style="font-size:.88rem">${MEDIUM === 'en' ? 'This is not the official NCTB website. Lessons support the textbook; they do not replace it.' : 'এটি NCTB-র অফিসিয়াল ওয়েবসাইট নয়। পাঠগুলো পাঠ্যবইয়ের সহায়ক, বিকল্প নয়।'}</span></div>
      <div><a class="foot-how" href="#/how">${MEDIUM === 'en' ? 'How it works' : 'কীভাবে শিখবে'}</a><span class="foot-how"> · </span><a href="#/privacy">${MEDIUM === 'en' ? 'Privacy policy' : 'গোপনীয়তা নীতি'}</a></div>
    </div></footer>`;
  function pageWelcome(focus) {
    WHERE = 'কীভাবে শিখবে';
    const u = me(), M = window.MSTAT || {}, en = MEDIUM === 'en';
    let nc = 0, nq = 0, nw = 0; Object.values(M).forEach(v => { nc += v[0]; nq += v[2]; nw += v[3] || 0; });
    const total = CLASSES.reduce((a, c) => a + c.subjects.length, 0);
    const X = (b, e) => en ? e : b;
    app.innerHTML = `<div class="wrap"><h1 class="pt" style="margin-top:1.4rem">${X('Aalonova কীভাবে কাজ করে', 'How Aalonova works')}</h1>
      <div class="pillars">
        <div class="pillar p-acad"><div class="ic">📚</div><h3>${X('একাডেমিক শিক্ষা', 'Academic learning')}</h3>
          <p>${X('NCTB-র ২০২৬ সালের পাঠ্যবই অনুযায়ী প্রতিটি অধ্যায়: গল্প ও অ্যানিমেশনে ধারণা, ধাপে ধাপে উদাহরণ, নিজে অনুশীলন, চিন্তার প্রশ্ন আর মূল্যায়ন।', 'Every chapter of the NCTB 2026 textbooks: ideas through stories and animation, worked examples, practice, thinking questions and assessment.')}</p>
          <div class="chips"><span>${X('ষষ্ঠ–দশম শ্রেণি', 'Classes 6–10')}</span><span>${X('বাংলা ও English ভার্সন', 'Bangla & English versions')}</span><span>${X('ধারাবাহিক ও সমাপনী মূল্যায়ন', 'formative & final assessment')}</span></div>
          <a class="pill navy" href="#/shelf">${X('বই বেছে নাও', 'Choose a book')} →</a></div>
        <div class="pillar p-lang"><div class="ic">🌐</div><h3>${X('ভাষা শিক্ষা', 'Language learning')}</h3>
          <p>${X('স্কুলের পড়ার পাশাপাশি বাংলা, ইংরেজি ও আরবি: প্রতিটি পাঠের শব্দ উচ্চারণসহ, শব্দ-কার্ড, শুনে বলা আর ছোট যাচাই; সাথে তিন ভাষার পাঠ্যবইয়ের পূর্ণ কোর্স।', 'Bangla, English and Arabic alongside school work: words from every lesson with pronunciation, word cards, listen-and-say and quick checks, plus full textbook courses in all three languages.')}</p>
          <div class="chips"><span>বাংলা</span><span>English</span><span lang="ar">العربية</span><span>${X('উচ্চারণসহ শব্দভান্ডার', 'pronounced word bank')}</span><span>${X('শুনে শিখি', 'listen & learn')}</span></div>
          <a class="pill teal" href="#/languages">${X('ভাষা শেখা শুরু করো', 'Start a language')} →</a></div>
      </div>
      <div class="minis">
        <div class="card mini"><div class="ic">🎧</div><h3>${X('পড়তে কষ্ট? শুনে নাও', 'Hard to read? Listen')}</h3><p>${X('পুরো অধ্যায় অডিওবুকের মতো, যে লাইন পড়া হচ্ছে তা আলো হয়ে থাকে।', 'The whole chapter as an audiobook, with the line being read lit up.')}</p></div>
        <div class="card mini"><div class="ic">🆘</div><h3>${X('আটকে গেলে ইঙ্গিত', 'A hint when stuck')}</h3><p>${X('যেখানে আটকেছ ঠিক সেখানেই সাহায্য; শেষটা তুমিই করবে।', 'Help right where you stopped; you finish it yourself.')}</p></div>
        <div class="card mini"><div class="ic">👩‍🏫</div><h3>${X('শিক্ষকের গ্রুপ', 'Teacher groups')}</h3><p>${X('কাজ দেওয়া, অগ্রগতি দেখা, বাড়ির কাজে নম্বর।', 'Set work, see progress, mark homework.')}</p></div>
        <div class="card mini"><div class="ic">📶</div><h3>${X('কম ইন্টারনেটেও চলে', 'Works on weak internet')}</h3><p>${X('একবার খোলা বই পরে ইন্টারনেট ছাড়াও খোলে।', 'A book opened once opens again offline.')}</p></div>
      </div>

      <div class="sec-head" id="how"><p class="eyebrow">${X('কীভাবে শিখবে', 'How you learn')}</p><h2>${X('প্রতিটি অধ্যায়ে শেখার পাঁচ ধাপ', 'Five steps in every chapter')}</h2><p>${X('শিক্ষাবিজ্ঞানের প্রমাণিত ক্রমে: আগে বোঝা, তারপর দেখা, নিজে করা, গভীরে ভাবা, শেষে যাচাই।', 'In a proven order: understand, see it done, do it yourself, think deeper, then check.')}</p></div>
      <div class="journey">
        <div class="jstep"><div class="ic">🎬</div><h3>${X('শিখি', 'Learn')}</h3><p>${X('গল্প, অ্যানিমেশন, বাস্তব উদাহরণ', 'Story, animation, real life')}</p></div>
        <div class="jstep"><div class="ic">🧩</div><h3>${X('উদাহরণ', 'Examples')}</h3><p>${X('আগে নিজে, তারপর সমাধান', 'Try first, then the solution')}</p></div>
        <div class="jstep"><div class="ic">🏆</div><h3>${X('অনুশীলন', 'Practice')}</h3><p>${X('নিজে করলে ৩টি তারা', 'Three stars if you do it yourself')}</p></div>
        <div class="jstep"><div class="ic">🪜</div><h3>${X('ভাবো', 'Think')}</h3><p>${X('ব্লুমের ছয় ধাপের প্রশ্ন', 'Questions on Bloom\'s six levels')}</p></div>
        <div class="jstep"><div class="ic">🎯</div><h3>${X('যাচাই', 'Check')}</h3><p>${X('কুইজ, শেষে সমাপনী মূল্যায়ন', 'Quiz, then the final assessment')}</p></div>
      </div>


      <section class="langband">
        <div><p class="eyebrow">${X('ভাষা শিক্ষা', 'Language learning')}</p><h2>${X('বাংলা, ইংরেজি ও আরবি', 'Bangla, English and Arabic')}</h2>
          <p>${X('মাতৃভাষার পাশাপাশি আরও ভাষা জানা দেশে-বিদেশে পড়াশোনা ও কাজের সুযোগ বাড়ায়।', 'Knowing more languages besides your mother tongue opens study and work at home and abroad.')}</p>
          <ul><li>${X('স্কুলের পাঠ্যবইয়ের পড়া বাংলা ও ইংরেজিতে; আরবি শেখার জায়গা "ভাষা শিখি"', 'School subjects are in Bangla and English; Arabic is taught in Languages')}</li><li>${X(`${bn(nw)}টি শব্দ উচ্চারণসহ, শব্দ-কার্ডে শেখো`, `${nw} words with pronunciation, as word cards`)}</li><li>${X('শুনে বলো, তারপর ছোট যাচাই', 'Listen and say, then a quick check')}</li></ul>
          <a class="pill solid" href="#/languages">🌐 ${X('ভাষা শিখি', 'Learn a language')}</a></div>
        <div class="wordcards">${[['আলো', 'light', 'نُور', 'নূর'], ['বই', 'book', 'كِتَاب', 'কিতাব'], ['বন্ধু', 'friend', 'صَدِيق', 'সাদিক']].map(w => `<div class="wcard"><div><b>${w[0]}</b><small><span lang="en">${w[1]}</span> · <span lang="ar">${w[2]}</span> (${w[3]})</small></div><span><button class="say" type="button" data-say="${w[1]}" data-lang="en" aria-label="English শোনো">🔊</button> <button class="say" type="button" data-say="${w[2]}" data-lang="ar" aria-label="আরবি শোনো">🔈</button></span></div>`).join('')}</div>
      </section>

      <div class="sec-head" id="teachers"><p class="eyebrow">${X('শিক্ষক ও অভিভাবক', 'Teachers and parents')}</p><h2>${X('প্রতিটি শিক্ষার্থীর শেখা চোখের সামনে', 'See how each child is learning')}</h2></div>
      <div class="duo">
        <div class="card"><h3>👩‍🏫 ${X('শিক্ষক', 'Teachers')}</h3><ul>
          <li>${X('কোড দিয়ে গ্রুপ খুলুন, শিক্ষার্থীরা কোড দিয়ে যোগ দেবে।', 'Open a group with a code; students join with it.')}</li>
          <li>${X('অধ্যায়, অনুশীলন, কুইজ বা বাড়ির কাজ দিন, শেষ তারিখসহ।', 'Set chapters, practice, quizzes or homework with a due date.')}</li>
          <li>${X('কে কোনটা শেষ করেছে এক টেবিলে দেখুন; বাড়ির কাজে নম্বর ও মন্তব্য দিন।', 'See who finished what in one table; mark homework with comments.')}</li></ul>
          <p style="margin-top:.8rem"><a class="pill sm navy" href="${u ? '#/groups' : '#/'}">${u ? X('আমার গ্রুপ', 'My groups') : X('শিক্ষক অ্যাকাউন্ট খুলুন', 'Teacher account')} →</a></p></div>
        <div class="card"><h3>👪 ${X('অভিভাবক', 'Parents')}</h3><ul>
          <li>${X('পাঠ NCTB-র ২০২৬ সালের বই অনুযায়ী; পাঠ্যবইয়ের সহায়ক।', 'Lessons follow the NCTB 2026 books and support the textbook.')}</li>
          <li>${X('কোনো টাকা লাগে না, বিজ্ঞাপন নেই।', 'No fees and no ads.')}</li>
          <li>${X('"আমার ফলাফল" পাতায় কুইজ ও পরীক্ষার ফল দেখুন।', 'See quiz and exam results on "My results".')}</li></ul></div>
      </div>
      ${!u ? `<p style="text-align:center;margin-top:1.6rem">${X('শিখতে অ্যাকাউন্ট লাগে না। সব ডিভাইসে অগ্রগতি রাখতে', 'No account needed to learn. To keep progress on every device,')} <a href="#/signup/student">${X('বিনামূল্যে অ্যাকাউন্ট খোলো', 'create a free account')}</a> · <a href="#/signin">${X('ঢোকো', 'sign in')}</a></p>` : ''}
    </div>
    ${siteFoot()}`;
    NEXT = null;
    if (focus) setTimeout(() => { const el = document.getElementById(focus); if (el) el.scrollIntoView({ block: 'start' }); }, 30);
  }

  // ---------- start page: who are you → version → class → sign in (or open an account) ----------
  function pageStart() {
    WHERE = 'শুরু';
    const en = MEDIUM === 'en', X = (b, e) => en ? e : b;
    const role = LS.get('aal.role', ''), cls = LS.get('aal.cls', 0), picked = LS.get('aal.picked', {});
    const hasMed = !!picked.med, hasCls = !!picked.cls && !!cls;
    const M = window.MSTAT || {}; let nc = 0, nq = 0, nw = 0; Object.values(M).forEach(v => { nc += v[0]; nq += v[2]; nw += v[3] || 0; });
    const total = CLASSES.reduce((a, c) => a + c.subjects.length, 0);
    const clsQ = { student: X('তুমি কোন শ্রেণিতে পড়ো?', 'Which class are you in?'), teacher: X('কোন শ্রেণিতে পড়ান?', 'Which class do you teach?'), parent: X('সন্তান কোন শ্রেণিতে পড়ে?', 'Which class is your child in?') }[role] || X('কোন শ্রেণি?', 'Which class?');
    const step = (n, on, done, title, body) => `<div class="st-step${on ? '' : ' off'}${done ? ' done' : ''}"><div class="st-h"><span class="st-n">${done ? '✓' : en ? n : bn(n)}</span><b>${title}</b></div>${on ? body : ''}</div>`;
    const btn = (attr, val, cur, label, extra = '') => `<button type="button" class="st-b" ${attr}="${val}" aria-pressed="${val === cur}"${extra}>${label}</button>`;
    app.innerHTML = `<section class="hero3 start"><div class="wrap">
        <div>
          <p class="eyebrow">✦ ${X('শেখার নতুন আলো', 'A new light for learning')}</p>
          <h1>${X('পাঠ্যবই আর ভাষা,<br><span class="glow">এক জায়গায় শিখি</span>', 'School subjects and languages,<br><span class="glow">learned in one place</span>')}</h1>
          <p class="lead">${X('ষষ্ঠ থেকে দশম শ্রেণির জাতীয় শিক্ষাক্রমের সব বিষয়, সাথে বাংলা, ইংরেজি ও আরবি ভাষা শিক্ষা। সম্পূর্ণ বিনামূল্যে।', 'Every subject of the national curriculum for Classes 6 to 10, plus Bangla, English and Arabic as languages. Completely free.')}</p>
          <div class="stats"><div><b>${en ? total : bn(total)}</b><span>${X('পাঠ্যবই', 'textbooks')}</span></div><div><b>${en ? nc : bn(nc)}</b><span>${X('অধ্যায়', 'chapters')}</span></div><div><b>${en ? nq : bn(nq)}</b><span>${X('উদাহরণ ও অনুশীলন', 'examples & practice')}</span></div><div><b>${en ? nw : bn(nw)}</b><span>${X('তিন ভাষার শব্দ', 'words in 3 languages')}</span></div></div>
        </div>
        <div class="card st-card" aria-label="${X('শুরু করো', 'Get started')}">
          ${step(1, true, !!role, X('তুমি কে?', 'Who are you?'), `<div class="st-row">${ROLES.map(r => btn('data-role', r, role, `${ROLE_IC[r]} ${ROLE_N[r][en ? 1 : 0]}`)).join('')}</div>`)}
          ${step(2, !!role, hasMed, X('কোন ভার্সন?', 'Which version?'), `<div class="st-row">${btn('data-medpick', 'bn', hasMed ? MEDIUM : '', 'বাংলা ভার্সন')}${btn('data-medpick', 'en', hasMed ? MEDIUM : '', 'English Version', ' lang="en"')}</div>`)}
          ${step(3, !!role && hasMed, hasCls, clsQ, `<div class="st-row">${CLASSES.map(c => btn('data-cls', String(c.id), hasCls ? String(cls) : '', en ? (c.id === 9 ? 'Class 9–10' : 'Class ' + c.id) : c.name.bn)).join('')}</div>`)}
          ${step(4, !!role && hasMed && hasCls, false, X('ঢোকো', 'Sign in'), `<form class="form st-form" id="st-si" novalidate>
              <div><label for="st-user">${X('ইউজারনেম', 'Username')}</label><input class="in" id="st-user" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" lang="en"></div>
              <div><label for="st-pass">${X('পাসওয়ার্ড', 'Password')}</label><input class="in" id="st-pass" type="password" maxlength="100" autocomplete="current-password"></div>
              <p class="err" id="st-err" role="alert"></p>
              <button class="btn btn-solid btn-lg" type="submit" id="st-go">${X('ঢোকো', 'Sign in')} →</button>
            </form>
            <div class="st-new"><span>${X('নতুন?', 'New here?')}</span> <a class="btn btn-quiet" href="#/signup/${role}">${X('অ্যাকাউন্ট খোলো', 'Create an account')}</a></div>
            <p class="st-guest"><a href="#/shelf">${X('অ্যাকাউন্ট ছাড়া বইগুলো দেখো →', 'Look at the books without an account →')}</a> <span class="muted">${X('(অগ্রগতি শুধু এই ডিভাইসে থাকবে)', '(progress stays on this device only)')}</span></p>`)}
        </div>
      </div></section>
      ${siteFoot()}`;
    const pick = (k, v) => { const P = LS.get('aal.picked', {}); P[k] = 1; LS.set('aal.picked', P); };
    app.querySelectorAll('[data-role]').forEach(b => b.addEventListener('click', () => { LS.set('aal.role', b.dataset.role); render(true); }));
    app.querySelectorAll('[data-medpick]').forEach(b => b.addEventListener('click', () => { pick('med'); setMedium(b.dataset.medpick); }));
    app.querySelectorAll('[data-cls]').forEach(b => b.addEventListener('click', () => { pick('cls'); LS.set('aal.cls', +b.dataset.cls); SHELF_CLS = +b.dataset.cls; render(true); setTimeout(() => { const f = $('st-user'); if (f) f.focus({ preventScroll: false }); }, 30); }));
    const f = $('st-si');
    if (f) f.addEventListener('submit', async e => {
      e.preventDefault();
      const err = $('st-err'); err.textContent = '';
      const username = $('st-user').value.trim().toLowerCase(), password = $('st-pass').value;
      if (!username || !password) { err.textContent = X('ইউজারনেম ও পাসওয়ার্ড লেখো।', 'Type your username and password.'); return; }
      $('st-go').disabled = true;
      const r = await api('login', 'POST', { username, password });
      $('st-go').disabled = false;
      if (!r.ok) { err.textContent = errText(r.error); return; }
      signedIn(r); go('/home');
    });
  }
  // ---------- the bookshelf of the chosen class ----------
  function pageShelf() {
    WHERE = 'পাঠ্যবই';
    app.innerHTML = `<div class="wrap">${shelfHTML({})}</div>${siteFoot()}`;
    wireShelf();
  }

  // ---------- language learning: every Class 6 subject, chapter by chapter, in Bangla > English > Arabic ----------
  // Three steps in each chapter: the texts with pronunciation in Bangla letters, the word cards, then a quiz.
  const LCLS = 6, LTAG = { bn: 'বাংলা', en: 'English', ar: 'العربية' };
  const lOrder = () => (MEDIUM === 'en' ? ['en', 'bn', 'ar'] : ['bn', 'en', 'ar']);
  const lSubs = () => CLASSES.find(c => c.id === LCLS).subjects.filter(s => subjectStatus(LCLS, s.id) === 'live');
  const lPron = (t, l) => { const s = l === 'en' ? (window.pronEn ? window.pronEn(t) : '') : l === 'ar' ? (window.pronAr ? window.pronAr(t) : '') : ''; return s && /[\u0980-\u09FF]/.test(s) ? s : ''; };
  const lClean = s => String(s || '').replace(/\*\*/g, '').replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '$1/$2').trim();
  const lWordsN = s => String(s || '').split(/\s+/).filter(Boolean).length;
  const lShort = t => lWordsN(t.en) >= 12 && lWordsN(t.ar) < lWordsN(t.en) * .55;   // the Arabic is a short version, not a full translation
  let lSay = [], lNow = -1;
  function lSpeak(i) {
    const x = lSay[i]; if (!x) return;
    if (!window.speechSynthesis) return;
    const busy = lNow === i && speechSynthesis.speaking; speechSynthesis.cancel(); if (arAud) arAud.pause();
    if (busy) { lNow = -1; return; }
    lNow = i;
    if (x.l === 'ar' && arFind(x.t)) { sayWord(x.t, 'ar'); return; }
    const pref = { bn: ['bn-BD', 'bn'], en: ['en-GB', 'en-IN', 'en'], ar: ['ar-SA', 'ar'] }[x.l], vs = speechSynthesis.getVoices(); let v = null;
    for (const p of pref) { v = vs.find(y => y.lang && y.lang.replace('_', '-').startsWith(p)); if (v) break; }
    x.t.split(/(?<=[।.?!؟;])\s+|\n/).filter(Boolean).forEach(p => { const u = new SpeechSynthesisUtterance(p); u.lang = pref[0]; if (v) u.voice = v; u.rate = .85; speechSynthesis.speak(u); });
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-lsay]'); if (b) { e.preventDefault(); lSpeak(+b.dataset.lsay); } });
  const lCell = (t, l, short) => { const s = lClean(t[l]); if (!s) return ''; lSay.push({ t: s, l }); const pr = lPron(s, l);
    return `<div class="lx ${l}"><div class="lx-h"><span class="wtag">${LTAG[l]}</span>${short && l === 'ar' ? `<small class="lx-s">${EB('সংক্ষেপে', 'short version')}</small>` : ''}<button class="say-s" type="button" data-lsay="${lSay.length - 1}" aria-label="${EB('শোনো', 'Listen')}: ${LTAG[l]}">🔊</button></div><div class="lx-t" lang="${l}"${l === 'ar' ? ' dir="rtl"' : ''}>${fmt(t[l], l)}</div>${pr ? `<div class="lx-p" lang="bn">${esc(pr)}</div>` : ''}</div>`; };
  // one text in three languages: short ones side by side, long ones one under another
  const lOne = (t, short) => { if (lClean(t.bn) === lClean(t.en) && lClean(t.en) === lClean(t.ar)) return `<div class="lrow down">${lCell(t, 'bn')}</div>`;   // Sanskrit, Pali or musical notes: the same in every version
    const long = Math.max(lClean(t.bn).length, lClean(t.en).length) > 110; return `<div class="lrow ${long ? 'down' : 'side'}">${lOrder().map(l => lCell(t, l, short)).join('')}</div>`; };
  // a long text is cut into matching sentences when all three languages have the same number of them
  const lCut = (s, l) => String(s || '').split(l === 'bn' ? /(?<=[।?!])\s+/ : /(?<=[.?!؟])\s+(?![a-z])/).map(x => x.trim()).filter(Boolean);
  function lText(t) {
    if (!t) return ''; if (typeof t === 'string') t = { bn: t, en: '', ar: '' };
    const short = lShort(t);
    const by = f => { const a = ['bn', 'en', 'ar'].map(f); return a[0].length > 1 && a[0].length === a[1].length && a[1].length === a[2].length ? a[0].map((_, i) => ({ bn: a[0][i], en: a[1][i], ar: a[2][i] })) : null; };
    const lines = by(l => String(t[l] || '').split('\n').map(x => x.trim()).filter(Boolean));
    const parts = (lines || [t]).flatMap(x => (!short && lClean(x.bn).length > 110 && by(l => lCut(x[l], l))) || [x]);
    return parts.map(x => lOne(x, short && lShort(x) || short && !lines)).join('');
  }
  const lSections = (key, n) => {
    const c = window.CHAPTERS[key][n - 1], BP = (window.BOOKPARTS || {})[`${key}-${n}`], PX = (window.PARTX || {})[`${key}-${n}`], S = [];
    S.push({ h: EB('অধ্যায়ের নাম ও পরিচয়', 'Chapter name and introduction'), t: [c.title, c.why] });
    if (BP && PX) BP.slice(0, PX.length).forEach(x => S.push({ h: L1(x.t), t: [x.t, x.sum, x.act] }));
    else c.concepts.forEach(p => S.push({ h: L1(p.title), t: [p.title, p.story, ...(p.scenes || []).map(s => s.t), p.apply, p.rule] }));
    if ((c.outcomes || []).length) S.push({ h: EB('এই অধ্যায়ে যা শিখলে', 'What you learned in this chapter'), t: c.outcomes });
    return S.map(s => ({ ...s, t: s.t.filter(Boolean) }));
  };
  function lWords(key, n) {
    const c = window.CHAPTERS[key][n - 1], out = [], seen = new Set();
    const add = (b, e, a, p) => { b = lClean(b); e = lClean(e); a = lClean(a); if (!b || !e || !a || !/[A-Za-z]/.test(e) || !/[\u0600-\u06FF]/.test(a)) return; const k = e.toLowerCase(); if (seen.has(k) || seen.has(b)) return; seen.add(k); seen.add(b); out.push({ bn: b, en: e, ar: a, enPr: lPron(e, 'en'), arPr: p || lPron(a, 'ar') }); };
    (c.gloss || []).forEach(g => add(g[0], g[1], g[2], g[3]));
    ((window.TERMS || {})[`${key}-${n}`] || []).filter(t => t[1] !== '(spelling)').forEach(t => add(t[0], t[1], t[2]));
    return out;
  }
  const lKnown = () => new Set(LS.get('aal.words', []));
  const lDone = (w, K0) => K0.has(`en:${w.en}`) && K0.has(`ar:${w.ar}`);
  const lStar = (key, n, x) => prog()[`${key}-${n}-${x}`] || 0;
  const lMark = (key, n, x, v) => { const u = me(); if (u && u.role !== 'student') return; if (lStar(key, n, x) < v) setStars(`${key}-${n}-${x}`, v); };
  const lHero = (title, sub, crumb) => `<section class="lhero"><div class="wrap">${crumb ? `<p class="lcrumb">${crumb}</p>` : `<p class="eyebrow">🌐 ${EB('ভাষা শিক্ষা', 'Language learning')}</p>`}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div></section>`;
  function pageLanguages(sid, n, step) {
    const X = EB; lSay = []; lNow = -1; if (window.speechSynthesis) speechSynthesis.cancel();
    const subs = lSubs(), S = subs.find(s => s.id === sid), nm = s => esc(X(s.name.bn, s.name.en));
    if (!S) {
      if (sid) return go('/languages', true);
      WHERE = X('ভাষা শিখি', 'Languages'); const P = prog();
      app.innerHTML = `${lHero(X('বাংলা, ইংরেজি ও আরবি শিখি', 'Learn English, Bangla and Arabic'), X('ষষ্ঠ শ্রেণির প্রতিটি বিষয়ের পাঠ তিন ভাষায়; ইংরেজি ও আরবির উচ্চারণ বাংলায় লেখা।', 'The lessons of every Class 6 subject in three languages, with English and Arabic pronunciation in Bangla letters.'))}
      <div class="wrap">
        <div class="lrow side lsample">${lOrder().map(l => lCell({ bn: 'বই আমার বন্ধু।', en: 'The book is my friend.', ar: 'الكِتَابُ صَدِيقِي.' }, l)).join('')}</div>
        <ol class="lsteps"><li><b>📖 ${X('পড়ো ও শোনো', 'Read and listen')}</b><span>${X('একই লেখা তিন ভাষায়', 'The same text in three languages')}</span></li><li><b>🃏 ${X('শব্দ-কার্ড', 'Word cards')}</b><span>${X('দরকারি শব্দ মনে রাখো', 'Remember the key words')}</span></li><li><b>🎯 ${X('কুইজ', 'Quiz')}</b><span>${X('কতটা শিখলে দেখো', 'See how much you learned')}</span></li></ol>
        <div class="sec-head" style="margin-top:1.4rem"><h2>${X('ষষ্ঠ শ্রেণি: একটি বিষয় বেছে নাও', 'Class 6: choose a subject')}</h2></div>
        <div class="courses lsubs">${subs.map(s => { const k = `${LCLS}-${s.id}`, N = MS(k)[0]; let d = 0; for (let i = 1; i <= N; i++) if (P[`${k}-${i}-lq`]) d++;
          return `<a class="card course" href="#/languages/${s.id}"><span class="ic">${s.ic}</span><span><b>${nm(s)}</b><small>${X(`${bn(N)}টি অধ্যায়`, `${N} chapters`)}${d ? X(` · কুইজ শেষ ${bn(d)}টি`, ` · ${d} quizzes done`) : ''}</small></span></a>`; }).join('')}</div>
      </div>${siteFoot()}`;
      NEXT = null; return;
    }
    const key = `${LCLS}-${S.id}`, here = path();
    if (!LOADED[key]) {
      app.innerHTML = `<div class="wrap"><div class="card" style="margin-top:1.4rem"><p class="muted">${X('পাঠ লোড হচ্ছে…', 'Loading the lessons…')}</p></div></div>`;
      loadSubj(key).then(() => { if (path() === here) render(true); }).catch(() => { if (path() === here) app.innerHTML = `<div class="wrap"><div class="card" style="margin-top:1.4rem"><p class="err">${X('ইন্টারনেট সংযোগ নেই, তাই পাঠ লোড হয়নি।', 'No internet, so the lessons did not load.')}</p></div></div>`; });
      return;
    }
    const chs = window.CHAPTERS[key], base = `/languages/${S.id}`, home = `<a href="#/languages">${X('ভাষা শিখি', 'Languages')}</a>`;
    n = +n || 0;
    if (!n || !chs[n - 1]) {
      WHERE = `${X('ভাষা শিখি', 'Languages')} · ${X(S.name.bn, S.name.en)}`;
      const KN = lKnown(), R = LS.get('aal.lquiz', {}); let rd = 0, wk = 0, wt = 0, qd = 0; const sum = { en: [0, 0], ar: [0, 0], s: [0, 0] };
      const rows = chs.map((c, i) => { const m = i + 1, W = lWords(key, m), k = W.filter(w => lDone(w, KN)).length, r = lStar(key, m, 'lr'), q = lStar(key, m, 'lq'); wk += k; wt += W.length; if (r) rd++; if (q) qd++;
        const z = R[`${key}-${m}`]; if (z) Object.keys(sum).forEach(t => { if (z[t]) { sum[t][0] += z[t][0]; sum[t][1] += z[t][1]; } });
        return `<div class="card lch"><div><small class="muted">${X(`অধ্যায় ${bn(m)}`, `Chapter ${m}`)}</small><b>${esc(L1(c.title))}</b></div><div class="lch-s"><a class="pill" href="#${base}/${m}">📖 ${X('পড়ো', 'Read')}${r ? ' ✓' : ''}</a><a class="pill" href="#${base}/${m}/words">🃏 ${X(`শব্দ ${bn(k)}/${bn(W.length)}`, `Words ${k}/${W.length}`)}</a><a class="pill" href="#${base}/${m}/quiz">🎯 ${X('কুইজ', 'Quiz')}${q ? ' ' + '★'.repeat(q) : ''}</a></div></div>`; }).join('');
      const bar = (lab, a, b) => `<div class="lpr"><span>${lab}</span><span class="meter"><i style="width:${b ? Math.round(100 * a / b) : 0}%"></i></span><b>${X(`${bn(a)}/${bn(b)}`, `${a}/${b}`)}</b></div>`;
      app.innerHTML = `${lHero(`${S.ic} ${nm(S)}`, X('প্রতিটি অধ্যায়: পড়ো, শব্দ শেখো, কুইজ দাও।', 'In each chapter: read, learn the words, take the quiz.'), home)}
      <div class="wrap"><div class="card lprog"><b>📊 ${X('তোমার শিখন অগ্রগতি', 'Your learning progress')}</b>${bar(X('অধ্যায় পড়া', 'Chapters read'), rd, chs.length)}${bar(X('শব্দ শেখা', 'Words learned'), wk, wt)}${bar(X('কুইজ শেষ', 'Quizzes done'), qd, chs.length)}${sum.en[1] ? bar(X('কুইজে ইংরেজি', 'English in quizzes'), ...sum.en) + bar(X('কুইজে আরবি', 'Arabic in quizzes'), ...sum.ar) + bar(X('কুইজে বাক্য', 'Sentences in quizzes'), ...sum.s) : ''}</div>${rows}</div>${siteFoot()}`;
      NEXT = { href: `${base}/1`, label: X('অধ্যায় ১', 'Chapter 1') }; return;
    }
    const c = chs[n - 1], W = lWords(key, n); step = ['words', 'quiz'].includes(step) ? step : 'read';
    WHERE = `${X(S.name.bn, S.name.en)} · ${X(`অধ্যায় ${bn(n)}`, `Chapter ${n}`)}`;
    const tab = (id, href, t) => `<a href="#${href}" class="ltab" ${step === id ? 'aria-current="step"' : ''}>${t}</a>`;
    const head = `${lHero(esc(L1(c.title)), '', `${home} › <a href="#${base}">${nm(S)}</a> › ${X(`অধ্যায় ${bn(n)}`, `Chapter ${n}`)}`)}<div class="wrap"><nav class="ltabs" aria-label="${X('ধাপ', 'Steps')}">${tab('read', `${base}/${n}`, X('১. 📖 পড়ো', '1. 📖 Read'))}${tab('words', `${base}/${n}/words`, X('২. 🃏 শব্দ-কার্ড', '2. 🃏 Word cards'))}${tab('quiz', `${base}/${n}/quiz`, X('৩. 🎯 কুইজ', '3. 🎯 Quiz'))}</nav>`;
    if (step === 'read') {
      const hide = new Set(LS.get('aal.lhide', [])), secs = lSections(key, n);
      const body = secs.map((s, i) => `<details class="card lsec"${i < 2 ? ' open' : ''}><summary>${esc(s.h)}</summary>${s.t.map(lText).join('')}</details>`).join('');
      app.innerHTML = `${head}<div class="ltog" role="group" aria-label="${X('কী কী দেখাবে', 'What to show')}"><span class="muted">${X('দেখাও:', 'Show:')}</span>${[...lOrder(), 'pr'].map(l => `<button type="button" class="chip-b${hide.has(l) ? '' : ' on'}" data-lt="${l}" aria-pressed="${!hide.has(l)}">${l === 'pr' ? X('উচ্চারণ', 'Pronunciation') : LTAG[l]}</button>`).join('')}</div>
        <div id="lbody" class="${[...hide].map(l => 'no-' + l).join(' ')}">${body}</div>
        ${body.includes('lx-s') ? `<p class="muted" style="font-size:.9rem">${X('"সংক্ষেপে" লেখা থাকলে আরবি অংশে মূল কথা সংক্ষেপে বলা, প্রতিটি বাক্যের অনুবাদ নয়।', 'Where it says "short version", the Arabic gives the main point, not every sentence.')}</p>` : ''}
        <p class="muted" style="font-size:.9rem">${X('🔊 চাপলে ফোনের নিজস্ব কণ্ঠে শোনা যাবে। বাংলায় লেখা উচ্চারণ কাছাকাছি ধারণা দেয়; শুদ্ধ উচ্চারণ শুনে বা শিক্ষকের কাছে শিখবে।', '🔊 plays in the phone\'s own voice. Pronunciation in Bangla letters is a close guide; learn the exact sound by listening or from a teacher.')}</p></div>`;
      app.querySelectorAll('[data-lt]').forEach(b => b.addEventListener('click', () => {
        const l = b.dataset.lt; hide.has(l) ? hide.delete(l) : hide.add(l);
        if (['bn', 'en', 'ar'].every(x => hide.has(x))) { hide.delete(l); return; }
        LS.set('aal.lhide', [...hide]); b.classList.toggle('on', !hide.has(l)); b.setAttribute('aria-pressed', !hide.has(l)); $('lbody').classList.toggle('no-' + l, hide.has(l)); }));
      const seenAll = () => { if (path() !== here) { window.removeEventListener('scroll', seenAll); return; } if (window.scrollY > 200 && window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 260) { lMark(key, n, 'lr', 1); window.removeEventListener('scroll', seenAll); } };
      window.addEventListener('scroll', seenAll, { passive: true });
      NEXT = { href: `${base}/${n}/words`, label: X('শব্দ-কার্ড', 'Word cards') }; return;
    }
    if (step === 'words') {
      app.innerHTML = `${head}<div id="l2box"></div></div>`;
      let i = 0; const box = $('l2box');
      const one = (w, l) => { const pr = l === 'en' ? w.enPr : l === 'ar' ? w.arPr : ''; return `<div class="wl ${l}"><span class="wtag">${LTAG[l]}</span><div class="word" lang="${l}"${l === 'ar' ? ' dir="rtl"' : ''}>${esc(w[l])}</div>${pr ? `<div class="pr" lang="bn">(${esc(pr)})</div>` : ''}<button class="bigsay" type="button" data-say="${esc(w[l])}" data-lang="${l}" aria-label="${X('শোনো', 'Listen')}: ${LTAG[l]}">🔊</button></div>`; };
      const draw = () => {
        const KN = lKnown(), k = W.filter(w => lDone(w, KN)).length, N = W.length;
        if (k === N) lMark(key, n, 'lw', 1);
        if (i >= N) { box.innerHTML = `<div class="card flash wide"><p style="font-size:1.3rem"><b>🎉 ${X('সব শব্দ দেখা হলো!', 'You have seen every word!')}</b></p><p class="muted">${X(`শেখা হয়েছে ${bn(k)}/${bn(N)}`, `${k} of ${N} learned`)}</p><div class="row3"><button class="pill" type="button" id="wk-again">↺ ${X('আবার দেখি', 'Go again')}</button><a class="pill navy" href="#${base}/${n}/quiz">🎯 ${X('কুইজ দাও', 'Take the quiz')} →</a></div></div>`; $('wk-again').onclick = () => { i = 0; draw(); }; return; }
        const w = W[i], on = lDone(w, KN);
        box.innerHTML = `<div class="card flash wide"><div class="wpair w3">${lOrder().map(l => one(w, l)).join('')}</div>
          <div class="row3">${i ? `<button class="pill" type="button" id="wk-prev">← ${X('আগের', 'Back')}</button>` : ''}<button class="pill ${on ? 'teal' : ''}" type="button" id="wk-yes">✓ ${on ? X('শেখা হয়েছে', 'Learned') : X('শিখেছি', 'I learned it')}</button><button class="pill navy" type="button" id="wk-next2">${X('পরের শব্দ', 'Next word')} →</button></div>
          <div class="count">${X(`শব্দ ${bn(i + 1)}/${bn(N)} · শেখা হয়েছে ${bn(k)}টি`, `Word ${i + 1} of ${N} · ${k} learned`)}</div><div class="wbar" aria-hidden="true"><i style="width:${Math.round(100 * (i + 1) / N)}%"></i></div></div>`;
        $('wk-yes').onclick = () => { const s = lKnown(); ['en', 'ar', 'bn'].forEach(l => on ? s.delete(`${l}:${w[l]}`) : s.add(`${l}:${w[l]}`)); LS.set('aal.words', [...s]); draw(); };
        $('wk-next2').onclick = () => { i++; draw(); }; const p = $('wk-prev'); if (p) p.onclick = () => { i--; draw(); };
      };
      draw(); NEXT = { href: `${base}/${n}/quiz`, label: X('কুইজ', 'Quiz') }; return;
    }
    // quiz: words both ways in English and Arabic, then whole sentences
    const rnd = a => shuf(a, Math.random), Q = [];
    const mk = (kind, pool, x, from, to, ask) => { const bad = rnd(pool.filter(y => y !== x && y[to] !== x[to] && y[from] !== x[from])).filter((y, i2, a) => a.findIndex(z => z[to] === y[to]) === i2).slice(0, 3); if (bad.length < 2) return; const o = rnd([x, ...bad]); Q.push({ kind, x, from, to, ask, o, k: o.indexOf(x) }); };
    const NM = { bn: X('বাংলা', 'Bangla'), en: X('ইংরেজি', 'English'), ar: X('আরবি', 'Arabic') };
    const w4 = [...rnd(W), ...rnd(W), ...rnd(W)];
    w4.slice(0, 3).forEach(x => mk('en', W, x, 'bn', 'en', X('শব্দটির ইংরেজি কোনটি?', 'Which is the English word?')));
    w4.slice(3, 5).forEach(x => mk('en', W, x, 'en', 'bn', X('ইংরেজি শব্দটির বাংলা কোনটি?', 'Which is the Bangla for this English word?')));
    w4.slice(5, 8).forEach(x => mk('ar', W, x, 'bn', 'ar', X('শব্দটির আরবি কোনটি?', 'Which is the Arabic word?')));
    rnd(W).slice(0, 2).forEach(x => mk('ar', W, x, 'ar', 'bn', X('আরবি শব্দটির বাংলা কোনটি?', 'Which is the Bangla for this Arabic word?')));
    const sen = [], sb = new Set(); lSections(key, n).slice(1).forEach(s => s.t.forEach(t => { const ok = t.bn && t.en && t.ar && !/\n/.test(t.bn) && lWordsN(t.en) >= 3 && lWordsN(t.en) <= 16 && lWordsN(t.ar) >= 3 && lWordsN(t.ar) >= lWordsN(t.en) * .5 && /[A-Za-z]{2}/.test(t.en) && !sb.has(t.bn); if (ok) { sb.add(t.bn); sen.push({ bn: lClean(t.bn), en: lClean(t.en), ar: lClean(t.ar) }); } }));
    const s4 = rnd(sen); s4.slice(0, 2).forEach(x => mk('s', sen, x, 'bn', 'en', X('লেখাটির ইংরেজি কোনটি?', 'Which is the English for this text?'))); s4.slice(2, 4).forEach(x => mk('s', sen, x, 'ar', 'bn', X('আরবি লেখাটির বাংলা কোনটি?', 'Which is the Bangla for this Arabic text?')));
    const show = (t, l) => `<span lang="${l}"${l === 'ar' ? ' dir="rtl" class="lq-ar"' : ''}>${esc(l === 'en' ? t : digits(t, l))}</span>`;
    const withP = (x, l, cls) => { const p = l === 'bn' ? '' : x[l + 'Pr'] || lPron(x[l], l); return `${show(x[l], l)}${p ? `<small class="lx-p ${cls || ''}" lang="bn">${esc(p)}</small>` : ''}`; };
    app.innerHTML = `${head}<p class="muted">${X(`${bn(Q.length)}টি প্রশ্ন। একটি উত্তরে চাপ দিলেই ঠিক না ভুল দেখাবে।`, `${Q.length} questions. Tap an answer to see at once if it is right.`)}</p>
      ${Q.map((q, i) => `<div class="card lq" id="lq${i}"><p class="muted">${X(bn(i + 1), i + 1)}. ${q.ask}</p><div class="lq-q">${withP(q.x, q.from)}</div><div class="lq-o">${q.o.map((o, j) => `<button type="button" class="opt" data-q="${i}" data-o="${j}">${withP(o, q.to)}</button>`).join('')}</div></div>`).join('')}<div id="lq-res" aria-live="polite"></div></div>`;
    const ans = Q.map(() => null);
    app.querySelectorAll('.lq .opt').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.q, j = +b.dataset.o, q = Q[i]; if (ans[i] !== null) return; ans[i] = j;
      b.parentNode.querySelectorAll('.opt').forEach((o, z) => { o.disabled = true; if (z === q.k) o.classList.add('right'); else if (z === j) o.classList.add('wrong'); });
      if (window.AalSound) AalSound.chime(j === q.k ? 'right' : 'wrong');
      if (ans.includes(null)) return;
      const T0 = { en: [0, 0], ar: [0, 0], s: [0, 0] }; Q.forEach((z, a) => { T0[z.kind][1]++; if (ans[a] === z.k) T0[z.kind][0]++; });
      const ok = T0.en[0] + T0.ar[0] + T0.s[0], p = pct(ok, Q.length), st = p >= 80 ? 3 : p >= 50 ? 2 : 1;
      lMark(key, n, 'lq', st); const R = LS.get('aal.lquiz', {}); R[`${key}-${n}`] = { ...T0, at: new Date().toISOString() }; LS.set('aal.lquiz', R);
      const lab = { en: X('ইংরেজি শব্দ', 'English words'), ar: X('আরবি শব্দ', 'Arabic words'), s: X('বাক্য ও লেখা', 'Sentences and texts') }, weak = Object.keys(T0).filter(t => T0[t][1] && T0[t][0] / T0[t][1] < .7);
      $('lq-res').innerHTML = `<div class="card lprog"><b style="font-size:1.25rem">${'★'.repeat(st)}${'☆'.repeat(3 - st)} ${X(`${bn(ok)}/${bn(Q.length)} সঠিক (${bn(p)}%)`, `${ok}/${Q.length} right (${p}%)`)}</b>${Object.keys(T0).filter(t => T0[t][1]).map(t => `<div class="lpr"><span>${lab[t]}</span><span class="meter"><i style="width:${pct(...T0[t])}%"></i></span><b>${X(`${bn(T0[t][0])}/${bn(T0[t][1])}`, `${T0[t][0]}/${T0[t][1]}`)}</b></div>`).join('')}
        <p>${weak.length ? X(`আরও অনুশীলন দরকার: ${weak.map(t => lab[t]).join(', ')}।`, `Needs more practice: ${weak.map(t => lab[t]).join(', ')}.`) : X('চমৎকার! এই অধ্যায়ের ভাষা ভালো শিখেছ।', 'Excellent! You have learned the language of this chapter well.')}</p>
        <div class="row3" style="display:flex;gap:.6rem;flex-wrap:wrap"><button type="button" class="pill" id="lq-again">↺ ${X('নতুন প্রশ্নে আবার', 'Again with new questions')}</button><a class="pill" href="#${base}/${n}${weak.length && !weak.includes('s') ? '/words' : ''}">${X('আবার পড়ি', 'Study again')}</a><a class="pill navy" href="#${base}">${X('সব অধ্যায় ও অগ্রগতি', 'All chapters and progress')} →</a></div></div>`;
      $('lq-again').onclick = () => { render(true); window.scrollTo(0, 0); }; $('lq-res').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
    NEXT = chs[n] ? { href: `${base}/${n + 1}`, label: X('পরের অধ্যায়', 'Next chapter') } : { href: base, label: X('অগ্রগতি দেখো', 'See progress') };
  }


  // signed-in start page: carry on, homework, then the shelf
  function pageHome() {
    const u = me(); if (!u) return pageWelcome();
    WHERE = EB('আমার পাতা', 'My page');
    const last = LS.get('aal.last', null);
    let lastC = null; if (last) { const C = CLASSES.find(c => c.id === last.cls), s = C && C.subjects.find(x => x.id === last.sid); if (s) lastC = { C, s }; }
    app.innerHTML = `<div class="wrap">
      <h1 class="pt" style="margin-top:1.4rem">${LM(T(`স্বাগতম, ${u.name}!`, `Welcome, ${u.name}!`, `مرحبًا، \u2068${u.name}\u2069!`))}</h1>
      ${lastC ? `<a class="card now-ch" href="#${last.href}" style="margin-top:.8rem"><span class="now-n"><small>${MEDIUM === 'en' ? 'Carry on' : 'যেখানে ছিলে'}</small>${lastC.s.ic}</span><span class="now-t">${LM(lastC.s.name, true)}<span class="muted now-p">${esc(EB(last.label || '', (String(last.href).match(/^\/c\/\d+\/[a-z0-9]+\/(\d+)/) || [])[1] ? 'Chapter ' + String(last.href).split('/')[4] : ''))}</span></span><span class="go" aria-hidden="true">▶</span></a>` : ''}
      ${homeWorkBox()}
      ${u.role === 'teacher' ? `<div class="teacher-box"><b class="h">${MEDIUM === 'en' ? 'For teachers:' : 'শিক্ষকের জন্য:'}</b> ${MEDIUM === 'en' ? 'Every chapter has a "For the teacher" section with teaching tips.' : 'প্রতিটি অধ্যায়ে "শিক্ষকের জন্য" অংশে পাঠদানের পরামর্শ আছে।'}</div>` : ''}
      ${lastC ? '' : `<a class="card home-work" href="#/shelf" style="margin-top:.8rem"><span class="ic">📚</span><span><b>${MEDIUM === 'en' ? 'Start with a textbook' : 'একটি পাঠ্যবই দিয়ে শুরু করো'}</b><br><span class="muted">${MEDIUM === 'en' ? 'All books of ' + clsOf(LS.get('aal.cls', u.cls || 6)).name.en : clsOf(LS.get('aal.cls', u.cls || 6)).name.bn + 'র সব বই'}</span></span><span class="go">→</span></a>`}
      <p class="acct-line"><a href="#/account">⚙️ ${MEDIUM === 'en' ? 'My account: details, results, sign out' : 'আমার অ্যাকাউন্ট: তথ্য, ফলাফল, লগ আউট'}</a></p>
    </div>${siteFoot()}`;
    fillHomeWorkBox();
    if (lastC) NEXT = { href: last.href, label: 'চালিয়ে যাও' };
  }


  // ---------- location (registration) ----------
  const BD = {
    'বরিশাল': ['বরগুনা', 'বরিশাল', 'ভোলা', 'ঝালকাঠি', 'পটুয়াখালী', 'পিরোজপুর'],
    'চট্টগ্রাম': ['বান্দরবান', 'ব্রাহ্মণবাড়িয়া', 'চাঁদপুর', 'চট্টগ্রাম', 'কক্সবাজার', 'কুমিল্লা', 'ফেনী', 'খাগড়াছড়ি', 'লক্ষ্মীপুর', 'নোয়াখালী', 'রাঙ্গামাটি'],
    'ঢাকা': ['ঢাকা', 'ফরিদপুর', 'গাজীপুর', 'গোপালগঞ্জ', 'কিশোরগঞ্জ', 'মাদারীপুর', 'মানিকগঞ্জ', 'মুন্সীগঞ্জ', 'নারায়ণগঞ্জ', 'নরসিংদী', 'রাজবাড়ী', 'শরীয়তপুর', 'টাঙ্গাইল'],
    'খুলনা': ['বাগেরহাট', 'চুয়াডাঙ্গা', 'যশোর', 'ঝিনাইদহ', 'খুলনা', 'কুষ্টিয়া', 'মাগুরা', 'মেহেরপুর', 'নড়াইল', 'সাতক্ষীরা'],
    'ময়মনসিংহ': ['জামালপুর', 'ময়মনসিংহ', 'নেত্রকোনা', 'শেরপুর'],
    'রাজশাহী': ['বগুড়া', 'চাঁপাইনবাবগঞ্জ', 'জয়পুরহাট', 'নওগাঁ', 'নাটোর', 'পাবনা', 'রাজশাহী', 'সিরাজগঞ্জ'],
    'রংপুর': ['দিনাজপুর', 'গাইবান্ধা', 'কুড়িগ্রাম', 'লালমনিরহাট', 'নীলফামারী', 'পঞ্চগড়', 'রংপুর', 'ঠাকুরগাঁও'],
    'সিলেট': ['হবিগঞ্জ', 'মৌলভীবাজার', 'সুনামগঞ্জ', 'সিলেট'],
  };
  const COUNTRIES = ['বাংলাদেশ', 'সৌদি আরব', 'সংযুক্ত আরব আমিরাত', 'কাতার', 'কুয়েত', 'ওমান', 'বাহরাইন', 'মালয়েশিয়া', 'সিঙ্গাপুর', 'ভারত', 'যুক্তরাজ্য', 'যুক্তরাষ্ট্র', 'কানাডা', 'ইতালি', 'অস্ট্রেলিয়া', 'জাপান'];
  // places are saved with their Bangla names in both versions; the English version only shows them in English
  const PLACE_EN = {"বাংলাদেশ": "Bangladesh", "সৌদি আরব": "Saudi Arabia", "সংযুক্ত আরব আমিরাত": "United Arab Emirates", "কাতার": "Qatar", "কুয়েত": "Kuwait", "ওমান": "Oman", "বাহরাইন": "Bahrain", "মালয়েশিয়া": "Malaysia", "সিঙ্গাপুর": "Singapore", "ভারত": "India", "যুক্তরাজ্য": "United Kingdom", "যুক্তরাষ্ট্র": "United States", "কানাডা": "Canada", "ইতালি": "Italy", "অস্ট্রেলিয়া": "Australia", "জাপান": "Japan", "বরিশাল": "Barishal", "বরগুনা": "Barguna", "ভোলা": "Bhola", "ঝালকাঠি": "Jhalokati", "পটুয়াখালী": "Patuakhali", "পিরোজপুর": "Pirojpur", "চট্টগ্রাম": "Chattogram", "বান্দরবান": "Bandarban", "ব্রাহ্মণবাড়িয়া": "Brahmanbaria", "চাঁদপুর": "Chandpur", "কক্সবাজার": "Cox's Bazar", "কুমিল্লা": "Cumilla", "ফেনী": "Feni", "খাগড়াছড়ি": "Khagrachhari", "লক্ষ্মীপুর": "Lakshmipur", "নোয়াখালী": "Noakhali", "রাঙ্গামাটি": "Rangamati", "ঢাকা": "Dhaka", "ফরিদপুর": "Faridpur", "গাজীপুর": "Gazipur", "গোপালগঞ্জ": "Gopalganj", "কিশোরগঞ্জ": "Kishoreganj", "মাদারীপুর": "Madaripur", "মানিকগঞ্জ": "Manikganj", "মুন্সীগঞ্জ": "Munshiganj", "নারায়ণগঞ্জ": "Narayanganj", "নরসিংদী": "Narsingdi", "রাজবাড়ী": "Rajbari", "শরীয়তপুর": "Shariatpur", "টাঙ্গাইল": "Tangail", "খুলনা": "Khulna", "বাগেরহাট": "Bagerhat", "চুয়াডাঙ্গা": "Chuadanga", "যশোর": "Jashore", "ঝিনাইদহ": "Jhenaidah", "কুষ্টিয়া": "Kushtia", "মাগুরা": "Magura", "মেহেরপুর": "Meherpur", "নড়াইল": "Narail", "সাতক্ষীরা": "Satkhira", "ময়মনসিংহ": "Mymensingh", "জামালপুর": "Jamalpur", "নেত্রকোনা": "Netrokona", "শেরপুর": "Sherpur", "রাজশাহী": "Rajshahi", "বগুড়া": "Bogura", "চাঁপাইনবাবগঞ্জ": "Chapainawabganj", "জয়পুরহাট": "Joypurhat", "নওগাঁ": "Naogaon", "নাটোর": "Natore", "পাবনা": "Pabna", "সিরাজগঞ্জ": "Sirajganj", "রংপুর": "Rangpur", "দিনাজপুর": "Dinajpur", "গাইবান্ধা": "Gaibandha", "কুড়িগ্রাম": "Kurigram", "লালমনিরহাট": "Lalmonirhat", "নীলফামারী": "Nilphamari", "পঞ্চগড়": "Panchagarh", "ঠাকুরগাঁও": "Thakurgaon", "সিলেট": "Sylhet", "হবিগঞ্জ": "Habiganj", "মৌলভীবাজার": "Moulvibazar", "সুনামগঞ্জ": "Sunamganj"};
  const placeName = v => EB(v, PLACE_EN[String(v || '').normalize('NFC')] || v);
  const opt = (v, sel) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(placeName(v))}</option>`;
  function locFields(acc = {}) {
    const l = acc.loc || {};
    const country = l.country || 'বাংলাদেশ', known = COUNTRIES.includes(country);
    const div = l.region && BD[l.region] ? l.region : '';
    return `<fieldset class="locset"><legend>${L(T('বিদ্যালয় ও ঠিকানা', 'School and address', 'المدرسة والعنوان'), true)}</legend>
      <div><label for="su-school">${EB('বিদ্যালয়ের নাম', 'Name of the school')}</label><input class="in" id="su-school" maxlength="100" value="${esc(acc.school || '')}" placeholder="${EB('যেমন: আদর্শ উচ্চ বিদ্যালয়', 'e.g. Adarsha High School')}"></div>
      <div><label for="su-country"${EB('>দেশ</label>', '>Country</label>')}<select class="in" id="su-country">${COUNTRIES.map(c => opt(c, known ? country : '')).join('')}<option value="__other"${known ? '' : ' selected'}>${EB('অন্য দেশ…', 'Another country…')}</option></select>
        <input class="in" id="su-country2" maxlength="60" placeholder="${EB('দেশের নাম লেখো', 'Type the name of the country')}" value="${known ? '' : esc(country)}" style="margin-top:.4rem" ${known ? 'hidden' : ''}></div>
      <div class="bd-only"><label for="su-div"${EB('>বিভাগ</label>', '>Division</label>')}<select class="in" id="su-div"><option value="${EB('">বিভাগ বেছে নাও', '">Choose a division')}</option>${Object.keys(BD).map(d => opt(d, div)).join('')}</select></div>
      <div class="bd-only"><label for="su-dist"${EB('>জেলা</label>', '>District</label>')}<select class="in" id="su-dist"><option value="">${EB('আগে বিভাগ বেছে নাও', 'Choose a division first')}</option>${div ? BD[div].map(d => opt(d, l.district)).join('') : ''}</select></div>
      <div class="bd-only"><label for="su-upz">${EB('উপজেলা / থানা', 'Upazila / Thana')}</label><input class="in" id="su-upz" maxlength="60" value="${esc(l.upazila || '')}" placeholder="${EB('যেমন: সাভার', 'e.g. Savar')}"></div>
      <div class="intl-only"><label for="su-region">${EB('অঞ্চল / প্রদেশ / কাউন্টি', 'Region / Province / County')}</label><input class="in" id="su-region" maxlength="60" value="${esc(div ? '' : l.region || '')}" placeholder="${EB('যেমন: Riyadh Province, Middlesex County', 'e.g. Riyadh Province, Middlesex County')}"></div>
      <div class="intl-only"><label for="su-city">${EB('শহর / জেলা', 'City / District')}</label><input class="in" id="su-city" maxlength="60" value="${esc(div ? '' : l.district || '')}" placeholder="${EB('যেমন: Riyadh, Boston', 'e.g. Riyadh, Boston')}"></div>
      <div class="intl-only"><label for="su-area">${EB('এলাকা / উপজেলা (থাকলে)', 'Area (if any)')}</label><input class="in" id="su-area" maxlength="60" value="${esc(div ? '' : l.upazila || '')}"></div>
    </fieldset>`;
  }
  function wireLoc() {
    const c = $('su-country'), c2 = $('su-country2'), dv = $('su-div'), ds = $('su-dist');
    const isBD = () => c.value === 'বাংলাদেশ';
    const sync = () => { c2.hidden = c.value !== '__other'; app.querySelectorAll('.bd-only').forEach(e => { e.hidden = !isBD(); }); app.querySelectorAll('.intl-only').forEach(e => { e.hidden = isBD(); }); };
    c.addEventListener('change', sync);
    dv.addEventListener('change', () => { ds.innerHTML = dv.value ? `<option value="">${EB('জেলা বেছে নাও', 'Choose a district')}</option>` + BD[dv.value].map(d => opt(d)).join('') : `<option value="">${EB('আগে বিভাগ বেছে নাও', 'Choose a division first')}</option>`; });
    sync();
  }
  function readLoc(err) {
    const school = $('su-school').value.trim();
    const country = $('su-country').value === '__other' ? $('su-country2').value.trim() : $('su-country').value;
    if (!school) return err(EB('বিদ্যালয়ের নাম লেখো।', 'Type the name of the school.'));
    if (!country) return err(EB('দেশের নাম লেখো।', 'Type the name of the country.'));
    let loc;
    if (country === 'বাংলাদেশ') {
      loc = { country, region: $('su-div').value, district: $('su-dist').value, upazila: $('su-upz').value.trim() };
      if (!loc.region) return err(EB('বিভাগ বেছে নাও।', 'Choose a division.'));
      if (!loc.district) return err(EB('জেলা বেছে নাও।', 'Choose a district.'));
      if (!loc.upazila) return err(EB('উপজেলা বা থানার নাম লেখো।', 'Type the name of the upazila or thana.'));
    } else {
      loc = { country, region: $('su-region').value.trim(), district: $('su-city').value.trim(), upazila: $('su-area').value.trim() };
      if (!loc.region) return err(EB('অঞ্চল, প্রদেশ বা কাউন্টির নাম লেখো।', 'Type the name of the region, province or county.'));
      if (!loc.district) return err(EB('শহর বা জেলার নাম লেখো।', 'Type the name of the city or district.'));
    }
    return { school, loc };
  }
  const locText = a => a.loc ? [a.school, a.loc.upazila, placeName(a.loc.district), placeName(a.loc.region), placeName(a.loc.country)].filter(Boolean).map(esc).join(', ') : esc(a.school || '');

  const credFields = () => `
          <div><label for="su-user">${EB('ইউজারনেম (ইংরেজি ছোট হাতের অক্ষর ও সংখ্যা)', 'Username (lower-case English letters and numbers)')}</label><input class="in" id="su-user" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${EB('যেমন: rafi2014', 'e.g. rafi2014')}" lang="en"></div>
          <div><label for="su-pass">${EB('পাসওয়ার্ড (অন্তত ৬ অক্ষর)', 'Password (at least 6 characters)')}</label><input class="in" id="su-pass" type="password" maxlength="100" autocomplete="new-password"></div>
          <div><label for="su-pass2">${EB('পাসওয়ার্ডটি আবার লেখো', 'Type the password again')}</label><input class="in" id="su-pass2" type="password" maxlength="100" autocomplete="new-password"></div>`;

  function pageSignup(role, fromId) {
    WHERE = { teacher: EB('শিক্ষকের অ্যাকাউন্ট', 'Teacher account'), parent: EB('অভিভাবকের অ্যাকাউন্ট', 'Parent account') }[role] || EB('শিক্ষার্থীর অ্যাকাউন্ট', 'Student account');
    const isT = role === 'teacher', isP = role === 'parent', pickCls = LS.get('aal.cls', 6);
    const old = fromId ? legacy().find(a => a.id === fromId && sessionStorage.getItem('aal.unlocked') === a.id) : null;
    app.innerHTML = `<div class="wrap">
      ${crumbs([[EB('শুরু', 'Start'), '/'], [WHERE]])}
      <h1 class="pt">${isT ? L(T('শিক্ষকের অ্যাকাউন্ট খুলুন', 'Create a teacher account', 'أنشئ حساب معلّم')) : isP ? L(T('অভিভাবকের অ্যাকাউন্ট খুলুন', 'Create a parent account', 'أنشئ حساب وليّ أمر')) : L(T('তোমার অ্যাকাউন্ট খোলো', 'Create your account', 'أنشئ حسابك'))}</h1>
      ${old ? `<p class="note" style="margin-top:.6rem">${EB(`এই ডিভাইসের পুরনো অ্যাকাউন্ট "<b>${esc(old.name)}</b>" অনলাইনে নেওয়া হচ্ছে। তারাগুলোও সাথে যাবে। শুধু একটি ইউজারনেম ও পাসওয়ার্ড বেছে নাও।`, `Your old account on this device, "<b>${esc(old.name)}</b>", is being moved online. Your stars come along too. Just choose a username and a password.`)}</p>` : ''}
      <div class="grid2" style="align-items:start;margin-top:1rem">
        <form class="card form" id="su" novalidate>
          <div><label for="su-name">${isT || isP ? EB('আপনার নাম', 'Your name') : EB('তোমার নাম', 'Your name')}</label><input class="in" id="su-name" required maxlength="40" autocomplete="name" value="${esc(old ? old.name : '')}"></div>
          ${isT ? `<div><label for="su-sub">${EB('কোন বিষয় পড়ান', 'Subject you teach')}</label><input class="in" id="su-sub" maxlength="60" placeholder="${EB('যেমন: গণিত', 'e.g. Mathematics')}" value="${esc(old && old.subject || '')}"></div>`
                 : `<div><label for="su-cls">${isP ? EB('সন্তানের শ্রেণি', 'Your child\'s class') : EB('তোমার শ্রেণি', 'Your class')}</label><select class="in" id="su-cls">${CLASSES.map(c => `<option value="${c.id}"${(old ? old.cls : pickCls) === c.id ? ' selected' : ''}>${EB(c.name.bn, c.name.en)}</option>`).join('')}</select></div>`}
          ${locFields(old || {})}
          ${credFields()}
          <label class="consent"><input type="checkbox" id="su-ok"> <span>${isT || isP ? EB('আমি <a href="#/privacy">গোপনীয়তা নীতি</a> পড়েছি এবং আমার তথ্য সংরক্ষণে সম্মতি দিচ্ছি।', 'I have read the <a href="#/privacy">privacy policy</a> and I agree to my information being stored.') : EB('আমি ও আমার মা-বাবা/অভিভাবক <a href="#/privacy">গোপনীয়তা নীতি</a> জানি এবং আমার তথ্য সংরক্ষণে সম্মতি দিচ্ছি।', 'My parent/guardian and I know the <a href="#/privacy">privacy policy</a>, and we agree to my information being stored.')}</span></label>
          <p class="err" id="su-err" role="alert"></p>
          <button class="btn btn-solid btn-lg" type="submit" id="su-go">${EB('অ্যাকাউন্ট খুলে শুরু করো →', 'Create the account and start →')}</button>
        </form>
        <div>
          <p class="note">🌐 ${L(T('অ্যাকাউন্টটি অনলাইনে সংরক্ষিত থাকে। যেকোনো ফোন বা কম্পিউটার থেকে ইউজারনেম আর পাসওয়ার্ড দিয়ে ঢুকলে তোমার সব তারা ও অগ্রগতি পাবে। পাসওয়ার্ড কাউকে বলবে না।', 'Your account is saved online. Sign in with your username and password on any phone or computer to get all your stars and progress. Never tell anyone your password.', 'يُحفَظ حسابك على الإنترنت. سجّل الدخول باسم المستخدم وكلمة المرور من أي هاتف أو حاسوب لتجد كل نجومك وتقدّمك. لا تُخبر أحدًا بكلمة المرور.'))}</p>
          <p style="margin-top:1rem">${EB('আগেই অ্যাকাউন্ট আছে?', 'Already have an account?')} <a href="#/">${EB('ঢোকো', 'Sign in')}</a></p>
        </div>
      </div>
    </div>`;
    $('su').addEventListener('submit', async e => {
      e.preventDefault();
      const err = $('su-err'); err.textContent = '';
      const name = $('su-name').value.trim();
      const username = $('su-user').value.trim().toLowerCase(), pass = $('su-pass').value, pass2 = $('su-pass2').value;
      if (!name) { err.textContent = errText('name'); return; }
      const where = readLoc(m => { err.textContent = m; return null; }); if (!where) return;
      if (!/^[a-z0-9_.]{3,20}$/.test(username)) { err.textContent = errText('username'); return; }
      if (pass.length < 6) { err.textContent = errText('password'); return; }
      if (pass !== pass2) { err.textContent = EB('দুটি পাসওয়ার্ড মেলেনি।', 'The two passwords do not match.'); return; }
      if (!$('su-ok').checked) { err.textContent = errText('consent'); return; }
      const body = { username, password: pass, consent: true, role, name, school: where.school, loc: where.loc };
      if (isT) body.subject = $('su-sub').value.trim(); else body.cls = +$('su-cls').value;
      if (old) body.progress = LS.get('aal.prog.' + old.id, {});
      $('su-go').disabled = true; $('su-go').textContent = EB('অপেক্ষা করো…', 'Please wait…');
      const r = await api('signup', 'POST', body);
      $('su-go').disabled = false; $('su-go').textContent = EB('অ্যাকাউন্ট খুলে শুরু করো →', 'Create the account and start →');
      if (!r.ok) { err.textContent = errText(r.error); return; }
      signedIn(r);
      if (old) { LS.set('aal.accounts', legacy().filter(a => a.id !== old.id)); LS.del('aal.prog.' + old.id); sessionStorage.removeItem('aal.unlocked'); }
      go('/home');
    });
    wireLoc();
  }

  function pageSignin(uid) {
    WHERE = EB('অ্যাকাউন্টে ঢোকো', 'Sign in');
    const olds = legacy(); const sel = olds.find(a => a.id === uid);
    if (sel) {
      app.innerHTML = `<div class="wrap">${crumbs([[EB('শুরু', 'Start'), '/'], [EB('অ্যাকাউন্টে ঢোকো', 'Sign in'), '/signin'], [EB('পুরনো অ্যাকাউন্ট', 'Old account')]])}
        <h1 class="pt">${L(T('পুরনো অ্যাকাউন্ট অনলাইনে নাও', 'Move your old account online', 'انقل حسابك القديم إلى الإنترنت'))}</h1>
        <form class="card form" id="si" style="margin-top:1rem"><p><b>${esc(sel.name)}</b> (${sel.role === 'teacher' ? EB('শিক্ষক', 'Teacher') : EB('শিক্ষার্থী', 'Student')})</p>
          <div><label for="si-pin">${EB('পুরনো ৪ অঙ্কের পিন', 'Old 4-digit PIN')}</label><input class="in" id="si-pin" inputmode="numeric" maxlength="4" autocomplete="off"></div>
          <p class="err" id="si-err" role="alert"></p><button class="btn btn-solid" type="submit">${EB('পরের ধাপ →', 'Next step →')}</button></form></div>`;
      $('si').addEventListener('submit', async e => {
        e.preventDefault();
        const v = $('si-pin').value.trim().replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
        if (await hashPin(v) === sel.pin) { try { sessionStorage.setItem('aal.unlocked', sel.id); } catch (x) {} go(`/signup/${sel.role}/${sel.id}`); }
        else $('si-err').textContent = EB('পিন মেলেনি, আবার চেষ্টা করো।', 'The PIN does not match. Try again.');
      });
      return;
    }
    app.innerHTML = `<div class="wrap">
      ${crumbs([[EB('শুরু', 'Start'), '/'], [WHERE]])}
      <h1 class="pt">${L(T('অ্যাকাউন্টে ঢোকো', 'Sign in', 'تسجيل الدخول'))}</h1>
      <div class="grid2" style="align-items:start;margin-top:1rem">
        <form class="card form" id="si" novalidate>
          <div><label for="si-user">${EB('ইউজারনেম', 'Username')}</label><input class="in" id="si-user" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" lang="en"></div>
          <div><label for="si-pass">${EB('পাসওয়ার্ড', 'Password')}</label><input class="in" id="si-pass" type="password" maxlength="100" autocomplete="current-password"></div>
          <p class="err" id="si-err" role="alert"></p>
          <button class="btn btn-solid btn-lg" type="submit" id="si-go">${EB('ঢোকো', 'Sign in')} →</button>
          <p>${EB('নতুন?', 'New here?')} <a href="#/${LS.get('aal.role', '') ? 'signup/' + LS.get('aal.role') : ''}">${EB('অ্যাকাউন্ট খোলো', 'Create an account')}</a></p>
        </form>
        ${olds.length ? `<div class="card"><p><b>${EB('এই ডিভাইসের পুরনো অ্যাকাউন্ট', 'Old accounts on this device')}</b></p><p class="muted" style="font-size:.95rem">${EB('আগে পিন দিয়ে খোলা অ্যাকাউন্ট একবার অনলাইনে নিয়ে নাও, তারাগুলো হারাবে না।', 'Move an account opened earlier with a PIN online once, and its stars will not be lost.')}</p>
          <div class="acct-list" style="margin-top:.6rem">${olds.map(a => `<a class="acct" href="#/signin/${a.id}"><span class="avatar" style="background:${a.role === 'teacher' ? 'var(--blue)' : 'var(--green)'}">${esc(a.name.slice(0, 1))}</span><span><b>${esc(a.name)}</b><br><span class="muted">${a.role === 'teacher' ? EB('শিক্ষক', 'Teacher') : EB('শিক্ষার্থী', 'Student')}${a.school ? ' · ' + esc(a.school) : ''}</span></span></a>`).join('')}</div></div>` : ''}
      </div>
    </div>`;
    $('si').addEventListener('submit', async e => {
      e.preventDefault();
      const err = $('si-err'); err.textContent = '';
      const username = $('si-user').value.trim().toLowerCase(), password = $('si-pass').value;
      if (!username || !password) { err.textContent = EB('ইউজারনেম ও পাসওয়ার্ড লেখো।', 'Type your username and password.'); return; }
      $('si-go').disabled = true;
      const r = await api('login', 'POST', { username, password });
      $('si-go').disabled = false;
      if (!r.ok) { err.textContent = errText(r.error); return; }
      signedIn(r); go('/home');
    });
  }

  function pageAccount() {
    const u = me(); WHERE = EB('আমার অ্যাকাউন্ট', 'My account');
    const p = prog(); const total = Object.values(p).reduce((a, b) => a + b, 0);
    app.innerHTML = `<div class="wrap">${crumbs([[EB('আমার পাতা', 'My page'), '/home'], [WHERE]])}
      <h1 class="pt">${esc(u.name)}</h1>
      <div class="card" style="max-width:600px"><p>${(ROLE_N[u.role] || ROLE_N.student)[EB(0, 1)]}${u.cls ? ' · ' + L1(CLASSES.find(c => c.id === u.cls).name) : ''} · ${EB('ইউজারনেম', 'Username')}: <b lang="en">${esc(u.username || '')}</b></p>
      <p class="muted" style="margin-top:.3rem">🏫 ${locText(u) || EB('বিদ্যালয় ও ঠিকানা দেওয়া হয়নি', 'No school or address given')}</p>
      <p style="margin-top:.4rem">${EB('মোট তারা', 'Total stars')}: <span class="stars">★ ${EB(bn(total), total)}</span> <span class="muted" style="font-size:.9rem">· ${EB('অনলাইনে সংরক্ষিত', 'saved online')}</span></p>
      <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem"><a class="btn btn-quiet" href="#${B}/results">${EB('📊 আমার মূল্যায়ন', '📊 My results')}</a><a class="btn btn-quiet" href="#/groups">${u.role === 'teacher' ? EB('👩‍🏫 শিক্ষার্থী গ্রুপ', '👩‍🏫 Student groups') : u.role === 'parent' ? EB('👪 সন্তানের অগ্রগতি', '👪 My child\'s progress') : EB('📝 শিক্ষকের দেওয়া কাজ', '📝 Work from my teacher')}</a><a class="btn btn-quiet" href="#/account/edit">${EB('তথ্য সম্পাদনা', 'Edit details')}</a><button class="btn btn-quiet" id="lo">${EB('লগ আউট', 'Sign out')}</button></div>
      <details style="margin-top:1.2rem"><summary class="muted">${EB('অ্যাকাউন্ট মুছে ফেলো', 'Delete the account')}</summary>
        <p class="muted" style="margin-top:.5rem">${EB('অ্যাকাউন্ট মুছলে তোমার নাম, ঠিকানা, সব তারা ও কুইজের ফলাফল সার্ভার থেকে চিরতরে মুছে যাবে। এটি আর ফেরানো যাবে না।', 'Deleting the account permanently removes your name, address, all stars and quiz results from the server. This cannot be undone.')}</p>
        <p style="margin-top:.5rem"><label><input type="checkbox" id="del-ok"> ${EB('আমি বুঝেছি, মুছে ফেলতে চাই', 'I understand and want to delete it')}</label></p>
        <p style="margin-top:.5rem"><button class="btn btn-quiet" id="del" style="border-color:var(--red);color:#B3122A">${EB('চিরতরে মুছে ফেলো', 'Delete permanently')}</button></p><p class="err" id="del-err"></p></details>
      </div></div>`;
    $('lo').addEventListener('click', async () => { await api('logout', 'POST'); LS.del('aal.token'); LS.del('aal.user'); go('/', true); });
    $('del').addEventListener('click', async () => {
      if (!$('del-ok').checked) { $('del-err').textContent = EB('আগে টিক দাও।', 'Tick the box first.'); return; }
      const r = await api('me', 'DELETE');
      if (!r.ok) { $('del-err').textContent = errText(r.error); return; }
      LS.del(progKey()); LS.del(quizKey()); LS.del('aal.qpending'); LS.del('aal.token'); LS.del('aal.user'); go('/', true);
    });
  }

  function pageAccountEdit() {
    const u = me(); WHERE = EB('তথ্য সম্পাদনা', 'Edit details');
    app.innerHTML = `<div class="wrap">${crumbs([[EB('আমার পাতা', 'My page'), '/home'], [EB('আমার অ্যাকাউন্ট', 'My account'), '/account'], [WHERE]])}
      <h1 class="pt">${L(T('তথ্য সম্পাদনা', 'Edit details', 'تعديل البيانات'))}</h1>
      <form class="card form" id="su" novalidate style="margin-top:1rem">
        <div><label for="su-name">${EB('নাম', 'Name')}</label><input class="in" id="su-name" maxlength="40" value="${esc(u.name)}"></div>
        ${u.role === 'teacher' ? `<div><label for="su-sub">${EB('কোন বিষয় পড়ান', 'Subject you teach')}</label><input class="in" id="su-sub" maxlength="60" value="${esc(u.subject || '')}"></div>`
          : `<div><label for="su-cls">${u.role === 'parent' ? EB('সন্তানের শ্রেণি', 'Your child\'s class') : EB('শ্রেণি', 'Class')}</label><select class="in" id="su-cls">${CLASSES.map(c => `<option value="${c.id}"${c.id === u.cls ? ' selected' : ''}>${EB(c.name.bn, c.name.en)}</option>`).join('')}</select></div>`}
        ${locFields(u)}
        <p class="err" id="su-err" role="alert"></p>
        <button class="btn btn-solid" type="submit">${EB('সংরক্ষণ করো', 'Save')}</button>
      </form></div>`;
    wireLoc();
    $('su').addEventListener('submit', async e => {
      e.preventDefault();
      const err = $('su-err'); const name = $('su-name').value.trim();
      if (!name) { err.textContent = errText('name'); return; }
      const where = readLoc(m => { err.textContent = m; return null; }); if (!where) return;
      const body = { name, school: where.school, loc: where.loc };
      if (u.role === 'teacher') body.subject = $('su-sub').value.trim(); else body.cls = +$('su-cls').value;
      const r = await api('me', 'PUT', body);
      if (!r.ok) { err.textContent = errText(r.error); return; }
      LS.set('aal.user', r.user); if (r.user.cls) LS.set('aal.cls', r.user.cls);
      go('/account', true);
    });
  }

  function pagePrivacy() {
    WHERE = EB('গোপনীয়তা নীতি', 'Privacy policy');
    app.innerHTML = `<div class="wrap">${crumbs([[EB('শুরু', 'Start'), '/'], [WHERE]])}
      <h1 class="pt">${L(T('গোপনীয়তা নীতি', 'Privacy policy', 'سياسة الخصوصية'))}</h1>
      <div class="card" style="max-width:760px;display:grid;gap:.8rem">
        ${EB(`<p><b>কী সংরক্ষণ করি:</b> নাম, ইউজারনেম, শ্রেণি (শিক্ষকের ক্ষেত্রে বিষয়), বিদ্যালয়ের নাম ও ঠিকানা (দেশ, বিভাগ/অঞ্চল, জেলা/শহর, উপজেলা), কোন অঙ্কে কয়টি তারা পেয়েছ, কোন পাঠ দেখেছ, শিক্ষকের দেওয়া কাজে যা জমা দাও, আর কুইজ ও মূল্যায়ন পরীক্ষার ফলাফল (নম্বর, সময়, কোন শিখনফলে কত পেয়েছ)। পাসওয়ার্ড সরাসরি রাখা হয় না, শুধু তার নিরাপদ এনক্রিপ্ট করা রূপ (hash) রাখা হয়।</p>
        <p><b>কেন:</b> যেকোনো ডিভাইস থেকে তোমার অগ্রগতি দেখাতে, আর কোন এলাকায় কতজন শিখছে তা বুঝে প্ল্যাটফর্ম উন্নত করতে।</p>
        <p><b>কে দেখতে পারে:</b> তুমি নিজে, আর প্ল্যাটফর্ম পরিচালনাকারী। তুমি নিজে কোনো শিক্ষকের গ্রুপে কোড দিয়ে যুক্ত হলে সেই শিক্ষক তোমার ওই শ্রেণির পাঠের অগ্রগতি, কুইজের ফল আর তাঁর দেওয়া কাজে তুমি যা জমা দাও (লেখা, ছবি, লিংক) দেখতে পারবেন। গ্রুপ ছাড়লে তিনি আর দেখতে পারবেন না। তোমার তথ্য বিক্রি করা হয় না, বিজ্ঞাপনে ব্যবহার করা হয় না। তথ্য রাখা হয় Neon (সিঙ্গাপুর সার্ভার) ডেটাবেসে, ওয়েবসাইট চলে Vercel-এ।</p>
        <p><b>অভিভাবকের সম্মতি:</b> ১৮ বছরের কম বয়সী শিক্ষার্থীরা মা-বাবা বা অভিভাবককে জানিয়ে তাদের সম্মতি নিয়ে অ্যাকাউন্ট খুলবে।</p>
        <p><b>মুছে ফেলা:</b> "আমার অ্যাকাউন্ট" পাতা থেকে যেকোনো সময় অ্যাকাউন্ট ও সব তথ্য চিরতরে মুছে ফেলা যায়।</p>
        <p class="muted">Aalonova একটি স্বাধীন, অবাণিজ্যিক শিক্ষা-উদ্যোগ।</p>`, `<p><b>What we store:</b> your name, username, class (for teachers, the subject), the name and address of the school (country, division/region, district/city, upazila), how many stars you earned on each problem, which lessons you have seen, what you hand in for work set by a teacher, and the results of quizzes and tests (marks, time, and how you did on each learning outcome). The password itself is never kept, only a secure encrypted form of it (a hash).</p>
        <p><b>Why:</b> to show your progress on any device, and to improve the platform by understanding how many people are learning in which areas.</p>
        <p><b>Who can see it:</b> you, and the people who run the platform. If you join a teacher's group with a code, that teacher can see your lesson progress and quiz results for that class, and whatever you hand in for the work they set (text, pictures, links). If you leave the group, they can no longer see it. Your information is not sold and is not used for advertising. It is kept in a Neon database (Singapore server), and the website runs on Vercel.</p>
        <p><b>Parental consent:</b> students under 18 should tell a parent or guardian and have their consent before opening an account.</p>
        <p><b>Deletion:</b> you can permanently delete your account and all its information at any time from the "My account" page.</p>
        <p class="muted">Aalonova is an independent, non-commercial education initiative.</p>`)}
      </div></div>`;
  }



  const bookButtons = s => { const hasEn = s.ev && s.ev !== s.bv, med = hasEn ? MEDIUM : 'bn';
    return `<div class="books-wrap">
      <h3 class="books-h">📚 এসো পাঠ্যবই পড়ি <span lang="en" class="muted" style="font-size:.85rem">· Let's read the textbook</span></h3>
      ${hasEn ? `<p class="muted" style="margin:.1rem 0 .5rem">ভার্সন নির্বাচন করো <span lang="en">· Choose your version</span></p>
      <div class="books med-pick" role="radiogroup">
        <button type="button" class="btn ${med === 'bn' ? 'btn-solid' : 'btn-quiet'}" role="radio" aria-checked="${med === 'bn'}" data-med="bn">📘 বাংলা ভার্সন${med === 'bn' ? ' ✓' : ''}</button>
        <button type="button" class="btn ${med === 'en' ? 'btn-solid' : 'btn-quiet'}" role="radio" aria-checked="${med === 'en'}" data-med="en" lang="en">📗 English version${med === 'en' ? ' ✓' : ''}</button>
      </div>` : ''}
      <p style="margin-top:.7rem"><a class="btn btn-solid btn-lg" href="${bookUrl(med === 'en' ? s.ev : s.bv)}" target="_blank" rel="noopener">${med === 'en' ? '📖 <span lang="en">Open the textbook (English version)</span>' : '📖 পাঠ্যবই খোলো (বাংলা ভার্সন)'}</a></p>
    </div><p class="muted" style="font-size:.9rem;margin-top:.5rem">${L(T('বইটি জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ডের (NCTB) অফিসিয়াল কপি, NCTB-র ওয়েবসাইট থেকে খুলবে। ২০২৬ শিক্ষাবর্ষ। ভার্সন বদলালে পুরো সাইটের ভাষার ক্রমও বদলাবে।', 'The book is the official copy from the National Curriculum and Textbook Board (NCTB) and opens from NCTB\'s link. 2026 academic year. Changing the version also changes the order of languages across the site.', 'الكتاب هو النسخة الرسمية من المجلس الوطني للمناهج والكتب المدرسية (NCTB) ويُفتح من رابطه. العام الدراسي 2026.'))}</p>`; };
  function pageSubject(cls, sid) {
    const C = CLASSES.find(c => c.id === cls) || CLASSES[0];
    const s = C.subjects.find(x => x.id === sid);
    if (!s) return pageHome();
    WHERE = `${C.name.bn} · ${s.name.bn}`;
    const stt = subjectStatus(C.id, s.id);
    app.innerHTML = `<div class="wrap">${crumbs([['হোম', '/home'], [C.name.bn], [s.name.bn]])}
      <h1 class="pt"><span aria-hidden="true">${s.ic}</span> ${L(s.name)}</h1>
      <div class="card">${bookButtons(s)}</div>
      ${stt === 'lab' ? `<div class="card" style="margin-top:1rem"><p>${L(T('এই শ্রেণির গণিতের অনুশীলন, লেখচিত্র ও ওয়ার্কশিট গণিত ল্যাবে আছে।', 'Practice, graph tools and worksheets for this class\'s maths are in the Maths Lab.', 'التمارين وأدوات الرسم البياني وأوراق العمل لرياضيات هذا الصف موجودة في مختبر الرياضيات.'))}</p><p style="margin-top:.8rem"><a class="btn btn-solid" href="lab.html">গণিত ল্যাবে যাও →</a></p></div>` : ''}
      <div class="card" style="margin-top:1rem"><p>${L(T('Aalonova-তে এই বিষয়ের অ্যানিমেশনসহ পাঠ তৈরি হচ্ছে। ষষ্ঠ শ্রেণির বিষয়গুলো একে একে চালু হচ্ছে।', 'Animated lessons for this subject are being prepared on Aalonova. Class Six subjects are opening one by one.', 'دروس هذه المادة مع الرسوم المتحركة قيد الإعداد على Aalonova. تُفتح مواد الصف السادس واحدة تلو الأخرى.'))}</p>
      <p style="margin-top:1rem"><a class="btn btn-quiet" href="#/home">সব বিষয় দেখো →</a></p></div></div>`;
    NEXT = { href: '/home', label: 'সব বিষয়' };
  }


  // the parts of a chapter, in order, for the chapter page's list, the ribbon and the next/previous links
  function chapterParts(n) {
    const c = ch(n), P = prog(), [s, m] = chStars(n);
    const quizDone = quizzes().some(a => a.qid === `${K}-q${n}`), learnDone = !!(P[`${K}-${n}-learn`] || P[`${K}-${n}-listen`]);
    const exDone = c.examples.every((_, k) => P[`${K}-${n}-e${k + 1}`]);
    const pr = c.problems.every((_, i) => P[`${K}-${n}-p${i + 1}`]);
    const SN = LS.get('aal.seen', {}), seen = id => !!SN[`${K}-${n}-${id}`];
    const out = [{ id: 'intro', href: `${B}/${n}`, t: T('ভূমিকা', 'Introduction', 'مقدّمة'), done: true }];
    const PX = bookPages(n);
    if (PX) PX.forEach((x, i) => { const q = x.bp; out.push({ id: `part/${i + 1}`, href: `${B}/${n}/part/${i + 1}`, k: q.no ? T(`বইয়ের ${q.no}`, `Book ${q.no.replace('পাঠ', 'lesson').replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d))}`, '') : T('বই', 'Book', ''), t: q.t, done: (LS.get('aal.pq', {})[`${K}-${n}-${i + 1}`] || 0) >= x.q.length }); });
    else c.concepts.forEach((cp, i) => out.push({ id: `learn/${i + 1}`, href: `${B}/${n}/learn/${i + 1}`, k: T('শিখি', 'Learn', 'نتعلّم'), t: cp.title, done: learnDone || seen(`learn/${i + 1}`) }));
    out.push({ id: 'ex', href: `${B}/${n}/ex/1`, k: T('উদাহরণ', 'Examples', 'أمثلة'), t: T(`${bn(c.examples.length)}টি উদাহরণ, ধাপে ধাপে`, `${c.examples.length} worked examples`, ''), done: exDone || seen('ex') });
    out.push({ id: 'practice', href: `${B}/${n}/practice`, k: T('অনুশীলন', 'Practice', 'تمارين'), t: T(`${bn(c.problems.length)}টি ${QW().bn} · ★ ${bn(s)}/${bn(m)}`, `${c.problems.length} questions · ★ ${s}/${m}`, ''), done: pr });
    out.push({ id: 'bloom', href: `${B}/${n}/bloom`, k: T('ভাবো', 'Think', 'فكّر'), t: T('চিন্তার ছয় ধাপের প্রশ্ন', 'Questions on six levels of thinking', ''), done: seen('bloom') });
    out.push({ id: 'quiz', href: `${B}/${n}/quiz`, k: T('কুইজ', 'Quiz', 'اختبار'), t: T('ধারাবাহিক মূল্যায়ন: শিখনফল যাচাই', 'Formative check of the learning outcomes', ''), done: quizDone });
    return out;
  }
  // a chapter laid out one textbook part per page (window.PARTX): [{bp, vid, seg, q}], or null
  const bookPages = n => { const X = (window.PARTX || {})[`${K}-${n}`], BP = (window.BOOKPARTS || {})[`${K}-${n}`]; return X && BP ? X.map((x, i) => ({ ...x, bp: BP[i] })) : null; };
  // where a page sits on the lesson path; a whole video lesson in a part-by-part chapter sits with its first part
  const pathId = (n, rest) => { const id = partId(rest), PX = id.startsWith('learn/') && bookPages(n); if (!PX) return id; const j = PX.findIndex(x => x.vid && +x.vid.split('-').pop() === +id.slice(6)); return j >= 0 ? `part/${j + 1}` : id; };
  const partId = rest => { const [a, b] = rest; if (!a) return 'intro'; if (a === 'part') return `part/${+b || 1}`; if (a === 'learn') return `learn/${+b || 1}`; if (a === 'ex') return 'ex'; if (a === 'practice' || a === 'p') return 'practice'; return a; };
  const NUM = x => MEDIUM === 'en' ? String(x) : bn(x);
  const partsList = (n, cur) => `<div class="parts">${chapterParts(n).map((p, i) => `<a href="#${p.href}"${p.id === cur ? ' class="cur" aria-current="page"' : ''}><span class="pno">${MEDIUM === 'en' ? 'Lesson ' + (i + 1) : 'পাঠ ' + bn(i + 1)}</span>${p.k ? `<span class="k">${esc(L1(p.k))}</span>` : ''}<span class="pt2">${esc(L1(p.t))}</span>${p.done ? '<span class="tick" title="✓">✓</span>' : ''}</a>`).join('')}</div>`;
  function partNav(n, cur) {
    // bottom of a lesson page: the map of the chapter on the left, and "go to the next lesson" (with its number) on the right
    const ps = chapterParts(n), i = ps.findIndex(p => p.id === cur), en = MEDIUM === 'en', X = (b, e) => en ? e : b;
    const last = (window.CHAPTERS[K] || []).length, nx = i >= 0 ? ps[i + 1] : null;
    const lbl = p => `${p.k ? L1(p.k) + ': ' : ''}${L1(p.t)}`;
    const go = i < 0 ? '' : nx
      ? `<a class="nextles" href="#${nx.href}"><small>${X(`পাঠ ${bn(i + 1)}/${bn(ps.length)}`, `Lesson ${i + 1} of ${ps.length}`)}</small><span>${X('পরের পাঠে যাও', 'Go to the next lesson')} →</span><em>${X(`পাঠ ${bn(i + 2)}`, `Lesson ${i + 2}`)} · ${esc(lbl(nx))}</em></a>`
      : n < last ? `<a class="nextles" href="#${B}/${n + 1}"><small>${X(`অধ্যায় ${bn(n)}-এর শেষ পাঠ`, `Last lesson of chapter ${n}`)}</small><span>${X('পরের অধ্যায়ে যাও', 'Go to the next chapter')} →</span><em>${X(`অধ্যায় ${bn(n + 1)}`, `Chapter ${n + 1}`)} · ${esc(L1(ch(n + 1).title))}</em></a>`
      : `<a class="nextles" href="#${B}/test"><small>${X('শেষ অধ্যায়ের শেষ পাঠ', 'Last lesson of the last chapter')}</small><span>🏁 ${X('সমাপনী মূল্যায়নে যাও', 'Go to the final assessment')} →</span></a>`;
    return `<div class="partfoot"><details class="allparts"><summary>📑 ${X('এই অধ্যায়ের সব পাঠ', 'All lessons of this chapter')}</summary>${partsList(n, cur)}</details>${go}</div>`;
  }


  const ribbonHTML = (n) => {
    const ps = chapterParts(n), d = ps.filter(p => p.done).length, t = ps.length, Cn = (CLASSES.find(c => c.id === CLS) || CLASSES[0]).name;
    return `<div class="ribbon"><div class="wrap">${crumbs([['Aalonova', '/'], [MEDIUM === 'en' ? Cn.en : Cn.bn, '/shelf'], [L1(SUBJ().name), B], [`${MEDIUM === 'en' ? 'Chapter' : 'অধ্যায়'} ${NUM(n)}`, `${B}/${n}`]])}</div></div>`;
  };
  const guestNote = () => me() ? '' : `<p class="guest-note">💾 ${MEDIUM === 'en' ? 'Your progress is being saved on this device. To keep it on every device and join a teacher\'s group,' : 'তোমার অগ্রগতি এই ডিভাইসে জমা হচ্ছে। সব ডিভাইসে রাখতে আর শিক্ষকের গ্রুপে যোগ দিতে'} <a href="#/signup/student">${MEDIUM === 'en' ? 'create a free account' : 'বিনামূল্যে অ্যাকাউন্ট খোলো'}</a>।</p>`;

  function pageChapters() {
    const S = SUBJ(), Cc = CLASSES.find(c => c.id === CLS) || CLASSES[0], Cn = Cc.name;
    WHERE = `${Cn.bn} · ${S.name.bn}`;
    const list = window.CHAPTERS[K] || [], en = MEDIUM === 'en';
    const quizDone = n => quizzes().some(a => a.qid === `${K}-q${n}`);
    let nowN = 0; for (let n = 1; n <= list.length; n++) if (!quizDone(n)) { nowN = n; break; }
    const doneN = list.filter((c, i) => quizDone(i + 1)).length;
    const nowC = nowN ? list[nowN - 1] : null;
    const hasEn = S.ev && S.ev !== S.bv, med = hasEn ? MEDIUM : 'bn';
    const nQ = list.reduce((a, c) => a + c.problems.length, 0), nCp = list.reduce((a, c) => a + c.concepts.length, 0);
    const idx = Cc.subjects.findIndex(x => x.id === S.id);
    app.innerHTML = `<div class="wrap">${crumbs([['Aalonova', '/'], [en ? Cn.en : Cn.bn, '/shelf'], [L1(S.name)]])}
      ${guestNote()}
      <div class="bookpage">
        <aside class="card bookside">
          ${coverHTML(Cc, S, idx)}
          <h1>${LM(S.name)}</h1>
          <div class="facts"><span>${en ? Cn.en : Cn.bn}</span><span>${bn(list.length)} ${en ? 'chapters' : 'অধ্যায়'}</span><span>${bn(nCp)} ${en ? 'ideas' : 'ধারণা'}</span><span>${bn(nQ)} ${en ? 'questions' : 'প্রশ্ন'}</span></div>
          <div class="stack">
            ${hasEn ? `<div class="tabs" role="radiogroup" style="margin:0 auto .3rem;background:var(--paper-2)"><button type="button" data-med="bn" aria-pressed="${med === 'bn'}" style="color:var(--ink)">বাংলা ভার্সন</button><button type="button" data-med="en" aria-pressed="${med === 'en'}" lang="en" style="color:var(--ink)">English Version</button></div>` : ''}
            <a class="pill" href="${bookUrl(med === 'en' ? S.ev : S.bv)}" target="_blank" rel="noopener">📖 ${en ? 'NCTB textbook (PDF)' : 'NCTB পাঠ্যবই (PDF)'}</a>
            <a class="pill" href="#${B}/test">🏁 ${en ? 'Final assessment' : 'সমাপনী মূল্যায়ন'}${doneN < list.length ? ` <span class="muted" style="font-weight:400">🔒 ${bn(doneN)}/${bn(list.length)}</span>` : ''}</a>
            <a class="pill" href="#${B}/results">📊 ${en ? 'My results' : 'আমার ফলাফল'}</a>
          </div>
          <p class="muted" style="font-size:.88rem;margin-top:.8rem">${en ? 'Every chapter: Learn → Examples → Practice → Think → Quiz (formative). After all chapters, the final assessment.' : 'প্রতিটি অধ্যায়: শিখি → উদাহরণ → অনুশীলন → ভাবো → কুইজ (ধারাবাহিক মূল্যায়ন)। সব অধ্যায় শেষে সমাপনী মূল্যায়ন।'}</p>
        </aside>
        <div>
          ${nowC ? `<a class="card now-ch" href="#${B}/${nowN}"><span class="now-n"><small>${doneN ? (en ? 'Read now' : 'এখন পড়ো') : (en ? 'Start' : 'শুরু করো')}</small>${en ? 'Ch.' : 'অধ্যায়'} ${bn(nowN)}</span><span class="now-t">${L(nowC.title)}<span class="muted now-p">${bn(doneN)}/${bn(list.length)} ${en ? 'chapters done' : 'টি অধ্যায় শেষ'}</span></span><span class="go" aria-hidden="true">▶</span></a>`
            : `<a class="card now-ch done" href="#${B}/test"><span class="now-n"><small>${en ? 'All chapters done' : 'সব অধ্যায় শেষ'}</small>🏁</span><span class="now-t">${L(T('এবার সমাপনী মূল্যায়ন দাও', 'Now take the final assessment', 'الآن أدِّ التقييم الختامي'))}</span><span class="go" aria-hidden="true">▶</span></a>`}
          <section class="toc" style="margin-top:1.4rem"><h2 class="st">📑 ${en ? 'Contents' : 'সূচিপত্র'}</h2>
          ${list.map((c, i) => { const n = i + 1, [s, m] = chStars(n), dn = quizDone(n); return `<a class="toc-row${dn ? ' done' : ''}${n === nowN ? ' now' : ''}" href="#${B}/${n}"><span class="n">${dn ? '✓' : bn(n)}</span><span><span class="t">${LM(c.title)}</span><span class="sub">${c.concepts.map(x => esc(L1(x.title))).join(' · ')}</span><span class="meter"><i style="width:${m ? Math.round(100 * s / m) : 0}%"></i></span></span><span class="go2">${dn ? (en ? 'Revise' : 'আবার দেখো') : (en ? 'Read →' : 'পড়ো →')}</span></a>`; }).join('')}
          </section>
          <p class="note-line">🎧 ${LM(T('প্রতিটি অধ্যায় শুনতেও পারো: অধ্যায় খুলে "শোনো" চাপো।', 'You can also listen to every chapter: open it and tap "Listen".', 'يمكنك أيضًا الاستماع إلى كل فصل.'), true)}</p>
        </div>
      </div>
    </div>`;
    NEXT = nowN ? { href: `${B}/${nowN}`, label: `অধ্যায় ${bn(nowN)} ${doneN ? 'পড়ো' : 'শুরু'}` } : { href: `${B}/test`, label: 'সমাপনী মূল্যায়ন' };
  }

  function pageChapter(n) {
    const c = ch(n); if (!c) return pageChapters();
    WHERE = `অধ্যায় ${bn(n)}: ${c.title.bn}`;
    const en = MEDIUM === 'en', Cn = (CLASSES.find(x => x.id === CLS) || CLASSES[0]).name, X = (b, e) => en ? e : b;
    const BPs = (window.BOOKPARTS || {})[`${K}-${n}`];
    const P = prog(), [st, sm] = chStars(n), quizDone = quizzes().some(a => a.qid === `${K}-q${n}`);
    const goLbl = g => g.startsWith('learn') ? X('▶ ভিডিও পাঠ দেখো', '▶ Watch the video lesson') : g.startsWith('ex') ? X('🧩 উদাহরণ দেখো', '🧩 See the examples') : g === 'practice' ? X('🏆 অনুশীলন করো', '🏆 Practise') : g === 'bloom' ? X('🪜 নিজে উত্তর লেখো', '🪜 Write your answers') : X('খুলে দেখো', 'Open');
    // One list: the chapter's lessons in order (the same numbers as "পাঠ x শেষ" and "পৃষ্ঠা x/y"), each holding the textbook parts it covers.
    const ps = chapterParts(n), isDone = p => p.done;
    const nDone = ps.filter(isDone).length, nextI = ps.findIndex((p, i) => i > 0 && !isDone(p));
    const bpFor = id => id.startsWith('part/') ? [BPs[+id.slice(5) - 1]].filter(Boolean) : (BPs || []).filter(p => { const g = p.go || ''; return (g.startsWith('learn') ? `learn/${+g.split('/')[1] || 1}` : g.startsWith('ex') ? 'ex' : g) === id; });
    const openLbl = id => id.startsWith('part/') ? X('▶ এই অংশটি শেখো', '▶ Learn this part') : id.startsWith('learn') ? X('▶ এই পাঠটি শুরু করো', '▶ Start this lesson') : id === 'ex' ? X('🧩 উদাহরণগুলো দেখো', '🧩 See the examples') : id === 'practice' ? X('🏆 অনুশীলন করো', '🏆 Practise') : id === 'bloom' ? X('🪜 নিজে উত্তর লেখো', '🪜 Write your answers') : id === 'listen' ? X('🎧 অধ্যায়টি শোনো', '🎧 Listen to the chapter') : X('🎯 কুইজ দাও', '🎯 Take the quiz');
    const plbl = p => `${p.k ? `<span class="lk">${L1(p.k)}</span> ` : ''}${L1(p.t)}`;
    const bpHTML = list => list.length ? `<p class="lbp-h">📖 ${X('পাঠ্যবইয়ের যে অংশগুলো এই পাঠে আছে', 'Textbook parts in this lesson')}</p>${list.map(q => `<div class="lbp"><div class="lbp-t"><span class="bno">${q.no ? esc(X(q.no.replace('পাঠ', 'বইয়ের পাঠ'), q.no.replace('পাঠ', 'Book'))) : X('বই', 'Book')}</span> ${LM(q.t)}</div><p class="bsum">💡 ${L(q.sum, true)}</p>${q.act ? `<p class="bact">🧪 <b>${X('কাজ', 'Activity')}:</b> ${L(q.act, true)}</p>` : ''}</div>`).join('')}` : '';
    const startBtn = nextI < 0 ? `<a class="pill solid" href="#${ps[1].href}">↺ ${X('আবার শুরু থেকে শেখো', 'Learn it again from the start')}</a>`
      : nDone <= 1 ? `<a class="pill solid" href="#${ps[1].href}">▶ ${X('শুরু থেকে শেষ পর্যন্ত শেখো', 'Learn it from start to end')}</a>`
      : `<a class="pill solid" href="#${ps[nextI].href}">▶ ${X(`যেখানে থেমেছিলে সেখান থেকে: পাঠ ${bn(nextI + 1)}`, `Continue from lesson ${nextI + 1}`)}</a>`;
    const partsHTML = `<div class="lpath">
      <div class="card lp-top">
        <p class="lp-one">${X('পুরো অধ্যায় একটানা শিখতে নিচের বড় বোতাম চাপো, অথবা তালিকা থেকে যেকোনো পাঠ বেছে নাও।', 'Press the big button to learn the whole chapter in order, or pick any lesson from the list.')}</p>
        <div class="lp-bar"><span>✓ ${X(`শেখা হয়েছে ${bn(ps.length)}টির মধ্যে ${bn(nDone)}টি পাঠ`, `Learnt ${nDone} of ${ps.length} lessons`)}</span><i><b style="width:${Math.round(100 * nDone / ps.length)}%"></b></i></div>
        <div class="lp-step" data-at="${nextI < 0 ? 1 : nextI}">
          <button type="button" class="lp-arr" data-d="-1" aria-label="${X('আগের পাঠ', 'Previous lesson')}">‹ ${X('আগের', 'Back')}</button>
          <a class="lp-cur" href="#"><small></small><b></b></a>
          <button type="button" class="lp-arr" data-d="1" aria-label="${X('পরের পাঠ', 'Next lesson')}">${X('পরের', 'Next')} ›</button>
        </div>
        <div class="cta" style="display:flex;flex-wrap:wrap;gap:.6rem">${startBtn}</div>
      </div>
      <div class="lstep here"><div class="lsum"><span class="lno">${X('পাঠ ১', 'Lesson 1')}</span><span class="ltt">${L1(ps[0].t)} <small>· ${X('এই পাতা', 'this page')}</small></span><span class="ldone">✓</span></div></div>
      ${ps.slice(1).map((p, j) => { const i = j + 1, d = isDone(p), nx = i === nextI; return `<details class="lstep${d ? ' done' : ''}${nx ? ' next' : ''}"><summary class="lsum"><span class="lno">${X(`পাঠ ${bn(i + 1)}`, `Lesson ${i + 1}`)}</span><span class="ltt">${plbl(p)}${nx ? ` <small class="lnext">${X('এখন এটি', 'up next')}</small>` : ''}</span>${d ? `<span class="ldone" title="${X('শেষ', 'Done')}">✓</span>` : ''}<span class="chev" aria-hidden="true">▾</span></summary>
        <div class="bbody">${p.id.startsWith('part/') ? bpFor(p.id).map(q => `<p class="bsum">💡 ${L(q.sum, true)}</p>${q.act ? `<p class="bact">🧪 <b>${X('কাজ', 'Activity')}:</b> ${L(q.act, true)}</p>` : ''}`).join('') : bpHTML(bpFor(p.id))}${p.id === 'listen' ? `<p class="bsum">${X('পড়তে অসুবিধা হলে পুরো অধ্যায়টি অডিওবুকের মতো শুনে নাও।', 'If reading is hard, listen to the whole chapter like an audiobook.')}</p>` : ''}${p.id === 'quiz' ? `<p class="bsum">${X('অধ্যায়ের শিখনফল যাচাইয়ের কুইজ। প্রতিটি উত্তর দেওয়ার সঙ্গে সঙ্গে ঠিক বা ভুল দেখাবে।', 'A quiz on the chapter\'s learning outcomes. Each answer shows right or wrong at once.')}</p>` : ''}<a class="pill sm" href="#${p.href}">${openLbl(p.id)} →</a></div></details>`; }).join('')}
    </div>`;
    app.innerHTML = `${ribbonHTML(n)}<div class="wrap">
      ${guestNote()}
      <section class="ch-hero">
        <div>
          <span class="ch-tag">${en ? `${Cn.en} · ${SUBJ().name.en} · Chapter ${n}` : `${Cn.bn} · ${SUBJ().name.bn} · ${BN_ORD[n - 1]} অধ্যায়`}</span>
          <h1>${L(c.title)}</h1>
          <div class="why2">${L(c.why)}</div>
        </div>
        <div class="card ch-glance">
          <p class="eyebrow" style="margin-bottom:.3rem">${X('এই অধ্যায়ে', 'In this chapter')}</p>
          ${BPs ? `<div class="row"><span>📖 ${X('পাঠ্যবইয়ের অংশ', 'Textbook parts')}</span><b>${bn(BPs.length)}</b></div>` : ''}
          <div class="row"><span>🎬 ${X('ভিডিও পাঠ', 'Video lessons')}</span><b>${bn(c.concepts.length)}</b></div>
          <div class="row"><span>🧩 ${X('উদাহরণ', 'Worked examples')}</span><b>${bn(c.examples.length)}</b></div>
          <div class="row"><span>🏆 ${X('অনুশীলনের প্রশ্ন', 'Practice questions')}</span><b>${bn(c.problems.length)}</b></div>
          <div class="row"><span>🎯 ${X('কুইজের প্রশ্ন', 'Quiz questions')}</span><b>${bn(chapterQuiz(n).length)}</b></div>
          <div class="row"><span>🌐 ${arBook() ? X('তিন ভাষার শব্দ', 'Words in 3 languages') : X('বাংলা–ইংরেজি শব্দ', 'English–Bangla words')}</span><b>${bn(c.gloss.length)}</b></div>
        </div>
      </section>

      <h2 class="st"><span class="stn">১</span> 📖 ${X('অধ্যায়টি পড়ো বা শোনো', 'Read or listen to the chapter')}</h2>
      <div class="rl2">
        <div class="card rl"><span class="ic">📖</span><b>${X('পড়ো', 'Read')}</b><div>${bookLinks(n)}</div></div>
        <div class="card rl"><span class="ic">🎧</span><b>${X('শোনো', 'Listen')}</b><div><a href="#${B}/${n}/listen">${X('অধ্যায়টি অডিওবুকের মতো শোনো', 'Listen to the chapter like an audiobook')} →</a> <span class="muted">${X('· শিক্ষকের কণ্ঠ বা ফোনের কণ্ঠ, বাংলা বা ইংরেজিতে', '· a teacher\'s or the phone\'s voice, in Bangla or English')}</span></div>${bookAudio(n)}</div>
      </div>

      <h2 class="st"><span class="stn">২</span> 🎯 ${LM(T('এই অধ্যায়ে আমরা যা শিখব', 'In this chapter we will learn to', ''))}</h2>
      <div class="outc">${c.outcomes.map(o => `<div>${L(o, true)}</div>`).join('')}</div>

      <h2 class="st"><span class="stn">৩</span> 📑 ${X('এই অধ্যায়ের সব পাঠ', 'All lessons of this chapter')}</h2>
      <p class="muted" style="margin:-.4rem 0 .9rem">${bookPages(n) ? X('পাঠ্যবইয়ের প্রতিটি অংশ এখানে একটি করে পাঠ, বইয়ের ক্রমে; তারপর উদাহরণ, অনুশীলন, ভাবো আর কুইজ। যেকোনো পাঠে চাপ দিলে তার মূল কথা দেখবে।', 'Each textbook part is one lesson here, in the order of the book; then examples, practice, think and the quiz. Tap any lesson to see its key points.') : X('পাঠ্যবইয়ের প্রতিটি অংশ তার পাঠের ভেতরে রাখা আছে। যেকোনো পাঠে চাপ দিলে সেই পাঠের দরকারি কথাগুলো দেখবে।', 'Each textbook part sits inside its lesson. Tap any lesson to see what you need to learn from it.')}</p>
      ${partsHTML}

      <h2 class="st"><span class="stn">৪</span> 🌐 ${arBook() ? X('তিন ভাষার শব্দভান্ডার', 'Three-language word bank') : X('বাংলা–ইংরেজি শব্দভান্ডার', 'English–Bangla word bank')}</h2>
      <details class="card wb"><summary>${arBook() ? X(`${bn(c.gloss.length)}টি শব্দ বাংলা, ইংরেজি ও আরবিতে · খুলে দেখো`, `${c.gloss.length} words in English, Bangla and Arabic · tap to open`) : X(`${bn(c.gloss.length)}টি শব্দ বাংলা ও ইংরেজিতে · খুলে দেখো`, `${c.gloss.length} words in English and Bangla · tap to open`)}</summary><div style="overflow-x:auto"><table class="gloss"><thead><tr>${en ? '<th>English</th><th>বাংলা</th>' : '<th>বাংলা</th><th>English</th>'}${arBook() ? '<th style="text-align:right">العربية (উচ্চারণ)</th>' : ''}</tr></thead><tbody>
        ${c.gloss.map(g => { const b = `<td>${esc(g[0])}</td>`, e = `<td class="en">${esc(g[1])} <button class="say-s" type="button" data-say="${esc(g[1])}" data-lang="en" aria-label="English শোনো">🔊</button></td>`; return `<tr>${en ? e + b : b + e}${arBook() ? `<td class="ar" lang="ar"><button class="say-s" type="button" data-say="${esc(g[2])}" data-lang="ar" aria-label="আরবি শোনো">🔊</button> ${esc(g[2])}<span class="tr">${esc(g[3] || (window.pronAr ? window.pronAr(g[2]) : ''))}</span></td>` : ''}</tr>`; }).join('')}
      </tbody></table></div></details>

      ${((window.TERMS || {})[`${K}-${n}`] || []).filter(t => t[1] !== '(spelling)').length ? `<details class="card wb" style="margin-top:.6rem"><summary>📘 ${X('এই অধ্যায়ের পরিভাষা (পাঠ্যবই অনুযায়ী) · খুলে দেখো', 'Terms of this chapter (as in the textbook) · tap to open')}</summary><div class="terms">${(window.TERMS[`${K}-${n}`]).filter(t => t[1] !== '(spelling)').map(t => `<div>${en ? `<b lang="en">${esc(t[1])}</b><span>${esc(t[0])}</span>` : `<b>${esc(t[0])}</b><span lang="en">${esc(t[1])}</span>`}${arBook() ? `<span lang="ar" dir="rtl">${esc(t[2])}</span>` : ''}</div>`).join('')}</div></details>` : ''}

      <h2 class="st"><span class="stn">৫</span> 🏁 ${X('কুইজ ও শিখন মূল্যায়ন', 'Quiz and learning check')}</h2>
      <div class="assess3">
        <a class="card as" href="#${B}/${n}/practice"><span class="ic">🏆</span><b>${X('অনুশীলন', 'Practice')}</b><small>${X(`${bn(c.problems.length)}টি প্রশ্ন · ★ ${bn(st)}/${bn(sm)}`, `${c.problems.length} questions · ★ ${st}/${sm}`)}</small></a>
        <a class="card as" href="#${B}/${n}/bloom"><span class="ic">🪜</span><b>${X('ভাবো', 'Think')}</b><small>${X('চিন্তার ছয় ধাপের প্রশ্ন, নমুনা উত্তরসহ', 'Six levels of thinking, with model answers')}</small></a>
        <a class="card as${quizDone ? ' done' : ''}" href="#${B}/${n}/quiz"><span class="ic">🎯</span><b>${X('অধ্যায়ের কুইজ', 'Chapter quiz')}</b><small>${quizDone ? '✓ ' + X('দেওয়া হয়েছে', 'Taken') : X(`${bn(chapterQuiz(n).length)}টি প্রশ্ন · ধারাবাহিক মূল্যায়ন`, `${chapterQuiz(n).length} questions · formative`)}</small></a>
      </div>
      <p class="muted" style="margin-top:.7rem;font-size:.95rem">${X('সব অধ্যায়ের কুইজ শেষ হলে বইয়ের শেষে খুলবে "সমাপনী মূল্যায়ন"।', 'When every chapter quiz is done, the course-end "Final assessment" opens.')}</p>
      ${c.teacher ? `<div class="teacher-box"><b class="h">শিক্ষকের জন্য:</b> ${esc(c.teacher)}</div>` : ''}
    </div>`;
    NEXT = { href: ps[1].href, label: "শিখি" };
    const stp = app.querySelector('.lp-step');
    if (stp) {
      const show = j => { j = Math.max(0, Math.min(ps.length - 1, j)); stp.dataset.at = j; const p = ps[j], a = stp.querySelector('.lp-cur');
        a.href = '#' + p.href; a.querySelector('small').textContent = `${X(`পাঠ ${bn(j + 1)}/${bn(ps.length)}`, `Lesson ${j + 1} of ${ps.length}`)}${p.done && j ? ' ✓' : ''}${j === nextI ? ' · ' + X('এখন এটি', 'up next') : ''}`;
        a.querySelector('b').textContent = `${p.k ? L1(p.k) + ': ' : ''}${L1(p.t)} →`;
        stp.querySelector('[data-d="-1"]').disabled = j === 0; stp.querySelector('[data-d="1"]').disabled = j === ps.length - 1; };
      stp.querySelectorAll('.lp-arr').forEach(b => b.addEventListener('click', () => show(+stp.dataset.at + +b.dataset.d)));
      show(+stp.dataset.at);
    }
  }


  function chapterCrumbs(n, extra) {
    const en = MEDIUM === 'en', EX = { 'কুইজ': 'Quiz', 'ব্লুম প্রশ্ন': 'Think', 'উদাহরণ': 'Examples', 'অনুশীলন': 'Practice', 'শিখি': 'Learn', 'শুনি': 'Listen' };
    if (en && typeof extra === 'string') extra = EX[extra] || extra.replace(/উদাহরণ ([০-৯]+)/, (m, d) => 'Example ' + [...d].map(c => '০১২৩৪৫৬৭৮৯'.indexOf(c)).join('')).replace(/অনুশীলন ([০-৯]+)/, (m, d) => 'Practice ' + [...d].map(c => '০১২৩৪৫৬৭৮৯'.indexOf(c)).join(''));
    return crumbs([[en ? 'Home' : 'হোম', '/home'], [en ? SUBJ().name.en : SUBJ().name.bn, B], [en ? `Chapter ${n}` : `অধ্যায় ${bn(n)}`, extra ? `${B}/${n}` : null], ...(extra ? [[extra]] : [])]);
  }



  const WAYS = {
    story: ['🧒', T('গল্পে বুঝি', 'Understand through a story', 'نفهم من خلال قصة')],
    anim: ['🎬', T('দেখে বুঝি (অ্যানিমেশন)', 'See it (animation)', 'شاهد وافهم (رسوم متحركة)')],
    apply: ['🛒', T('জীবনে কাজে লাগাই', 'Use it in real life', 'نستخدمه في الحياة')],
    rule: ['📌', T('নিয়মটা মনে রাখি', 'Remember the rule', 'تذكّر القاعدة')],
  };
  // Keywords of a chapter (from its glossary), for highlighting and the keyword chips.
  function chapterKeys(c) {
    const out = [];
    (c.gloss || []).forEach(g => {
      const bnT = String(g[0] || '').split(/\s*\/\s*/).map(x => x.trim()).filter(x => x.length >= 2);
      const enT = String(g[1] || '').replace(/\([^)]*\)/g, '').split(/\s*[\/,]\s*/).map(x => x.trim()).filter(x => x.length >= 3);
      out.push({ g, bn: bnT, en: enT });
    });
    return out;
  }
  const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Wrap keywords in <mark>, only in text (never inside tags). Bangla matches at a word start; English as whole words.
  function highlight(html, keys) {
    const bnW = [...new Set(keys.flatMap(k => k.bn))].sort((a, b) => b.length - a.length).map(reEsc);
    const enW = [...new Set(keys.flatMap(k => k.en))].sort((a, b) => b.length - a.length).map(reEsc);
    if (!bnW.length && !enW.length) return html;
    const parts = [];
    if (bnW.length) parts.push(`(?<![\\u0980-\\u09FF])(?:${bnW.join('|')})[\\u0980-\\u09FF\\u200C\\u200D]*`);   // the whole word, so suffixes like -এর stay joined
    if (enW.length) parts.push(`\\b(?:${enW.join('|')})(?:s|es)?\\b`);
    const re = new RegExp(parts.join('|'), 'giu');
    return html.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(re, m => `<mark class="kw">${m}</mark>`)).join('');
  }
  const bookKey = n => `${K}-${n}-book`;
  // Chapter-wise textbook PDFs kept on this site (split from the NCTB books); other subjects still open the whole book.
  const SPLIT = { '6-science': 14 };
  const chPdf = (n, lang) => SPLIT[K] && n <= SPLIT[K] ? `/books/${K}/${lang}/ch${String(n).padStart(2, '0')}.pdf` : null;
  const bookLinks = n => {
    const en = MEDIUM === 'en' && SUBJ().ev && SUBJ().ev !== SUBJ().bv;
    const b = chPdf(n, en ? 'en' : 'bn');
    if (!b) return `<a href="${bookUrl(en ? SUBJ().ev : SUBJ().bv)}" target="_blank" rel="noopener">${en ? '📗 <span lang="en">Open the textbook (English version)</span>' : '📘 বই খোলো (বাংলা ভার্সন)'}</a> ${en ? '' : pageNote(n)}`;
    return en ? `<a href="${b}" target="_blank" rel="noopener" lang="en">📗 Read this chapter in the textbook (English version)</a>`
      : `<a href="${b}" target="_blank" rel="noopener">📘 এই অধ্যায়টি পাঠ্যবইয়ে পড়ো (বাংলা ভার্সন)</a>`;
  };
  // a recorded reading of the textbook chapter itself (window.BOOKAUDIO, in data/voices.js), in the chosen version
  const bookAudio = n => {
    const lang = MEDIUM === 'en' ? 'en' : 'bn', A = (window.BOOKAUDIO || {})[`${K}-${n}-${lang}`];
    if (!A) return '';
    const mins = Math.round(A.dur / 60);
    return `<details class="book-audio"><summary>🎧 ${lang === 'en' ? `<span lang="en">Listen to this textbook chapter</span> <span class="muted">(${mins} min · ${A.mb} MB)</span>` : `পাঠ্যবইয়ের অধ্যায়টি শোনো <span class="muted">(${bn(mins)} মিনিট · ${bn(A.mb)} MB)</span>`}</summary>
      <audio controls preload="none" src="${A.src}" data-book="${n}"></audio>
      <p class="muted" style="font-size:.88rem;margin-top:.3rem">${lang === 'en' ? `<span lang="en">Read aloud by ${esc(A.by)}. Follow along in the textbook.</span>` : `পড়ে শুনিয়েছে ${esc(A.byBn || A.by)}। পাঠ্যবই খুলে সঙ্গে সঙ্গে দেখো।`}</p></details>`;
  };

  // ---------- video lessons (video.js draws them; downloaded only when a lesson has one) ----------
  const vidAudio = id => { const lang = MEDIUM === 'en' ? 'en' : 'bn'; return (window.VIDAUDIO || {})[`${id}-${lang}`] || null; };
  function videoCard(id, seg) {
    const V = (window.VIDEOS || {})[id] || { title: T('ভিডিও পাঠ', 'Video lesson') }, lang = MEDIUM === 'en' ? 'en' : 'bn', A = vidAudio(id), en = lang === 'en';
    const watched = !!prog()[`${id}-vid`];
    return `<button class="vcard" type="button" data-vid="${id}"${seg ? ` data-seg="${seg.join(',')}"` : ''}><span class="vposter" aria-hidden="true"></span><span class="vplay-ic" aria-hidden="true">▶</span>
      <span class="vmeta"><b>${esc(en ? V.title.en : V.title.bn)}</b><span>🎬 ${en ? 'Video lesson' : 'ভিডিও পাঠ'} · <span class="vdur"></span><span class="vsrc"></span>${watched ? ` · ✓ ${en ? 'watched' : 'দেখা হয়েছে'}` : ''}</span></span></button>`;
  }
  function mountVideos() {
    const cards = app.querySelectorAll('.vcard'); if (!cards.length) return;
    loadSubj('_video').then(() => cards.forEach(c => {
      const id = c.dataset.vid, V = (window.VIDEOS || {})[id], lang = MEDIUM === 'en' ? 'en' : 'bn'; if (!V || !window.AalVideo) return;
      const seg = c.dataset.seg ? c.dataset.seg.split(',').map(Number) : null;
      c.querySelector('.vposter').innerHTML = AalVideo.poster(V, lang, seg ? seg[0] : 0);
      c.querySelector('.vdur').textContent = AalVideo.fmt(seg ? AalVideo.clipLen(V, lang, vidAudio(id), seg) : AalVideo.duration(V, lang, vidAudio(id)), lang);
      if (seg) c.querySelector('.vmeta b').textContent = (lang === 'en' ? 'Clip: ' : 'অংশ: ') + (lang === 'en' ? V.title.en : V.title.bn);
      if (!vidAudio(id)) c.querySelector('.vsrc').textContent = lang === 'en' ? ' · device voice' : ' · ফোনের কণ্ঠ';
      c.onclick = () => AalVideo.open(V, { lang, audio: vidAudio(id), seg, onEnd: seg ? null : () => { if (me() && me().role === 'teacher') return; setStars(`${id}-vid`, 1); } });
    })).catch(() => {});
  }

  // one textbook part: its key points, the matching clip of the video lesson, the activity, and a quick check
  function pagePart(n, i) {
    const c = ch(n), PX = bookPages(n); if (!c || !PX) return pageChapter(n);
    const x = PX[i - 1]; if (!x) return go(`${B}/${n}`, true);
    const en = MEDIUM === 'en', X = (b, e) => en ? e : b, q = x.bp, ps = chapterParts(n), li = ps.findIndex(p => p.id === `part/${i}`);
    WHERE = `অধ্যায় ${bn(n)} · ${q.t.bn}`;
    const lang = en && SUBJ().ev && SUBJ().ev !== SUBJ().bv ? 'en' : 'bn', pdf = chPdf(n, lang);
    const rot = (qq, r) => { const w = qq.w || []; return { ...qq, o: qq.o.slice(r).concat(qq.o.slice(0, r)), w: w.slice(r).concat(w.slice(0, r)), k: (qq.o.length - r) % qq.o.length }; };
    const Q = x.q.map((qq, j) => rot(qq, (i * 2 + j) % qq.o.length));
    // review: one question from the previous lesson (not counted)
    const prevX = i > 1 ? PX[i - 2] : null, RQ = prevX && prevX.q.length ? rot(prevX.q[i % prevX.q.length], (i + 1) % prevX.q[i % prevX.q.length].o.length) : null;
    const prevLbl = RQ ? ps[li - 1] : null;
    app.innerHTML = `<div class="wrap ppage">
      ${guestNote()}
      <section class="pp-h"><span class="ch-tag">${X(`অধ্যায় ${bn(n)} · পাঠ ${bn(li + 1)}/${bn(ps.length)}`, `Chapter ${n} · Lesson ${li + 1} of ${ps.length}`)}</span>
        <h1><span class="pp-no">${esc(L1(ps[li].k))}</span> ${L(q.t)}</h1>
</section>
      ${RQ ? `<section class="pblock rv"><h2>🔁 ${X('আগের পাঠ মনে আছে?', 'Remember the last lesson?')} <span class="vfor">${esc(L1(prevLbl.k || T('', '')))} · ${esc(L1(prevLbl.t))}</span></h2>
        <div class="card pq" id="rq"><div class="pq-q"><span class="pq-n">↺</span><div>${L(RQ.q)}</div></div>
          <div class="qz-opts" role="radiogroup">${RQ.o.map((o, k) => `<button type="button" class="opt" role="radio" aria-checked="false" data-rq="1" data-o="${k}">${L(o, true)}</button>`).join('')}</div></div></section>` : ''}
      <section class="pblock"><h2>💡 ${X('মূল কথা', 'Key points')}</h2><div class="pp-sum">${L(q.sum)}</div></section>
      ${x.lec || x.vid ? (() => { const id = x.lec || x.vid, F = (window.VIDEOS || {})[id], fr = F && F.for ? L1(F.for) : '', same = x.lec ? PX.map((y, k) => y.lec === x.lec ? k + 1 : 0).filter(Boolean) : [];
        const also = same.length > 1 ? X(`এই একই ভিডিও আছে ${same.map(k => 'পাঠ ' + bn(ps.findIndex(p => p.id === `part/${k}`) + 1)).join(' ও ')}-এ।`, `This same video is in ${same.map(k => 'lesson ' + (ps.findIndex(p => p.id === `part/${k}`) + 1)).join(' and ')}.`) : '';
        return `<section class="pblock"><h2>🎬 ${X('ভিডিও লেকচার', 'Video lecture')}${fr ? ` <span class="vfor">${esc(fr)}${X('-এর জন্য', '')}</span>` : ''}</h2>${x.lec ? videoCard(id) : videoCard(id, x.seg)}${also ? `<p class="muted" style="margin:.45rem 0 0;font-size:.93rem">${also}</p>` : ''}</section>`; })() : ''}
      ${q.act ? `<section class="pblock pp-act"><h2>🧪 ${X('নিজে করে দেখো', 'Try it yourself')}</h2><div>${L(q.act)}</div></section>` : ''}
      <section class="pblock"><h2>✅ ${X('বুঝেছ কি?', 'Did you get it?')}</h2><p class="muted" style="margin:-.3rem 0 .7rem">${X('নিচের প্রশ্নে সঠিক উত্তরে চাপ দাও: ঠিক হলে সবুজ, ভুল হলে লাল, আর সঠিক উত্তরটি সবুজ দেখাবে। দুটি প্রশ্নের উত্তর দিলে পাঠটিতে ✓ বসবে।', 'Tap the right answer to each question below: green if right; if wrong it turns red and the right one shows green. Answer both to tick this lesson ✓.')}</p>
        ${Q.map((qq, j) => `<div class="card pq" id="pq${j}"><div class="pq-q"><span class="pq-n">${NUM(j + 1)}</span><div>${L(qq.q)}</div></div>
          <div class="qz-opts" role="radiogroup">${qq.o.map((o, k) => `<button type="button" class="opt" role="radio" aria-checked="false" data-pq="${j}" data-o="${k}">${L(o, true)}</button>`).join('')}</div></div>`).join('')}</section>
    </div>`;
    const SND = window.AalSound; if (SND && SND.wire) SND.wire(app);
    app.querySelectorAll('[data-rq]').forEach(b => b.addEventListener('click', () => {
      const box = b.parentNode; if (box.dataset.done) return; box.dataset.done = 1;
      const ok = +b.dataset.o === RQ.k, wf = !ok && RQ.w && RQ.w[+b.dataset.o];
      box.querySelectorAll('.opt').forEach(o => { o.disabled = true; o.setAttribute('aria-checked', o === b); });
      b.classList.add('sel', ok ? 'right' : 'wrong'); if (!ok) box.querySelector(`[data-o="${RQ.k}"]`).classList.add('right');
      const fb = document.createElement('div'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = (ok ? '✓ ' + X('ঠিক! আগের পাঠ মনে আছে।', 'Right! You remember the last lesson.') : '✗ ' + X('হয়নি। সঠিক উত্তরটি সবুজ রঙে দেখানো হলো।', 'Not quite. The right answer is shown in green.')) + (wf ? `<div class="wfb">🤔 ${L(wf, true)}</div>` : '') + `<div class="muted" style="margin-top:.3rem">💡 ${L(RQ.e, true)}</div>`;
      box.after(fb); const SN2 = window.AalSound; if (SN2 && SN2.chime) SN2.chime(ok ? 'right' : 'wrong');
    }));
    app.querySelectorAll('[data-pq]').forEach(b => b.addEventListener('click', () => {
      const j = +b.dataset.pq, box = b.parentNode; if (box.dataset.done) return; box.dataset.done = 1;
      const ok = +b.dataset.o === Q[j].k;
      box.querySelectorAll('.opt').forEach(o => { o.disabled = true; o.setAttribute('aria-checked', o === b); });
      b.classList.add('sel', ok ? 'right' : 'wrong'); if (!ok) box.querySelector(`[data-o="${Q[j].k}"]`).classList.add('right');
      const fb = document.createElement('div'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
      const wf = !ok && Q[j].w && Q[j].w[+b.dataset.o];
      fb.innerHTML = (ok ? '✓ ' + X('ঠিক!', 'Right!') : '✗ ' + X('হয়নি। সঠিক উত্তরটি সবুজ রঙে দেখানো হলো।', 'Not quite. The right answer is shown in green.')) + (wf ? `<div class="wfb">🤔 ${L(wf, true)}</div>` : '') + `<div class="muted" style="margin-top:.3rem">💡 ${L(Q[j].e, true)}</div>`;
      box.after(fb); if (SND && SND.chime) SND.chime(ok ? 'right' : 'wrong');
      const PQd = LS.get('aal.pq', {}), key = `${K}-${n}-${i}`, got = app.querySelectorAll('.pq .qz-opts[data-done]').length;
      if (got > (PQd[key] || 0)) { PQd[key] = got; LS.set('aal.pq', PQd); }
      if (got >= Q.length) { const OK = LS.get('aal.pqok', {}); OK[key] = app.querySelectorAll('.pq .opt.sel.right').length; LS.set('aal.pqok', OK); }
      if (got >= Q.length) { const rb = app.querySelector('.ribbon'); if (rb) rb.outerHTML = ribbonHTML(n); const side = app.querySelector('.lside .parts'); if (side) side.outerHTML = partsList(n, `part/${i}`); }
    }));
    // read the page aloud in the chosen version, with the phone's own voice (no data): title, key points, activity, questions
    const sayBtn = app.querySelector('.pp-say');
    if (sayBtn) {
      const vl = en ? 'en' : 'bn', pick = t => (t && (t[vl] || t.bn)) || '';
      const list = [pick(q.t), pick(q.sum), ...(q.act ? [X('নিজে করে দেখো। ', 'Try it yourself. ') + pick(q.act)] : []),
        ...Q.map((qq, j) => `${X('প্রশ্ন', 'Question')} ${j + 1}. ${pick(qq.q)} ${qq.o.map(pick).join(', ')}`)];
      let on = false;
      const stop = () => { on = false; if (window.speechSynthesis) speechSynthesis.cancel(); sayBtn.setAttribute('aria-pressed', 'false'); sayBtn.textContent = '🔊 ' + X('এই পাতাটি শোনো', 'Listen to this page'); };
      const voice = () => window.AalSound && AalSound.pick ? AalSound.pick(vl) : null;
      sayBtn.addEventListener('click', () => {
        if (on) return stop();
        if (!window.speechSynthesis) { sayBtn.textContent = X('এই ফোনে পড়ে শোনানো যায় না', 'This device cannot read aloud'); return; }
        on = true; sayBtn.setAttribute('aria-pressed', 'true'); sayBtn.textContent = '⏹ ' + X('থামাও', 'Stop');
        let k = 0; const next = () => { if (!on || !app.contains(sayBtn)) return stop(); if (k >= list.length) return stop();
          const u = new SpeechSynthesisUtterance(speakable(list[k++], vl)); const v = voice(); if (v) { try { u.voice = v; } catch (e) {} u.lang = v.lang; } else u.lang = vl === 'en' ? 'en-GB' : 'bn-BD';
          u.rate = vl === 'en' ? 0.9 : 0.85; u.onend = () => setTimeout(next, 350); u.onerror = stop; speechSynthesis.speak(u); };
        speechSynthesis.cancel(); next();
      });
    }
    const nx = ps[li + 1];
    NEXT = nx ? { href: nx.href, label: 'সামনে' } : { href: `${B}/${n}/quiz`, label: 'সামনে' };
    mountVideos();
  }

  // wide screens: the chapter's lessons stay in view on the left (the same list as at the bottom of each page)
  function lessonSide(n, cur) {
    app.classList.add('withside');
    const c = ch(n); if (!c) return;
    app.insertAdjacentHTML('beforeend', `<aside class="lside" aria-label="${MEDIUM === 'en' ? 'Lessons of this chapter' : 'এই অধ্যায়ের পাঠ'}"><p class="lside-h">${MEDIUM === 'en' ? `Chapter ${n}` : `অধ্যায় ${bn(n)}`} · ${esc(L1(c.title))}</p>${partsList(n, cur)}</aside>`);
    const a = app.querySelector('.lside a.cur'); if (a) a.scrollIntoView({ block: 'nearest' });
  }

  function pageConcept(n, k) {
    const c = ch(n); if (!c) return pageChapters();
    const cp = c.concepts[k - 1]; if (!cp) return go(`${B}/${n}/ex/1`, true);
    if (k === c.concepts.length && me() && me().role !== 'teacher') setStars(`${K}-${n}-learn`, 1);
    WHERE = `অধ্যায় ${bn(n)} · শিখি ${bn(k)}/${bn(c.concepts.length)}`;
    const way = (key, inner) => `<section class="way w-${key}"><div class="way-h"><span class="ic" aria-hidden="true">${WAYS[key][0]}</span>${L(WAYS[key][1], true)}</div>${inner}</section>`;
    const keys = chapterKeys(c);
    // Summary: the key points of this idea (scene captions for subject lessons, the rule lines for maths).
    const pts = cp.scenes ? cp.scenes.map(x => ({ h: x.e.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').trim(), t: x.t }))
      : String(cp.rule && cp.rule.bn || '').split('\n').filter(Boolean).map((x, i) => ({ h: '', t: T(x, (cp.rule.en || '').split('\n')[i] || '', (cp.rule.ar || '').split('\n')[i] || '') }));
    const text = [cp.story, ...pts.map(x => x.t)].map(t => `${t.bn} ${t.en || ''}`).join(' ').toLowerCase();
    let found = keys.filter(k2 => k2.bn.some(w => text.includes(w.toLowerCase())) || k2.en.some(w => text.includes(w.toLowerCase())));
    if (found.length < 3) found = keys.slice(0, 6);
    const summary = `<div class="card sum"><div class="sum-h">📝 ${L(T('এক নজরে: সারসংক্ষেপ', 'At a glance: summary', 'باختصار: الملخّص'), true)}</div>
      <ol class="sum-list">${pts.map(x => `<li>${x.h && !/^[\d\s+×=:−\-]+$/.test(x.h) ? `<b class="sum-k">${esc(x.h)}</b> ` : ''}${highlight(L(x.t), keys)}</li>`).join('')}</ol>
      <div class="kw-row"><span class="muted">🔑 ${L(T('মূল শব্দ', 'Key words', 'الكلمات المفتاحية'), true)}:</span> ${found.map(k2 => `<span class="kw-chip">${L(T(k2.g[0], k2.g[1], k2.g[2]), true)}</span>`).join('')}</div></div>`;
    const read = !!prog()[bookKey(n)];
    // The tick can be given only after the student has opened this chapter in the textbook.
    const openKey = `aal.opened.${K}-${n}`, opened = read || !!LS.get(openKey, false);
    const check = `<div class="bookcheck${read ? ' done' : ''}">
      <div class="bc-link">${bookLinks(n)}</div>${bookAudio(n)}
      <label class="${opened ? '' : 'locked'}"><input type="checkbox" id="bookread"${read ? ' checked disabled' : opened ? '' : ' disabled'}> <span>📖 ${L(T('আমি মূল পাঠ্যবইয়ের এই অধ্যায়টি পড়েছি', 'I have read this chapter in the textbook', 'قرأتُ هذا الفصل في الكتاب المدرسي'), true)}</span></label>
      ${opened ? '' : `<small class="muted bc-hint">${L(T('আগে ওপরের লিংক থেকে পাঠ্যবইয়ের অধ্যায়টি খুলে পড়ো, তারপর টিক দিতে পারবে।', 'First open and read the chapter from the link above; then you can tick.', 'افتح الفصل من الرابط أعلاه واقرأه أولًا، ثم ضع العلامة.'), true)}</small>`}</div>`;
    app.innerHTML = `<div class="wrap">${chapterCrumbs(n, 'শিখি')}
      <div class="tabs" role="list">${c.concepts.map((x, i) => `<a class="tab" role="listitem" href="#${B}/${n}/learn/${i + 1}" aria-current="${i + 1 === k}">${MEDIUM === 'en' ? i + 1 : bn(i + 1)}. ${esc((MEDIUM === 'en' && x.title.en) || x.title.bn)}</a>`).join('')}</div>
      <h1 class="pt" style="margin-top:1rem">${L(cp.title)}</h1>
      ${check}
      ${way('story', `<div class="card">${highlight(L(cp.story), keys)}</div>${summary}`)}
      ${(window.VIDEOS || {})[`${K}-${n}-${k}`] ? way('anim', videoCard(`${K}-${n}-${k}`)) : cp.scenes ? way('anim', scenePlayer(cp.scenes, cp.title)) : cp.anim ? way('anim', `<div class="anim-slot" data-anim="${cp.anim}"></div>`) : ''}
      ${way('apply', `<div class="card">${L(cp.apply)}</div>`)}
      ${cp.scenes ? way('rule', `<div class="card">${L(cp.rule)}</div>`) : ''}
      ${cp.teacher ? `<div class="teacher-box"><b class="h">শিক্ষকের জন্য:</b> ${esc(cp.teacher)}</div>` : ''}
    </div>`;
    const cb = $('bookread');
    const unlock = () => {
      LS.set(openKey, true); if (cb && !read) { cb.disabled = false; cb.closest('label').classList.remove('locked'); const h = app.querySelector('.bc-hint'); if (h) h.remove(); }
    };
    app.querySelectorAll('.bc-link a').forEach(a => a.addEventListener('click', unlock));
    app.querySelectorAll('audio[data-book]').forEach(a => a.addEventListener('play', unlock));   // listening counts as opening the book
    if (cb && !read) cb.addEventListener('change', () => { if (!cb.checked) return; setStars(bookKey(n), 1); cb.disabled = true; cb.closest('.bookcheck').classList.add('done'); if (window.AalSound) AalSound.chime('done'); });
    NEXT = k < c.concepts.length ? { href: `${B}/${n}/learn/${k + 1}`, label: 'পরের ধারণা' } : { href: `${B}/${n}/ex/1`, label: 'উদাহরণ' };
  }

  function pageExample(n, k) {
    const c = ch(n); if (!c) return pageChapters();
    const ex = c.examples[k - 1]; if (!ex) return go(`${B}/${n}/practice`, true);
    WHERE = `অধ্যায় ${bn(n)} · উদাহরণ ${bn(k)}/${bn(c.examples.length)}`;
    const selfKey = `${K}-${n}-e${k}`, selfDone = !!prog()[selfKey];   // the student solved it alone
    app.innerHTML = `<div class="wrap">${chapterCrumbs(n, 'উদাহরণ')}
      <div class="tabs">${c.examples.map((x, i) => `<a class="tab" href="#${B}/${n}/ex/${i + 1}" aria-current="${i + 1 === k}">উদাহরণ ${bn(i + 1)}</a>`).join('')}</div>
      <div class="card question" style="margin-top:1rem"><b class="muted">${L(T(`উদাহরণ ${k}`, `Example ${k}`, `مثال ${k}`), true)}</b><div style="margin-top:.4rem">${L(ex.q)}</div>${ex.fig ? `<div class="fig">${ex.fig}</div>` : ''}</div>
      <div class="think">
        <p><b>🤔 ${L(T('আগে নিজে করো।', 'Try it yourself first.', 'حاوِل بنفسك أولًا.'), true)}</b></p>
        <label class="self-ok" style="margin-top:.6rem"><input type="checkbox" id="ex-self"${selfDone ? ' checked disabled' : ''}> <span>${L(T('পারলে এখানে চেক দাও।', 'If you could do it, tick here.', 'إن استطعت، ضع علامة هنا.'), true)}</span></label>
        <p style="margin-top:.5rem">${L(T('আর না পারলে নিচের সমাধান দেখো।', 'If you could not, see the solution below.', 'وإن لم تستطع، فانظر الحل أدناه.'), true)}</p>
        <p class="self-msg" id="ex-msg"${selfDone ? '' : ' hidden'}>🎉 ${L(T('দারুণ! চাইলে সমাধানের সঙ্গে মিলিয়ে নাও।', 'Well done! You can check your work against the solution.', 'أحسنت! يمكنك مقارنة حلّك بالحل.'), true)}</p>
      </div>
      <p style="margin-top:1rem"><button class="btn btn-solid" id="ex-more" type="button">${L(T('সমাধান', 'Solution', 'الحل'), true)}</button></p>
      <div id="ex-steps">${ex.steps.map((s, i) => `<div class="ex-step"><b class="k">ধাপ ${bn(i + 1)}:</b> ${L(s)}</div>`).join('')}
        <div class="ex-step"><b class="k">✅ উত্তর:</b> ${L(ex.ans)}</div></div>
    </div>`;
    const steps = [...app.querySelectorAll('.ex-step')];
    $('ex-more').addEventListener('click', e => {
      steps.forEach((st, i) => setTimeout(() => st.classList.add('show'), i * 120));
      e.currentTarget.disabled = true; e.currentTarget.textContent = '✓ ' + e.currentTarget.textContent;
    });
    const self = $('ex-self');
    if (!selfDone) self.addEventListener('change', () => {
      if (!self.checked) return;
      if (me() && me().role !== 'teacher') setStars(selfKey, 1);
      self.disabled = true; $('ex-msg').hidden = false; if (window.AalSound) AalSound.chime('right');
    });
    NEXT = k < c.examples.length ? { href: `${B}/${n}/ex/${k + 1}`, label: 'পরের উদাহরণ' } : { href: `${B}/${n}/practice`, label: 'অনুশীলন' };
  }

  function pagePractice(n) {
    const c = ch(n); if (!c) return pageChapters();
    WHERE = `অধ্যায় ${bn(n)} · অনুশীলন`;
    const p = prog(); const [s, m] = chStars(n);
    app.innerHTML = `<div class="wrap">${chapterCrumbs(n, 'অনুশীলন')}
      <div class="card challenge" style="margin-top:1rem">
        <div style="font-size:2rem">🏆</div>
        <h1 class="pt" style="color:#fff">${L(T('চ্যালেঞ্জ নাও!', 'Take the challenge!', 'خُذ التحدّي!'))}</h1><p>${formChip()}</p>
        ${L(T(`এই অধ্যায়ে ${c.problems.length}টি ${QW().bn}। নিজে নিজে করলে ৩টি তারা, ইঙ্গিত নিলে ২টি, ব্যাখ্যা দেখলে ১টি। সব তারা জিতে অধ্যায়ের ব্যাজ নাও!`, `There are ${c.problems.length} ${QW().en}s in this chapter. Solve alone for 3 stars, with hints for 2, after an explanation for 1. Win all the stars to earn the chapter badge!`, `في هذا الفصل ${c.problems.length} ${SID === 'math' ? 'مسائل' : 'أسئلة'}. حُلَّ وحدك لتربح 3 نجوم، ومع التلميحات نجمتين، وبعد الشرح نجمة واحدة. اربح كل النجوم لتحصل على شارة الفصل!`))}
        <p style="margin-top:.6rem;font-size:1.3rem"><span class="stars">★ ${bn(s)} / ${bn(m)}</span> ${s === m && m ? ' 🎖️ ব্যাজ জিতেছ!' : ''}</p>
      </div>
      ${practiceNote(n)}
      <div class="prob-list">${c.problems.map((q, i) => { const st = p[`${K}-${n}-p${i + 1}`] || 0; return `<a class="prob" href="#${B}/${n}/p/${i + 1}"><span class="n">${bn(i + 1)}</span><span class="q">${L(q.q)}</span><span class="stars">${starStr(st)}</span></a>`; }).join('')}</div>
    </div>`;
    const nextP = c.problems.findIndex((_, i) => !p[`${K}-${n}-p${i + 1}`]);
    NEXT = nextP >= 0 ? { href: `${B}/${n}/p/${nextP + 1}`, label: `${QW().bn} ${bn(nextP + 1)}` } : { href: `${B}/${n}/bloom`, label: 'ভাবো' };
    if (s === m && m && !sessionStorage.getItem('aal.badge.' + n)) { try { sessionStorage.setItem('aal.badge.' + n, '1'); } catch (e) {} confetti(); }
  }

  // ---------- Bloom's taxonomy questions and quizzes ----------
  // Bloom levels, with the matching level of the NCTB creative question (সৃজনশীল প্রশ্ন).
  const LV = {
    remember: { ic: '🧠', c: '#1D5FA8', name: T('মনে রাখা', 'Remember', 'التذكّر'), nctb: 'জ্ঞান' },
    understand: { ic: '💡', c: '#0B7A75', name: T('বোঝা', 'Understand', 'الفهم'), nctb: 'অনুধাবন' },
    apply: { ic: '🛠️', c: '#006A4E', name: T('প্রয়োগ', 'Apply', 'التطبيق'), nctb: 'প্রয়োগ' },
    analyze: { ic: '🔍', c: '#A86A00', name: T('বিশ্লেষণ', 'Analyse', 'التحليل'), nctb: 'উচ্চতর দক্ষতা' },
    evaluate: { ic: '⚖️', c: '#B3122A', name: T('মূল্যায়ন', 'Evaluate', 'التقييم'), nctb: 'উচ্চতর দক্ষতা' },
    create: { ic: '🎨', c: '#7A3E8E', name: T('সৃষ্টি', 'Create', 'الإبداع'), nctb: 'উচ্চতর দক্ষতা' },
  };
  const LV_KEYS = Object.keys(LV);
  // ---------- answer positions and the full chapter quiz ----------
  // A seeded random generator, so a question always shows its options in the same order.
  const rng = seed => { let h = 1779033703 ^ seed.length; for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
  const shuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Spread the correct answers evenly over the positions: within every run of 4 questions each position is used once, in random order.
  function spread(list, seed, getO, setO) {
    const r = rng(seed); let block = [];
    list.forEach(it => {
      const o = getO(it); if (!o || !Array.isArray(o.c) || o.c.length < 2 || o.k == null) return;
      if (!block.length) block = shuf([0, 1, 2, 3], r);
      const target = block.shift() % o.c.length;
      const right = o.c[o.k], others = shuf(o.c.filter((_, i) => i !== o.k), r);
      others.splice(target, 0, right);
      setO(it, others, target);
    });
  }
  function balanceKey(key) {
    [[key, (window.CHAPTERS || {})[key]]].forEach(([key, list]) => (list || []).forEach((c, n) => {
      if (!c) return;
      const specs = [];
      (c.problems || []).forEach(pr => { if (pr.a) specs.push(pr.a); (pr.steps || []).forEach(st => { if (st.a) specs.push(st.a); }); });
      spread(specs, `${key}-${n}-pr`, a => a, (a, c2, k2) => { a.c = c2; a.k = k2; });
      const A = ((window.ASSESS || {})[key] || [])[n];
      if (A && A.quiz) spread(A.quiz, `${key}-${n}-qz`, q => ({ c: q.o, k: q.k }), (q, c2, k2) => { q.o = c2; q.k = k2; });
    }));
  }
  // ---------- low bandwidth: a subject's lessons are downloaded only when a page needs them ----------
  const LOADED = {}, LOADING = {};
  function loadSubj(key) {
    if (LOADED[key]) return Promise.resolve();
    if (LOADING[key]) return LOADING[key];
    const files = (window.MANIFEST || {})[key];
    if (!files) { LOADED[key] = true; return Promise.resolve(); }
    // all files download side by side, but run in order (async = false)
    LOADING[key] = Promise.all(files.map(src => new Promise((ok, bad) => {
      const el = document.createElement('script'); el.src = src; el.async = false;
      el.onload = ok; el.onerror = () => { el.remove(); bad(new Error('load ' + src)); };
      document.head.appendChild(el);
    }))).then(() => { LOADED[key] = true; delete LOADING[key]; balanceKey(key); applyEdits(); })
      .catch(e => { delete LOADING[key]; throw e; });
    return LOADING[key];
  }
  const ensure = keys => Promise.all([...new Set(keys.filter(Boolean))].map(loadSubj));
  Object.keys(window.CHAPTERS || {}).forEach(k => { LOADED[k] = true; balanceKey(k); });
  // Every chapter quiz covers the whole chapter: key words in Bangla and English (and Arabic in the Arabic textbook only), the key points of every idea,
  // the written quiz questions, the practice questions and (in maths) the worked examples.
  const FULLQ = {};
  function chapterQuiz(n) {
    const id = `${K}-${n}`; if (FULLQ[id]) return FULLQ[id];
    const c = ch(n), a = asmt(n); if (!c) return [];
    const r = rng(id + '-full'), maxOut = Math.max(0, (c.outcomes || []).length - 1);
    const items = [];
    const mk = (q, right, wrong, lvl, out, e, keep) => { if (wrong.length < 1) return; const o = shuf([right, ...(keep ? wrong : shuf(wrong, r)).slice(0, 3)], r); items.push({ q, o, k: o.indexOf(right), lvl, out: Math.min(out, maxOut), e, ch: n }); };
    // 1. key words
    const gl = (c.gloss || []).filter(g => g && g[0] && g[1]);
    if (gl.length >= 4) gl.forEach((g, i) => {
      const others = gl.filter(x => x !== g);
      const arQ = SID === 'arabic' && g[2], e = T(`${g[0]} = ${g[1]}${arQ ? ' = ' + g[2] : ''}`, '', '');
      const kind = SID === 'arabic' ? i % 3 : i % 2;
      if (kind === 0) mk(T(`"${g[0]}" শব্দটির ইংরেজি কোনটি?`, `Which is the English for "${g[0]}"?`, `ما الكلمة الإنجليزية لـ "${g[0]}"؟`), { bn: g[1] }, others.map(x => ({ bn: x[1] })), 'remember', c.glossOut ? c.glossOut[gl.indexOf(g)] || 0 : 0, e);
      else if (kind === 1 || !g[2]) mk(T(`"${g[1]}" শব্দটির বাংলা কোনটি?`, `Which is the Bangla for "${g[1]}"?`, `ما الكلمة البنغالية لـ "${g[1]}"؟`), { bn: g[0] }, others.map(x => ({ bn: x[0] })), 'remember', c.glossOut ? c.glossOut[gl.indexOf(g)] || 0 : 0, e);
      else { const oa = others.filter(x => x[2]); if (oa.length >= 3) mk(T(`"${g[0]}" শব্দটির আরবি কোনটি?`, `Which is the Arabic for "${g[0]}" (${g[1]})?`, `ما الكلمة العربية لـ "${g[1]}"؟`), { bn: g[2] }, oa.map(x => ({ bn: x[2] })), 'remember', c.glossOut ? c.glossOut[gl.indexOf(g)] || 0 : 0, e); }
    });
    // 2. key points of every idea (subject lessons): match a scene's heading to its description
    const caps = [];
    c.concepts.forEach((cp, ci) => (cp.scenes || []).forEach(sc => { const h = sc.e.replace(EMO, '').replace(/\s+/g, ' ').trim(); caps.push({ h, t: sc.t, ci, title: cp.title }); }));
    const heads = caps.filter(x => x.h.length >= 2 && !/^[\d\s+×=:−\-.,/০-৯]+$/.test(x.h) && caps.filter(y => y.h === x.h).length === 1);
    heads.forEach(x => mk(T(`"${x.title.bn}" অংশে "${x.h}" বলতে কী বোঝায়?`, `In "${x.title.en}", what does "${enLabel(x.h)}" refer to?`, `في "${x.title.ar || ''}"، ماذا يعني "${x.h}"؟`), x.t, [...shuf(caps.filter(y => y !== x && y.ci === x.ci && y.t.bn !== x.t.bn), r), ...shuf(caps.filter(y => y.ci !== x.ci && y.t.bn !== x.t.bn), r)].map(y => y.t), 'understand', c.capOut ? c.capOut[x.ci] : x.ci, x.t, true));
    // 3. the written quiz questions
    ((a && a.quiz) || []).forEach(q => items.push({ ...q, ch: n }));
    // 4. practice questions with choices
    (c.problems || []).forEach((pr, pi) => { if (pr.a && pr.a.c && pr.a.k != null) { const st = pr.steps || []; const e = (st[st.length - 1] || {}).e || T('ধাপে ধাপে সমাধান অনুশীলন পাতায় দেখো।', 'See the step-by-step solution on the practice page.', 'انظر الحل خطوة بخطوة في صفحة التمرين.'); items.push({ q: pr.q, o: pr.a.c, k: pr.a.k, lvl: 'apply', out: c.probOut ? c.probOut[pi] : Math.min(1, maxOut), e, ch: n }); } });
    // 5. worked examples (when a chapter has at least four)
    const exs = (c.examples || []).filter(x => x.ans && x.ans.bn);
    if (exs.length >= 4) exs.forEach(x => mk(x.q, x.ans, exs.filter(y => y !== x && y.ans.bn !== x.ans.bn).map(y => y.ans), 'apply', Math.min(2, maxOut), x.ans));
    // spread the right answers over the positions once more, across the whole quiz
    spread(items, id + '-pos', q => ({ c: q.o, k: q.k }), (q, c2, k2) => { q.o = c2; q.k = k2; });
    return (FULLQ[id] = items);
  }
  const asmt = n => ((window.ASSESS || {})[K] || [])[n - 1];
  const nCh = () => (window.CHAPTERS[K] || []).length;
  const testSize = () => { let t = 0; const per = nCh() > 10 ? 2 : 3; for (let n = 1; n <= nCh(); n++) t += Math.min(per, (asmt(n) || { quiz: [] }).quiz.length); return t; };
  const myQ = () => quizzes().filter(a => a.qid.startsWith(K + '-'));
  function pageNote(n) {
    const m = META(), pg = m.pages && m.pages[n - 1]; if (!pg) return '';
    return `<span class="muted">· ${L(m.off != null ? T(`বইয়ের পৃষ্ঠা ${pg} (PDF-এর ${pg + m.off} নম্বর পাতা)`, `book page ${pg} (page ${pg + m.off} of the PDF)`, `صفحة الكتاب ${pg} (الصفحة ${pg + m.off} من ملف PDF)`) : T(`বইয়ের পৃষ্ঠা ${pg}`, `book page ${pg}`, `صفحة الكتاب ${pg}`), true)}</span>`;
  }
  function practiceNote(n) {
    const m = META(), lang = MEDIUM === 'en' && SUBJ().ev && SUBJ().ev !== SUBJ().bv ? 'en' : 'bn', own = chPdf(n, lang), pg = own ? null : m.pages && m.pages[n - 1];
    const href = own || bookUrl(lang === 'en' ? SUBJ().ev : SUBJ().bv), lbl = own ? (lang === 'en' ? '📗 Open chapter ' + n + ' of the textbook' : `📘 পাঠ্যবইয়ের অধ্যায় ${bn(n)} খোলো`) : (lang === 'en' ? '📗 Open the textbook' : '📘 বই খোলো');
    const tail = m.ans ? T(` আর উত্তর মিলিয়ে নাও বইয়ের উত্তরমালায় (পৃষ্ঠা ${m.ans})।`, ` and check them in the book's answer section (page ${m.ans}).`, ` وتحقّق من إجاباتك في قسم الإجابات في الكتاب (الصفحة ${m.ans}).`) : T(' আর শিক্ষককে দেখাও।', ' and show your teacher.', ' واعرضها على معلّمك.');
    return `<p class="note" style="margin-top:1rem">📘 ${L(T(`এখানকার প্রশ্নগুলো পাঠ্যবইয়ের অনুশীলনীর ধরনে বানানো। এরপর বইয়ের অধ্যায়ের শেষের অনুশীলনী${pg ? ` (পৃষ্ঠা ${pg} থেকে শুরু হওয়া অধ্যায়ে)` : ''} খাতায় করো,${tail.bn}`, `These questions follow the style of the textbook exercises. Next, do the exercises at the end of the book's chapter${pg ? ` (the chapter starting on page ${pg})` : ''} in your notebook${tail.en}`, `هذه الأسئلة على نمط تمارين الكتاب المدرسي. بعدها حُلَّ التمارين في نهاية فصل الكتاب${pg ? ` (الفصل الذي يبدأ في الصفحة ${pg})` : ''} في دفترك${tail.ar}`))} <a class="pill sm" href="${href}" target="_blank" rel="noopener"${lang === 'en' ? ' lang="en"' : ''}>${lbl}</a></p>`;
  }
  const lvChip = k => `<span class="lv" style="--lv:${LV[k].c}">${LV[k].ic} ${L(LV[k].name, true)}</span>`;
  const pct = (c, t) => (t ? Math.round(100 * c / t) : 0);
  const band = p => p >= 80 ? ['ok', T('আয়ত্ত হয়েছে', 'Mastered', 'متقَن')] : p >= 50 ? ['mid', T('প্রায় হয়েছে', 'Almost there', 'اقتربت')] : ['low', T('আরও অনুশীলন দরকার', 'Needs more practice', 'يحتاج إلى مزيد من التمرين')];
  const bnDate = iso => { try { return new Date(iso).toLocaleDateString(MEDIUM === 'en' ? 'en-GB' : 'bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } };
  const newCid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const QNAME = qid => qid === (K + '-test') ? T(`${SUBJ().name.bn}: সমাপনী মূল্যায়ন`, `${SUBJ().name.en}: final assessment`, `${SUBJ().name.ar || SUBJ().name.en}: التقييم الختامي`) : T(`অধ্যায় ${bn(qid.split('-q')[1])}-এর কুইজ`, `Chapter ${qid.split('-q')[1]} quiz`, `اختبار الفصل ${digits(qid.split('-q')[1], 'ar')}`);

  function pageBloom(n) {
    const c = ch(n), a = asmt(n); if (!c || !a) return pageChapters();
    WHERE = `অধ্যায় ${bn(n)} · ব্লুম প্রশ্ন`;
    app.innerHTML = `<div class="wrap">${chapterCrumbs(n, 'ব্লুম প্রশ্ন')}
      <h1 class="pt">${L(T('চিন্তার ছয় ধাপের প্রশ্ন', 'Questions on six levels of thinking', 'أسئلة على ستة مستويات من التفكير'))}</h1><p>${formChip()}</p>
      <p class="muted">${L(c.title, true)}</p>
      <div class="card" style="margin-top:1rem">
        ${L(T('ব্লুমের শ্রেণিবিন্যাস (Bloom\'s Taxonomy) চিন্তাকে ছয়টি সিঁড়িতে ভাগ করে: মনে রাখা থেকে নতুন কিছু সৃষ্টি করা পর্যন্ত। প্রতিটি প্রশ্ন বাস্তব জীবনের একটি ঘটনা থেকে নেওয়া। **আগে খাতায় নিজে উত্তর লেখো, তারপর নমুনা উত্তর মিলিয়ে দেখো।**', 'Bloom\'s Taxonomy divides thinking into six steps: from remembering up to creating something new. Each question comes from a real-life situation. **Write your own answer in your notebook first, then compare it with the sample answer.**', 'يقسّم تصنيف بلوم التفكير إلى ست درجات: من التذكّر حتى إبداع شيء جديد. كل سؤال مأخوذ من موقف في الحياة الواقعية. **اكتب إجابتك في دفترك أولًا، ثم قارنها بالإجابة النموذجية.**'))}
        <div class="stair" aria-hidden="true">${LV_KEYS.map((k, i) => `<span style="--lv:${LV[k].c};height:${1.4 + i * .55}rem">${LV[k].ic}</span>`).join('')}</div>
      </div>
      <div class="bloom-list">${a.bloom.map((b, i) => `<div class="card bq" style="--lv:${LV[b.lvl].c}">
        <div class="bq-top">${lvChip(b.lvl)}<span class="muted nctb">${L(T(`সৃজনশীল প্রশ্নের স্তর: ${LV[b.lvl].nctb}`, `Creative-question level: ${({ 'জ্ঞান': 'Knowledge', 'অনুধাবন': 'Comprehension', 'প্রয়োগ': 'Application', 'উচ্চতর দক্ষতা': 'Higher-order ability' })[LV[b.lvl].nctb] || LV[b.lvl].nctb}`, `مُسْتَوَى السُّؤَالِ الإِبْدَاعِيِّ: ${({ 'জ্ঞান': 'المَعْرِفَةُ', 'অনুধাবন': 'الفَهْمُ', 'প্রয়োগ': 'التَّطْبِيقُ', 'উচ্চতর দক্ষতা': 'المَهَارَاتُ العُلْيَا' })[LV[b.lvl].nctb] || ''}`), true)}</span></div>
        <div class="bq-q"><b>${bn(i + 1)}.</b> ${L(b.q)}</div>
        <details class="bq-a"><summary>${L(T('নমুনা উত্তর দেখো', 'See a sample answer', 'اطّلع على إجابة نموذجية'), true)}</summary><div>${L(b.a)}</div></details>
      </div>`).join('')}</div>
      <div class="teacher-box"><b class="h">শিক্ষকের জন্য:</b> প্রথম তিনটি প্রশ্ন (মনে রাখা, বোঝা, প্রয়োগ) সৃজনশীল প্রশ্নের জ্ঞান, অনুধাবন ও প্রয়োগ অংশের সাথে মেলে; শেষ তিনটি (বিশ্লেষণ, মূল্যায়ন, সৃষ্টি) উচ্চতর দক্ষতার। "সৃষ্টি" প্রশ্নের একাধিক সঠিক উত্তর হতে পারে; যুক্তি ও হিসাবের শুদ্ধতা দেখে মূল্যায়ন করুন। দলগত কাজ বা বাড়ির কাজ হিসেবে দেওয়া যায়।</div>
      <p style="margin-top:1rem"><a class="btn btn-solid" href="#${B}/${n}/quiz">🎯 ${L(T('এবার কুইজ দাও', 'Now take the quiz', 'الآن خُذ الاختبار'), true)}</a></p>
    </div>`;
    NEXT = { href: `${B}/${n}/quiz`, label: 'কুইজ' };
  }

  // Build the full Class 6 test: 3 questions from every chapter, spread over different Bloom levels.
  function buildTest() {
    const items = [];
    const per = nCh() > 10 ? 2 : 3;
    for (let n = 1; n <= nCh(); n++) {
      const a = asmt(n); if (!a) continue;
      const pool = shuffle(a.quiz.map((q, i) => ({ q, i })));
      const pickd = [], used = new Set();
      pool.forEach(x => { if (pickd.length < per && !used.has(x.q.lvl)) { pickd.push(x); used.add(x.q.lvl); } });
      pool.forEach(x => { if (pickd.length < per && !pickd.includes(x)) pickd.push(x); });
      pickd.forEach(x => items.push([n, x.i]));
    }
    return shuffle(items);
  }
  function pageQuiz(n) {
    if (n) {
      const c = ch(n), a = asmt(n); if (!c || !a) return pageChapters();
      WHERE = `অধ্যায় ${bn(n)} · কুইজ`;
      const r = runQuiz({ qid: `${K}-q${n}`, crumbs: chapterCrumbs(n, 'কুইজ'), title: T(`অধ্যায় ${bn(n)}-এর কুইজ`, `Chapter ${n} quiz`, `اختبار الفصل ${digits(n, 'ar')}`), sub: c.title, items: chapterQuiz(n), done: n < (window.CHAPTERS[K] || []).length ? { href: `${B}/${n + 1}`, label: 'পরের অধ্যায়' } : { href: `${B}/test`, label: 'সমাপনী মূল্যায়ন' } });
      const bar = app.querySelector('.qz-bar'); if (bar) bar.insertAdjacentHTML('beforebegin', chapterReport(n, false));
      return r;
    }
    WHERE = `${SUBJ().name.bn} · সম্পূর্ণ মূল্যায়ন`;
    let set = null; try { set = JSON.parse(sessionStorage.getItem('aal.test.' + K) || 'null'); } catch (e) {}
    if (!Array.isArray(set) || !set.length) { set = buildTest(); try { sessionStorage.setItem('aal.test.' + K, JSON.stringify(set)); } catch (e) {} }
    runQuiz({ qid: (K + '-test'), crumbs: crumbs([['হোম', '/home'], [SUBJ().name.bn, B], ['সম্পূর্ণ মূল্যায়ন']]), title: QNAME((K + '-test')), sub: T(`${bn(nCh())}টি অধ্যায় থেকে ${bn(set.length)}টি প্রশ্ন, চিন্তার বিভিন্ন স্তরের। প্রতিবার নতুন করে বাছাই হয়।`, `${set.length} questions from all ${nCh()} chapters, at different levels of thinking. A new set is chosen each time.`, `${digits(set.length, 'ar')} سؤالًا من فصول الكتاب كلها، على مستويات تفكير مختلفة. تُختار مجموعة جديدة في كل مرة.`), items: set.map(([n, i]) => ({ ...asmt(n).quiz[i], ch: n })), done: { href: B + '/results', label: 'আমার ফলাফল' }, onRetry: () => { try { sessionStorage.removeItem('aal.test.' + K); } catch (e) {} } });
  }

  // ---------- course-end summative exam (সমাপনী মূল্যায়ন) ----------
  // Chapter quizzes, practice and "think deeper" questions are formative (ধারাবাহিক মূল্যায়ন).
  // After all chapters, one complete exam checks every chapter's learning outcomes:
  //   ক MCQ · খ True/False · গ short answers · ঘ broad (creative) answers, on Bloom's levels.
  const FM = { mcq: 1, tf: 1, sh: 2, br: 5 };
  const formChip = () => `<span class="fa-chip">🔄 ${L(T('ধারাবাহিক মূল্যায়ন', 'Formative assessment', 'التقييم التكويني'), true)}</span>`;
  const finalKey = () => `aal.final.${K}`;
  const optT = o => (typeof o === 'object' ? o : { bn: digits(String(o), 'bn'), en: String(o), ar: digits(String(o), 'ar') });
  function tfText(q, o) {
    q = optT(q);
    const ob = optT(o), s = answerSentence(q.bn || '', (ob.bn || '').replace(/[।.?!]+$/, ''));
    const parts = String(q.bn || '').split('।').map(x => x.trim()).filter(Boolean), ctx = parts.length > 1 ? parts.slice(0, -1).join('। ') + '। ' : '';
    return T(s ? `${ctx}${s}।` : `${q.bn} → ${ob.bn}`, q.en && ob.en ? `${q.en} → ${ob.en}` : '', q.ar && ob.ar ? `${q.ar} ← ${ob.ar}` : '');
  }
  function buildFinal() {
    const N = nCh(), clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
    const nM = clamp(2 * N, 10, 30), nTF = clamp(N, 6, 10), nS = clamp(Math.ceil(N / 2), 3, 6), nB = clamp(Math.ceil(N / 4), 2, 3);
    const chs = []; for (let n = 1; n <= N; n++) if (asmt(n)) chs.push(n);
    // ক: MCQs taken chapter by chapter in turn, preferring outcomes not yet asked
    const pools = chs.map(n => ({ n, left: shuffle(asmt(n).quiz.map((_, i) => i)) })), used = new Set(), mcq = [];
    while (mcq.length < nM && pools.some(p => p.left.length)) {
      for (const p of shuffle(pools)) {
        if (mcq.length >= nM || !p.left.length) continue;
        let j = p.left.findIndex(i => !used.has(`${p.n}-${asmt(p.n).quiz[i].out}`)); if (j < 0) j = 0;
        const i = p.left.splice(j, 1)[0]; used.add(`${p.n}-${asmt(p.n).quiz[i].out}`); mcq.push([p.n, i]);
      }
    }
    // খ: true/false statements from the MCQs not used above (half true, half false), a different chapter each time first
    // a true/false statement must make sense without seeing the four options
    const NEEDS_OPTS = /সবচেয়ে|সর্বোচ্চ|সর্বনিম্ন|বেশি|কম |বড়|ছোট|সঠিক|ভুল|নয়\?|নিচের|উপরের|কোনটি বেমানান|কোনটা/;
    const NONE = o => /কোনোটিই|কোনটিই|সবগুলো|সবগুলি|উপরের সব|none of|all of/i.test(typeof o === 'object' ? `${o.bn} ${o.en || ''}` : String(o));
    const tfOk = (n, i) => { const it = asmt(n).quiz[i]; return !NEEDS_OPTS.test(it.q.bn || '') && !NONE(it.o[it.k]) && it.o.filter((x, j) => j !== it.k && !NONE(x)).length > 0; };
    const cand = shuffle(pools.flatMap(p => p.left.filter(i => tfOk(p.n, i)).map(i => [p.n, i])));
    const byCh = {}; cand.forEach(x => { (byCh[x[0]] = byCh[x[0]] || []).push(x); });
    const tf = []; let round = 0;
    while (tf.length < nTF && Object.values(byCh).some(a => a.length > round)) { shuffle(Object.keys(byCh)).forEach(n => { if (tf.length < nTF && byCh[n][round]) tf.push(byCh[n][round]); }); round++; }
    const tfItems = tf.map(([n, i], j) => { const q = asmt(n).quiz[i], truth = j % 2 === 0; const wrong = q.o.map((_, x) => x).filter(x => x !== q.k && !NONE(q.o[x])); return [n, i, truth ? q.k : wrong[Math.floor(Math.random() * wrong.length)]]; });
    // গ, ঘ: Bloom questions, lower levels for short answers and higher levels for broad answers, spread over chapters
    const bloomPick = (lv, count) => { const pool = shuffle(chs.flatMap(n => asmt(n).bloom.map((b, i) => [n, i]).filter(([n, i]) => lv.includes(asmt(n).bloom[i].lvl)))); const out = [], seen = new Set(); pool.forEach(x => { if (out.length < count && !seen.has(x[0])) { out.push(x); seen.add(x[0]); } }); pool.forEach(x => { if (out.length < count && !out.includes(x)) out.push(x); }); return out.sort((a, b) => a[0] - b[0]); };
    return { mcq, tf: shuffle(tfItems), sh: bloomPick(['remember', 'understand', 'apply'], nS), br: bloomPick(['analyze', 'evaluate', 'create'], nB) };
  }
  function pageFinal() {
    const S = SUBJ(), N = nCh();
    WHERE = `${S.name.bn} · সমাপনী মূল্যায়ন`;
    const head = `${crumbs([['হোম', '/home'], [S.name.bn, B], ['সমাপনী মূল্যায়ন']])}
      <h1 class="pt">🏁 ${L(T(`${S.name.bn}: সমাপনী মূল্যায়ন`, `${S.name.en}: final (summative) assessment`, `${S.name.ar || S.name.en}: التقييم الختامي`))}</h1>`;
    // open only after every chapter's quiz (the formative part) is done; teachers may always look
    const doneQ = n => quizzes().some(a => a.qid === `${K}-q${n}`);
    const left = []; for (let n = 1; n <= N; n++) if (!doneQ(n)) left.push(n);
    const teacher = me() && me().role === 'teacher';
    let st = LS.get(finalKey(), null);
    if (left.length && !teacher && !st) {
      app.innerHTML = `<div class="wrap">${head}
        <div class="card lock-card"><p style="font-size:1.6rem">🔒</p>
          <p><b>${L(T('সব অধ্যায় শেষ হলে সমাপনী মূল্যায়ন খুলবে।', 'The final assessment opens once all chapters are done.', 'يُفتح التقييم الختامي بعد إنهاء جميع الفصول.'), true)}</b></p>
          <p class="muted" style="margin-top:.4rem">${L(T(`প্রতিটি অধ্যায়ের কুইজ (ধারাবাহিক মূল্যায়ন) দিলে এটি খুলবে। শেষ হয়েছে: ${bn(N - left.length)}/${bn(N)}টি অধ্যায়।`, `It opens when you have taken every chapter's quiz (formative assessment). Done: ${N - left.length}/${N} chapters.`, `يُفتح بعد أداء اختبار كل فصل. المنجز: ${digits(N - left.length, 'ar')}/${digits(N, 'ar')}.`), true)}</p>
          <div class="lock-list">${left.map(n => `<a class="btn btn-quiet" href="#${B}/${n}/quiz">অধ্যায় ${bn(n)}-এর কুইজ →</a>`).join('')}</div></div></div>`;
      NEXT = { href: `${B}/${left[0]}/quiz`, label: `অধ্যায় ${bn(left[0])}-এর কুইজ` };
      return;
    }
    if (!st || !st.set || st.v !== 1) st = { v: 1, set: buildFinal(), a: { mcq: [], tf: [], sh: [], br: [] }, self: { sh: [], br: [] }, phase: 'answer', t0: Date.now() };
    const save = () => LS.set(finalKey(), st);
    save();
    const X = st.set, A = st.a;
    const total = X.mcq.length * FM.mcq + X.tf.length * FM.tf + X.sh.length * FM.sh + X.br.length * FM.br;
    const mins = Math.round(X.mcq.length * 1 + X.tf.length * 0.5 + X.sh.length * 3 + X.br.length * 10);
    const secHead = (letter, t, each, count) => `<h2 class="st exam-sec">${letter}. ${L(t, true)} <span class="muted">(${bn(count)}টি × ${bn(each)} = ${bn(count * each)} নম্বর)</span></h2>`;
    const reviewing = st.phase !== 'answer';
    const q = (n, i) => asmt(n).quiz[i], b = (n, i) => asmt(n).bloom[i];
    app.innerHTML = `<div class="wrap">${head}
      ${teacher && left.length ? `<p class="note">👩‍🏫 শিক্ষক হিসেবে দেখছেন: শিক্ষার্থীদের জন্য এটি সব অধ্যায়ের কুইজ শেষ হলে খুলবে।</p>` : ''}
      <div class="card exam-intro">
        <p>${L(T('এই পরীক্ষা পুরো কোর্সের শিখনফল অর্জিত হয়েছে কিনা যাচাই করে। অধ্যায়ের কুইজ, অনুশীলন আর "ভাবো" প্রশ্নগুলো ছিল ধারাবাহিক মূল্যায়ন; এটি সামষ্টিক মূল্যায়ন।', 'This test checks whether the learning outcomes of the whole course have been achieved. The chapter quizzes, practice and "think deeper" questions were formative; this one is summative.', 'يتحقّق هذا الاختبار من تحقّق نواتج التعلّم للمقرّر كله. كانت اختبارات الفصول تكوينية؛ وهذا تقييم ختامي.'), true)}</p>
        <table class="exam-tab"><tr><th>বিভাগ</th><th>প্রশ্ন</th><th>নম্বর</th></tr>
          <tr><td>ক. বহুনির্বাচনি (MCQ)</td><td>${bn(X.mcq.length)}</td><td>${bn(X.mcq.length * FM.mcq)}</td></tr>
          <tr><td>খ. সত্য/মিথ্যা</td><td>${bn(X.tf.length)}</td><td>${bn(X.tf.length * FM.tf)}</td></tr>
          <tr><td>গ. সংক্ষিপ্ত উত্তর</td><td>${bn(X.sh.length)}</td><td>${bn(X.sh.length * FM.sh)}</td></tr>
          <tr><td>ঘ. রচনামূলক (সৃজনশীল)</td><td>${bn(X.br.length)}</td><td>${bn(X.br.length * FM.br)}</td></tr>
          <tr class="tot"><td>মোট</td><td>${bn(X.mcq.length + X.tf.length + X.sh.length + X.br.length)}</td><td>${bn(total)}</td></tr></table>
        <p class="muted">⏱️ সম্ভাব্য সময়: প্রায় ${bn(mins)} মিনিট। ${bn(N)}টি অধ্যায়ের সব শিখনফল থেকে প্রশ্ন বাছাই করা হয়েছে। উত্তর লিখতে লিখতে উঠে গেলেও এই ফোনে সংরক্ষিত থাকবে।</p>
      </div>
      ${secHead('ক', T('বহুনির্বাচনি প্রশ্ন', 'Multiple-choice questions', 'أسئلة الاختيار من متعدد'), FM.mcq, X.mcq.length)}
      <ol class="qz-list">${X.mcq.map(([n, i], j) => { const it = q(n, i); return `<li class="card qz${reviewing ? (A.mcq[j] === it.k ? ' good' : ' bad') : ''}" id="em${j}">
        <div class="qz-top"><span class="qz-n">${bn(j + 1)}</span>${lvChip(it.lvl)}<span class="muted" style="font-size:.85rem">অধ্যায় ${bn(n)}</span></div>
        <div class="qz-q">${L(it.q)}</div>
        <div class="qz-opts" role="radiogroup">${it.o.map((x, k) => `<button type="button" class="opt${A.mcq[j] === k ? ' sel' : ''}${reviewing && k === it.k ? ' right' : ''}${reviewing && A.mcq[j] === k && k !== it.k ? ' wrong' : ''}" role="radio" aria-checked="${A.mcq[j] === k}" data-mcq="${j}" data-o="${k}"${reviewing ? ' disabled' : ''}>${L(x, true)}</button>`).join('')}</div>
        ${reviewing && it.e ? `<div class="fb ${A.mcq[j] === it.k ? 'ok' : 'no'}">${L(it.e, true)}</div>` : ''}</li>`; }).join('')}</ol>
      ${secHead('খ', T('সত্য না মিথ্যা?', 'True or false?', 'صواب أم خطأ؟'), FM.tf, X.tf.length)}
      <p class="muted">${L(T('প্রতিটি বাক্য (বা প্রশ্ন → উত্তর) পড়ো। ঠিক হলে "সত্য", ভুল হলে "মিথ্যা" বেছে নাও।', 'Read each statement (or question → answer). Choose "True" if it is right, "False" if it is wrong.', 'اقرأ كل عبارة. اختر "صواب" إن كانت صحيحة و"خطأ" إن كانت خاطئة.'), true)}</p>
      <ol class="qz-list">${X.tf.map(([n, i, o], j) => { const it = q(n, i), truth = o === it.k, ok = A.tf[j] === truth; return `<li class="card qz${reviewing ? (ok ? ' good' : ' bad') : ''}" id="et${j}">
        <div class="qz-top"><span class="qz-n">${bn(j + 1)}</span><span class="muted" style="font-size:.85rem">অধ্যায় ${bn(n)}</span></div>
        <div class="qz-q">${L(tfText(it.q, it.o[o]))}</div>
        <div class="qz-opts tf-opts">${[true, false].map(v => `<button type="button" class="opt${A.tf[j] === v ? ' sel' : ''}${reviewing && v === truth ? ' right' : ''}${reviewing && A.tf[j] === v && v !== truth ? ' wrong' : ''}" data-tf="${j}" data-v="${v}"${reviewing ? ' disabled' : ''}>${v ? '✓ ' + L(T('সত্য', 'True', 'صواب'), true) : '✗ ' + L(T('মিথ্যা', 'False', 'خطأ'), true)}</button>`).join('')}</div>
        ${reviewing && !truth ? `<div class="fb no">${L(T('সঠিক উত্তর:', 'Correct answer:', 'الإجابة الصحيحة:'), true)} ${L(optT(it.o[it.k]), true)}</div>` : ''}</li>`; }).join('')}</ol>
      ${secHead('গ', T('সংক্ষিপ্ত উত্তর প্রশ্ন', 'Short-answer questions', 'أسئلة ذات إجابة قصيرة'), FM.sh, X.sh.length)}
      ${X.sh.map(([n, i], j) => writeBox('sh', j, n, b(n, i), 3)).join('')}
      ${secHead('ঘ', T('রচনামূলক (সৃজনশীল) প্রশ্ন', 'Broad (creative) questions', 'أسئلة مقالية (إبداعية)'), FM.br, X.br.length)}
      ${X.br.map(([n, i], j) => writeBox('br', j, n, b(n, i), 7)).join('')}
      <p class="err" id="ex-err" role="alert"></p>
      <p id="ex-actions">${st.phase === 'answer' ? `<button class="btn btn-solid btn-lg" id="ex-submit" type="button">✅ ${L(T('জমা দাও', 'Submit', 'إرسال'), true)}</button>`
        : `<button class="btn btn-solid btn-lg" id="ex-finish" type="button">📊 ${L(T('ফলাফল দেখো', 'See my result', 'اعرض نتيجتي'), true)}</button>`}</p>
      <div id="ex-result"></div>
    </div>`;
    function writeBox(kind, j, n, it, rows) {
      const mark = st.self[kind][j], max = FM[kind];
      const scale = kind === 'sh' ? [[2, 'পূর্ণ উত্তর'], [1, 'আংশিক'], [0, 'হয়নি']] : [[5, 'পূর্ণ ও যুক্তিসহ'], [3, 'বেশিরভাগ ঠিক'], [1, 'কিছুটা'], [0, 'হয়নি']];
      return `<div class="card qz write" id="ew-${kind}${j}">
        <div class="qz-top"><span class="qz-n">${bn(j + 1)}</span>${lvChip(it.lvl)}<span class="muted" style="font-size:.85rem">অধ্যায় ${bn(n)} · ${bn(max)} নম্বর</span></div>
        <div class="qz-q">${L(it.q)}</div>
        ${reviewing ? `<div class="ans"><b>তোমার উত্তর:</b><br>${A[kind][j] ? esc(A[kind][j]).replace(/\n/g, '<br>') : '<span class="muted">(কিছু লেখা হয়নি)</span>'}</div>
            <div class="sample"><b>📗 ${L(T('নমুনা উত্তর', 'Sample answer', 'إجابة نموذجية'), true)}:</b> ${L(it.a)}</div>
            <div class="self" role="radiogroup" aria-label="নিজের নম্বর"><span>নমুনার সঙ্গে মিলিয়ে নিজের নম্বর দাও:</span> ${scale.map(([v, lab]) => `<button type="button" class="chip-b${mark === v ? ' on' : ''}" data-self="${kind}" data-j="${j}" data-v="${v}"${st.phase === 'done' ? ' disabled' : ''}>${lab} (${bn(v)})</button>`).join('')}</div>`
          : `<label class="sr" for="w-${kind}${j}">উত্তর</label><textarea class="in" id="w-${kind}${j}" rows="${rows}" data-w="${kind}" data-j="${j}" placeholder="এখানে উত্তর লেখো (বা খাতায় লিখে মূল কথাগুলো এখানে লেখো)">${esc(A[kind][j] || '')}</textarea>`}
      </div>`;
    }
    if (st.phase === 'answer') {
      app.querySelectorAll('[data-mcq]').forEach(btn => btn.addEventListener('click', () => {
        const j = +btn.dataset.mcq; A.mcq[j] = +btn.dataset.o; save();
        btn.parentNode.querySelectorAll('.opt').forEach(x => { const on = x === btn; x.classList.toggle('sel', on); x.setAttribute('aria-checked', on); });
        $('em' + j).classList.remove('miss');
      }));
      app.querySelectorAll('[data-tf]').forEach(btn => btn.addEventListener('click', () => {
        const j = +btn.dataset.tf; A.tf[j] = btn.dataset.v === 'true'; save();
        btn.parentNode.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === btn));
        $('et' + j).classList.remove('miss');
      }));
      app.querySelectorAll('[data-w]').forEach(t => t.addEventListener('input', () => { A[t.dataset.w][+t.dataset.j] = t.value; save(); }));
      let warned = false;
      $('ex-submit').addEventListener('click', () => {
        const miss = [...X.mcq.map((_, j) => A.mcq[j] == null ? 'em' + j : null), ...X.tf.map((_, j) => A.tf[j] == null ? 'et' + j : null)].filter(Boolean);
        const blank = [...X.sh.map((_, j) => (A.sh[j] || '').trim() ? null : 'ew-sh' + j), ...X.br.map((_, j) => (A.br[j] || '').trim() ? null : 'ew-br' + j)].filter(Boolean);
        if ((miss.length || blank.length) && !warned) {
          warned = true; [...miss, ...blank].forEach(id => $(id).classList.add('miss'));
          $('ex-err').textContent = `${bn(miss.length + blank.length)}টি প্রশ্নের উত্তর বাকি (লাল দাগ দেওয়া)। তবু জমা দিতে চাইলে আবার "জমা দাও" চাপো।`;
          $([...miss, ...blank][0]).scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
        }
        st.phase = 'mark'; save(); if (window.AalSound) AalSound.chime('done');
        render(); setTimeout(() => { const f = app.querySelector('.write'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300);
      });
      return;
    }
    app.querySelectorAll('[data-self]').forEach(btn => btn.addEventListener('click', () => {
      st.self[btn.dataset.self][+btn.dataset.j] = +btn.dataset.v; save();
      btn.parentNode.querySelectorAll('.chip-b').forEach(x => x.classList.toggle('on', x === btn));
      $('ew-' + btn.dataset.self + btn.dataset.j).classList.remove('miss');
    }));
    const finish = () => {
      const lvl = {}, out = {}, add = (o, k, got, max) => { o[k] = [(o[k] || [0, 0])[0] + got, (o[k] || [0, 0])[1] + max]; };
      const part = { mcq: 0, tf: 0, sh: 0, br: 0 };
      X.mcq.forEach(([n, i], j) => { const it = q(n, i), got = A.mcq[j] === it.k ? FM.mcq : 0; part.mcq += got; add(lvl, it.lvl, got, FM.mcq); add(out, `${n}-${it.out}`, got, FM.mcq); });
      X.tf.forEach(([n, i, o], j) => { const it = q(n, i), got = A.tf[j] === (o === it.k) ? FM.tf : 0; part.tf += got; add(lvl, it.lvl, got, FM.tf); add(out, `${n}-${it.out}`, got, FM.tf); });
      ['sh', 'br'].forEach(kd => X[kd].forEach(([n, i], j) => { const it = b(n, i), got = st.self[kd][j] || 0; part[kd] += got; add(lvl, it.lvl, got, FM[kd]); }));
      const score = part.mcq + part.tf + part.sh + part.br;
      const att = st.att || { cid: newCid(), qid: K + '-test', score, total, lvl, out, secs: Math.min(36000, Math.round((Date.now() - st.t0) / 1000)), at: new Date().toISOString() };
      if (!st.att) { st.att = att; st.part = part; st.phase = 'done'; save(); saveAttempt(att); if (window.AalSound) AalSound.chime(pct(score, total) >= 50 ? 'win' : 'try'); }
      const P = st.part, row = (lab, got, max) => `<tr><td>${lab}</td><td>${bn(got)}/${bn(max)}</td></tr>`;
      $('ex-actions').innerHTML = '';
      $('ex-result').innerHTML = `<h2 class="st">📊 ${L(T('সমাপনী মূল্যায়নের ফলাফল', 'Final assessment result', 'نتيجة التقييم الختامي'))}</h2>
        ${reportHTML(st.att)}
        <div class="card"><table class="exam-tab">${row('ক. বহুনির্বাচনি', P.mcq, X.mcq.length * FM.mcq)}${row('খ. সত্য/মিথ্যা', P.tf, X.tf.length * FM.tf)}${row('গ. সংক্ষিপ্ত উত্তর (নিজে মূল্যায়িত)', P.sh, X.sh.length * FM.sh)}${row('ঘ. রচনামূলক (নিজে মূল্যায়িত)', P.br, X.br.length * FM.br)}<tr class="tot"><td>মোট</td><td>${bn(st.att.score)}/${bn(total)}</td></tr></table>
          <p class="muted" style="margin-top:.5rem">শিখনফলের হিসাব ক ও খ বিভাগ থেকে; গ ও ঘ বিভাগের নম্বর তুমি নিজে নমুনা উত্তরের সঙ্গে মিলিয়ে দিয়েছ। শিক্ষককে উত্তরগুলো দেখাতে পারো।</p></div>
        <p style="margin-top:1rem;display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn btn-solid" href="#${B}/results">${L(T('আমার সব ফলাফল', 'All my results', 'كل نتائجي'), true)} →</a><button class="btn btn-quiet" id="ex-again" type="button">🔁 ${L(T('নতুন প্রশ্নে আবার দাও', 'Take it again with new questions', 'أعِد الاختبار بأسئلة جديدة'), true)}</button></p>`;
      $('ex-again').addEventListener('click', () => { LS.set(finalKey(), null); render(); window.scrollTo(0, 0); });
    };
    $('ex-finish') && $('ex-finish').addEventListener('click', () => {
      const miss = [...X.sh.map((_, j) => st.self.sh[j] == null ? 'ew-sh' + j : null), ...X.br.map((_, j) => st.self.br[j] == null ? 'ew-br' + j : null)].filter(Boolean);
      if (miss.length) { miss.forEach(id => $(id).classList.add('miss')); $('ex-err').textContent = 'গ ও ঘ বিভাগের প্রতিটি উত্তরে নমুনার সঙ্গে মিলিয়ে নিজের নম্বর দাও (লাল দাগ দেওয়া)।'; $(miss[0]).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      finish(); $('ex-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    if (st.phase === 'done') finish();
    NEXT = { href: `${B}/results`, label: 'আমার ফলাফল' };
  }

  function runQuiz(o) {
    const ans = new Array(o.items.length).fill(null);
    const t0 = Date.now(); let warned = false;
    app.innerHTML = `<div class="wrap">${o.crumbs}
      <h1 class="pt">🎯 ${L(o.title)}</h1>${o.qid !== (K + '-test') ? `<p>${formChip()}</p>` : ''}
      <p class="muted">${L(o.sub, true)} ${window.AalSound ? AalSound.button() : ''}</p>
      <div class="card note" style="margin-top:1rem">${L(T('প্রতিটি প্রশ্নের একটি উত্তর বেছে নাও। খাতা-কলম ব্যবহার করো। সব শেষে "জমা দাও" চাপলে ফলাফল, ভুলের ব্যাখ্যা আর কোন শিখনফল আয়ত্ত হয়েছে তা দেখতে পাবে।', 'Choose one answer for each question. Use pen and paper. When you press "Submit" at the end, you will see your score, explanations and which learning outcomes you have mastered.', 'اختر إجابة واحدة لكل سؤال. استعمل الورقة والقلم. عند الضغط على "إرسال" في النهاية سترى نتيجتك والشرح ونواتج التعلّم التي أتقنتها.'))}</div>
      <div class="qz-bar"><span id="qz-count"></span><span class="meter"><i id="qz-meter"></i></span></div>
      <ol class="qz-list">${o.items.map((q, i) => `<li class="card qz" id="qz${i}">
        <div class="qz-top"><span class="qz-n">${NUM(i + 1)}</span>${lvChip(q.lvl)}${o.qid === (K + '-test') ? `<span class="muted" style="font-size:.85rem">অধ্যায় ${bn(q.ch)}</span>` : ''}</div>
        <div class="qz-q">${L(q.q)}</div>
        <div class="qz-opts" role="radiogroup">${q.o.map((x, j) => `<button type="button" class="opt" role="radio" aria-checked="false" data-q="${i}" data-o="${j}">${L(x, true)}</button>`).join('')}</div>
      </li>`).join('')}</ol>
      <p class="err" id="qz-err"></p>
      <p><button class="btn btn-solid btn-lg" id="qz-go">✅ ${L(T('জমা দাও', 'Submit', 'إرسال'), true)}</button></p>
    </div>`;
    const upd = () => { const d = ans.filter(x => x !== null).length; $('qz-count').textContent = MEDIUM === 'en' ? `${d}/${ans.length} answered` : `${bn(d)}/${bn(ans.length)} উত্তর দেওয়া হয়েছে`; $('qz-meter').style.width = pct(d, ans.length) + '%'; };
    upd();
    // Chapter quizzes answer at once, with a sound: a bright ding for right, a soft low buzz for wrong.
    // The full assessment test keeps its answers hidden until "Submit".
    const instant = o.qid !== (K + '-test'), SND = window.AalSound;
    if (SND) SND.wire(app);
    app.querySelectorAll('.qz-opts .opt').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.q;
      if (instant && ans[i] !== null) return;
      ans[i] = +b.dataset.o;
      b.parentNode.querySelectorAll('.opt').forEach(x => { const on = x === b; x.classList.toggle('sel', on); x.setAttribute('aria-checked', on); });
      if (instant) {
        const ok = ans[i] === o.items[i].k;
        b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) { const r = b.parentNode.querySelector(`[data-o="${o.items[i].k}"]`); if (r) r.classList.add('right'); }
        b.parentNode.querySelectorAll('.opt').forEach(x => { x.disabled = true; });
        $('qz' + i).classList.add(ok ? 'good' : 'bad');
        const fb = document.createElement('div'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
        fb.innerHTML = (ok ? '✓ ' + L(T('সঠিক!', 'Correct!', 'صحيح!'), true) : '✗ ' + L(T('হয়নি। সঠিক উত্তরটি সবুজ রঙে দেখানো হলো।', 'Not quite. The right answer is shown in green.', 'ليس تمامًا. الإجابة الصحيحة باللون الأخضر.'), true)) + (o.items[i].e ? `<div class="muted" style="margin-top:.3rem">💡 ${L(o.items[i].e, true)}</div>` : '');
        b.parentNode.after(fb);
        if (SND) SND.chime(ok ? 'right' : 'wrong');
      }
      $('qz' + i).classList.remove('miss'); upd(); warned = false; $('qz-err').textContent = '';
    }));
    $('qz-go').addEventListener('click', () => {
      const left = ans.map((x, i) => (x === null ? i : -1)).filter(i => i >= 0);
      if (left.length && !warned) {
        warned = true; left.forEach(i => $('qz' + i).classList.add('miss'));
        $('qz-err').textContent = `${bn(left.length)}টি প্রশ্নের উত্তর বাকি (লাল দাগ দেওয়া)। তবু জমা দিতে চাইলে আবার "জমা দাও" চাপো; বাকিগুলো ভুল ধরা হবে।`;
        $('qz' + left[0]).scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      const lvl = {}, out = {}; let score = 0;
      o.items.forEach((q, i) => {
        const ok = ans[i] === q.k; if (ok) score++;
        const ok1 = ok ? 1 : 0, ok2 = `${q.ch}-${q.out}`;
        lvl[q.lvl] = [(lvl[q.lvl] || [0, 0])[0] + ok1, (lvl[q.lvl] || [0, 0])[1] + 1];
        out[ok2] = [(out[ok2] || [0, 0])[0] + ok1, (out[ok2] || [0, 0])[1] + 1];
      });
      const qkey = t => { let h = 0; for (const ch of String(t || '')) h = (h * 31 + ch.codePointAt(0)) >>> 0; return 'q' + h.toString(36); };
      const wq = o.items.map((q, i) => ans[i] === q.k ? null : [qkey(q.q.bn), String(q.q.bn || '').replace(/\s+/g, ' ').slice(0, 110)]).filter(Boolean).slice(0, 40);
      const att = { wq, cid: newCid(), qid: o.qid, score, total: o.items.length, lvl, out, secs: Math.round((Date.now() - t0) / 1000), at: new Date().toISOString() };
      saveAttempt(att);
      if (window.AalSound) AalSound.chime(pct(score, o.items.length) >= 50 ? 'win' : 'try');
      showResult(o, att, ans);
    });
    NEXT = o.done;
  }

  // The chapter's learning and progress, shown in its assessment (before the quiz, folded; after it, open)
  function chapterReport(n, open) {
    const c = ch(n); if (!c) return '';
    const en = MEDIUM === 'en', X = (b, e) => en ? e : b, ps = chapterParts(n), done = ps.filter(p => p.done).length, PX = bookPages(n);
    const [s, m] = chStars(n), last = quizzes().filter(a => a.qid === `${K}-q${n}`)[0];
    let qa = 0, qok = 0, qt = 0;
    if (PX) { const A = LS.get('aal.pq', {}), OK = LS.get('aal.pqok', {}); PX.forEach((x, i) => { const k = `${K}-${n}-${i + 1}`; qt += x.q.length; if ((A[k] || 0) >= x.q.length) { qa += x.q.length; qok += OK[k] || 0; } }); }
    const tile = (ic, lab, val, sub) => `<div class="rp-t"><span class="ic">${ic}</span><small>${lab}</small><b>${val}</b>${sub ? `<em>${sub}</em>` : ''}</div>`;
    const left = ps.map((p, i) => ({ p, i })).filter(x => !x.p.done);
    return `<details class="card rp"${open ? ' open' : ''}><summary>📊 ${X(`অধ্যায় ${bn(n)}-এ তোমার শিখন ও অগ্রগতি`, `Your learning and progress in chapter ${n}`)}</summary>
      <div class="rp-tiles">
        ${tile('📚', X('পাঠ শেখা হয়েছে', 'Lessons learnt'), X(`${bn(done)}/${bn(ps.length)}`, `${done}/${ps.length}`), `<span class="meter"><i style="width:${Math.round(100 * done / ps.length)}%"></i></span>`)}
        ${PX ? tile('✅', X('"বুঝেছ কি?" সঠিক', '"Did you get it?" right'), X(`${bn(qok)}/${bn(qa)}`, `${qok}/${qa}`), qa < qt ? X(`${bn(qt - qa)}টি প্রশ্ন বাকি`, `${qt - qa} questions left`) : '') : ''}
        ${tile('🏆', X('অনুশীলনের তারা', 'Practice stars'), `★ ${X(`${bn(s)}/${bn(m)}`, `${s}/${m}`)}`, s === m && m ? X('🏅 অধ্যায়ের ব্যাজ পেয়েছ', '🏅 Chapter badge earned') : '')}
        ${tile('🎯', X('অধ্যায়ের কুইজ', 'Chapter quiz'), last ? X(`${bn(last.score)}/${bn(last.total)}`, `${last.score}/${last.total}`) : X('এখনো দাওনি', 'Not taken yet'), last ? X(`${bn(pct(last.score, last.total))}%`, `${pct(last.score, last.total)}%`) : '')}
      </div>
      <div class="rp-list">${ps.map((p, i) => `<a href="#${p.href}" class="${p.done ? 'ok' : 'left'}"><span>${p.done ? '✓' : '○'}</span>${X(`পাঠ ${bn(i + 1)}`, `Lesson ${i + 1}`)} · ${esc(`${p.k ? L1(p.k) + ': ' : ''}${L1(p.t)}`)}</a>`).join('')}</div>
      <p class="muted" style="margin:.7rem 0 0">${left.length ? X(`বাকি ${bn(left.length)}টি পাঠ (○) শেষ করলে অধ্যায়টি পুরো শেখা হবে। পাঠের নামে চাপ দিলে সেখানে যাবে।`, `Finish the ${left.length} lessons marked ○ to complete the chapter. Tap a lesson to go there.`) : X('দারুণ! এই অধ্যায়ের সব পাঠ শেখা হয়েছে।', 'Well done! Every lesson of this chapter is learnt.')}</p>
    </details>`;
  }

  // Shared report: score, Bloom-level profile, learning outcomes and a review of every question.
  function reportHTML(att) {
    const p = pct(att.score, att.total), [bc, bt] = band(p);
    const lvRows = LV_KEYS.filter(k => att.lvl[k]).map(k => { const [c, t] = att.lvl[k]; return `<div class="lvrow">${lvChip(k)}<span class="meter"><i style="width:${pct(c, t)}%;background:${LV[k].c}"></i></span><b>${bn(c)}/${bn(t)}</b></div>`; }).join('');
    const outRows = Object.entries(att.out).sort().map(([key, [c, t]]) => {
      const [n, oi] = key.split('-').map(Number); const oc = ch(n) && ch(n).outcomes[oi]; if (!oc) return '';
      const [cl, lab] = band(pct(c, t));
      return `<li class="outrow ${cl}"><span class="tag">${L(lab, true)}</span> <span class="muted">অধ্যায় ${bn(n)} · ${bn(c)}/${bn(t)}</span><div>${L(oc)}</div>${cl !== 'ok' ? `<a href="#${B}/${n}/learn/1">📖 ${L(T('আবার শিখি', 'Learn it again', 'لنتعلّمه مرة أخرى'), true)}</a>` : ''}</li>`;
    }).join('');
    return `<div class="card res-top ${bc}"><div class="big">${bn(att.score)}/${bn(att.total)}</div><div><b style="font-size:1.3rem">${bn(p)}%</b> · ${L(bt, true)}<p class="muted" style="margin-top:.2rem">⏱️ ${bn(Math.floor(att.secs / 60))} মিনিট ${bn(att.secs % 60)} সেকেন্ড · ${bnDate(att.at)}</p></div></div>
      <h2 class="st">${L(T('চিন্তার স্তর অনুযায়ী (ব্লুম)', 'By level of thinking (Bloom)', 'حسب مستوى التفكير (بلوم)'))}</h2><div class="card">${lvRows}</div>
      <h2 class="st">${L(T('শিখনফল অনুযায়ী', 'By learning outcome', 'حسب نواتج التعلّم'))}</h2><ul class="outs">${outRows}</ul>`;
  }
  function showResult(o, att, ans) {
    const p = pct(att.score, att.total);
    const msg = p >= 80 ? T('চমৎকার! তুমি এই অংশের শিখনফল অর্জন করেছ।', 'Excellent! You have achieved these learning outcomes.', 'ممتاز! لقد حقّقت نواتج التعلّم هذه.') : p >= 50 ? T('ভালো করেছ! নিচে দেখো কোন অংশে আরেকটু অনুশীলন দরকার।', 'Well done! See below which parts need a little more practice.', 'أحسنت! انظر أدناه أيّ الأجزاء تحتاج إلى مزيد من التمرين.') : T('চিন্তা নেই, শেখা মানেই চেষ্টা। নিচের "আবার শিখি" দেখে আবার চেষ্টা করো।', 'Don\'t worry, learning means trying. Use "Learn it again" below, then try once more.', 'لا تقلق، التعلّم يعني المحاولة. استعمل "لنتعلّمه مرة أخرى" أدناه، ثم حاول مجددًا.');
    app.innerHTML = `<div class="wrap">${o.crumbs}
      <h1 class="pt">${p >= 80 ? '🏅' : p >= 50 ? '👍' : '🌱'} ${L(T('তোমার ফলাফল', 'Your result', 'نتيجتك'))}</h1>
      <p style="margin:.3rem 0 1rem">${L(msg)}</p>
      ${reportHTML(att)}
      ${/-q\d+$/.test(o.qid) ? chapterReport(+o.qid.match(/-q(\d+)$/)[1], true) : ''}
      <h2 class="st">${L(T('প্রশ্ন ও ব্যাখ্যা', 'Questions and explanations', 'الأسئلة والشرح'))}</h2>
      <ol class="qz-list">${o.items.map((q, i) => { const ok = ans[i] === q.k; return `<li class="card qz ${ok ? 'good' : 'bad'}">
        <div class="qz-top"><span class="qz-n">${ok ? '✓' : '✗'}</span>${lvChip(q.lvl)}</div>
        <div class="qz-q">${L(q.q)}</div>
        <p style="margin-top:.4rem">${ans[i] === null ? '<span class="muted">উত্তর দেওয়া হয়নি</span>' : `তোমার উত্তর: ${L(q.o[ans[i]], true)}`}${ok ? '' : `<br>সঠিক উত্তর: <b>${L(q.o[q.k], true)}</b>`}</p>
        <div class="hint explain">👩‍🏫 ${L(q.e)}</div></li>`; }).join('')}</ol>
      <p style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem"><button class="btn btn-solid" id="qz-again">🔁 ${L(T('আবার দাও', 'Try again', 'حاول مجددًا'), true)}</button><a class="btn btn-quiet" href="#${B}/results">📊 ${L(T('আমার সব ফলাফল', 'All my results', 'كل نتائجي'), true)}</a></p>
    </div>`;
    window.scrollTo(0, 0);
    $('qz-again').addEventListener('click', () => { if (o.onRetry) o.onRetry(); render(); });
    if (p >= 80) confetti();
  }

  function pageResults() {
    WHERE = `${SUBJ().name.bn} · আমার ফলাফল`;
    const all = myQ();
    const latest = {}; all.forEach(a => { if (!latest[a.qid] || latest[a.qid].at < a.at) latest[a.qid] = a; });
    const best = {}; all.forEach(a => { const p = pct(a.score, a.total); if (!best[a.qid] || best[a.qid] < p) best[a.qid] = p; });
    // Profile across each quiz's latest attempt, so old mistakes that were later fixed don't count.
    const lvl = {}, out = {};
    Object.values(latest).forEach(a => {
      Object.entries(a.lvl).forEach(([k, [c, t]]) => { lvl[k] = [(lvl[k] || [0, 0])[0] + c, (lvl[k] || [0, 0])[1] + t]; });
      Object.entries(a.out).forEach(([k, [c, t]]) => { out[k] = [(out[k] || [0, 0])[0] + c, (out[k] || [0, 0])[1] + t]; });
    });
    const weak = Object.entries(out).filter(([, [c, t]]) => pct(c, t) < 80).sort();
    const chRows = (window.CHAPTERS[K] || []).map((c, i) => { const q = `${K}-q${i + 1}`, n = all.filter(a => a.qid === q).length; return `<tr><td><a href="#${B}/${i + 1}/quiz">${MEDIUM === 'en' ? `Chapter ${i + 1}: ${esc(c.title.en || c.title.bn)}` : `অধ্যায় ${bn(i + 1)}: ${esc(c.title.bn)}`}</a></td><td>${n ? `<b>${bn(best[q])}%</b>` : '<span class="muted">দেওয়া হয়নি</span>'}</td><td>${bn(n)}</td></tr>`; }).join('');
    app.innerHTML = `<div class="wrap">${crumbs([['হোম', '/home'], [SUBJ().name.bn, B], ['আমার ফলাফল']])}
      <h1 class="pt">📊 ${L(T('আমার ফলাফল', 'My results', 'نتائجي'))}</h1>
      <p class="muted">${L(T('তোমার কুইজ ও মূল্যায়ন পরীক্ষার ফলাফল অনলাইনে সংরক্ষিত থাকে; যেকোনো ডিভাইসে লগ ইন করে দেখতে পাবে।', 'Your quiz and test results are saved online; sign in on any device to see them.', 'تُحفظ نتائج اختباراتك على الإنترنت، ويمكنك رؤيتها بتسجيل الدخول من أي جهاز.'))}</p>
      ${!all.length ? `<div class="card" style="margin-top:1rem">${L(T('এখনো কোনো কুইজ দাওনি। একটি অধ্যায়ের কুইজ দিয়ে শুরু করো।', 'You haven\'t taken a quiz yet. Start with a chapter quiz.', 'لم تأخذ أي اختبار بعد. ابدأ باختبار فصل.'))}<p style="margin-top:.8rem"><a class="btn btn-solid" href="#${B}/1/quiz">🎯 অধ্যায় ১-এর কুইজ দাও</a></p></div>` : `
      <h2 class="st">${L(T('চিন্তার স্তরের চিত্র', 'Thinking-level profile', 'ملف مستويات التفكير'))}</h2>
      <div class="card">${LV_KEYS.filter(k => lvl[k]).map(k => { const [c, t] = lvl[k]; return `<div class="lvrow">${lvChip(k)}<span class="meter"><i style="width:${pct(c, t)}%;background:${LV[k].c}"></i></span><b>${bn(pct(c, t))}%</b></div>`; }).join('')}
        <p class="muted" style="margin-top:.5rem;font-size:.9rem">প্রতিটি কুইজের সর্বশেষ চেষ্টা থেকে হিসাব।</p></div>
      <h2 class="st">${L(T('যে শিখনফলে আরও অনুশীলন দরকার', 'Learning outcomes that need more practice', 'نواتج التعلّم التي تحتاج إلى مزيد من التمرين'))}</h2>
      ${weak.length ? `<ul class="outs">${weak.map(([key, [c, t]]) => { const [n, oi] = key.split('-').map(Number); const oc = ch(n) && ch(n).outcomes[oi]; return oc ? `<li class="outrow ${band(pct(c, t))[0]}"><span class="muted">অধ্যায় ${bn(n)} · ${bn(c)}/${bn(t)}</span><div>${L(oc)}</div><a href="#${B}/${n}/learn/1">📖 আবার শিখি</a> · <a href="#${B}/${n}/quiz">🎯 কুইজ</a></li>` : ''; }).join('')}</ul>` : `<div class="card">🏅 ${L(T('যেসব শিখনফল যাচাই হয়েছে, সবগুলোতেই তুমি ৮০% বা তার বেশি পেয়েছ।', 'You scored 80% or more on every learning outcome tested so far.', 'حصلت على 80% أو أكثر في كل نواتج التعلّم التي اختُبرت حتى الآن.'))}</div>`}
      <h2 class="st">${L(T('অধ্যায়ভিত্তিক কুইজ', 'Chapter quizzes', 'اختبارات الفصول'))}</h2>
      <div class="card" style="overflow-x:auto"><table class="gloss"><thead><tr><th>অধ্যায়</th><th>সেরা নম্বর</th><th>কতবার</th></tr></thead><tbody>${chRows}</tbody></table></div>`}
    </div>`;
    NEXT = { href: B, label: SUBJ().name.bn };
  }

  // ---------- answer checking ----------
  const toAscii = s => String(s).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
  const norm = s => toAscii(s).toLowerCase().replace(/[−–—]/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/٫/g, '.').replace(/[,،\s]/g, '').replace(/\.$/, '');
  function parseNum(raw) {
    let s = toAscii(raw).trim().replace(/[−–—]/g, '-').replace(/٫/g, '.');
    if (s.includes('=')) s = s.split('=').pop();
    const mixed = s.match(/^(-?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)/);
    if (mixed) return (mixed[1] ? -1 : 1) * (+mixed[2] + (+mixed[3]) / (+mixed[4]));
    s = s.replace(/[,،\s]/g, '').replace(/[^0-9.\-\/]/g, '');
    if (!s) return NaN;
    if (s.includes('/')) { const [a, b] = s.split('/'); return +a / +b; }
    return +s;
  }
  function check(spec, val) {
    if (spec.s && spec.s.some(x => norm(x) === norm(val))) return true;
    if (spec.r) {
      const parts = toAscii(val).split(/[:：∶]/).map(x => parseNum(x));
      if (parts.length !== spec.r.length || parts.some(isNaN)) return false;
      return parts.every((v, i) => Math.abs(v * spec.r[0] - spec.r[i] * parts[0]) < 1e-9) && parts[0] !== 0;
    }
    if (spec.n !== undefined) { const v = parseNum(val); return !isNaN(v) && Math.abs(v - spec.n) < (spec.tol || 1e-6); }
    return false;
  }

  // one natural Bangla sentence that states the answer to a question, or null when the question's shape is unsafe
  function answerSentence(qFull, aBn) {
    const qs = String(qFull || '').split(/[।\n]/).map(x => x.trim()).filter(Boolean);
    const q = (qs[qs.length - 1] || '').replace(/\s+/g, ' ');
    const num = /^[০-৯0-9.,:/ ]+$/.test(aBn), hon = /(সা\.|রা\.|র\.|আ\.|হযরত|হজরত|ইমাম|শ্রী|মহাত্মা|যিশু|গৌতম)/.test(aBn);
    let m, s = null;
    const plain = !/[:：]|\sনা\s/.test(q) && !/^যে\s/.test(aBn);
    if (!plain) s = null;
    else if ((m = q.match(/^(.+?)\s*[—–-]+\s*$/)) || (m = q.match(/^(.+?)\s*(?:…|\.\.\.)\s*$/))) s = `${m[1]} ${aBn}`;   // "…কারণ—" + answer
    else if ((m = q.match(/^(.+?)\s+কী বলে\?$/))) s = `${m[1]} ${aBn} বলে`;
    else if ((m = q.match(/^(.+?)\s+(?:কোনটি|কোনটা)\?$/))) s = `${m[1]} হলো ${aBn}`;
    else if ((m = q.match(/^(?:কোনটি|কোনটা)\s+(.+?)\?$/))) s = `${aBn} ${m[1]}`;
    else if ((m = q.match(/^(.+?)\s+কে\?$/))) s = `${m[1]} ${hon ? 'হলেন' : 'হলো'} ${aBn}`;
    else if (num && (m = q.match(/^(.*?)(^|\s)(কত|কয়টি|কয়জন|কয়টা)(\s.*)?\?$/))) s = `${m[1]}${m[2]}${aBn}${m[3] === 'কয়টি' || m[3] === 'কয়টা' ? 'টি' : m[3] === 'কয়জন' ? ' জন' : ''}${m[4] || ''}`;
    else if ((m = q.match(/^(.+?)\s+কী\?$/))) s = `${m[1]} হলো ${aBn}`;
    return s ? s.trim() : null;
  }
  // "তাহলে ভরের SI একক হলো কিলোগ্রাম।": after the steps, the main question's answer said as a whole sentence
  function conclusion(pr) {
    const BD = s => String(s).replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[d]);
    const frac = x => { for (let d = 1; d <= 100; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-6) return d === 1 ? String(n) : `${n}/${d}`; } return String(+x.toFixed(2)); };
    let a;
    if (pr.a.c) a = pr.a.c[pr.a.k]; else if (pr.a.r) a = pr.a.r.join(' : '); else if (pr.a.n !== undefined) a = frac(pr.a.n); else if (pr.a.s) a = pr.a.s[0]; else return null;
    const aBn = (typeof a === 'object' ? a.bn : BD(a)).replace(/[।.?!]+$/, '').trim();
    const aEn = typeof a === 'object' ? (a.en || '') : String(a), aAr = typeof a === 'object' ? (a.ar || '') : String(a);
    const s = answerSentence(pr.q.bn || '', aBn);
    const bnS = s ? `তাহলে ${s.trim()}।` : `তাহলে মূল প্রশ্নের সঠিক উত্তর: ${aBn}।`;
    return T(bnS, aEn ? `So, the answer to the main question is: ${aEn.replace(/[.?!]+$/, '')}.` : '', aAr ? `إذن، الإجابة عن السؤال الأصلي: ${aAr.replace(/[.؟!]+$/, '')}.` : '');
  }
  function pageProblem(n, k) {
    const c = ch(n); if (!c) return pageChapters();
    const pr = c.problems[k - 1]; if (!pr) return go(`${B}/${n}/practice`, true);
    const pid = `${K}-${n}-p${k}`;
    WHERE = `অধ্যায় ${bn(n)} · ${QW().bn} ${bn(k)}/${bn(c.problems.length)}`;
    const prev = prog()[pid] || 0;
    let helpMax = 0, cur = 0, solved = false;
    const stepHelp = pr.steps.map(() => 0), stepWrong = pr.steps.map(() => 0);
    const inputFor = (spec, id) => spec.c
      ? `<div class="opts" role="group">${spec.c.map((o, i) => `<button class="opt" type="button" data-opt="${i}" data-for="${id}">${L(o, true)}</button>`).join('')}</div>`
      : `<div class="row"><label class="sr" for="${id}">উত্তর</label><input class="in" id="${id}" autocomplete="off" placeholder="${spec.ph || 'উত্তর লেখো'}"><button class="btn btn-solid" type="button" data-check="${id}">যাচাই</button>`;
    app.innerHTML = `<div class="wrap">${chapterCrumbs(n, 'অনুশীলন')}
      <div class="tabs">${c.problems.map((x, i) => `<a class="tab" href="#${B}/${n}/p/${i + 1}" aria-current="${i + 1 === k}">${bn(i + 1)} ${prog()[`${K}-${n}-p${i + 1}`] ? '✓' : ''}</a>`).join('')}</div>
      <div class="card question" style="margin-top:1rem">
        <b class="muted">${L(T(`${QW().bn} ${k}`, `${QW().en[0].toUpperCase() + QW().en.slice(1)} ${k}`, `${QW().ar} ${k}`), true)}</b> ${prev ? `<span class="stars">${starStr(prev)}</span>` : ''}
        <div style="margin-top:.4rem">${L(pr.q)}</div>${pr.fig ? `<div class="fig">${pr.fig}</div>` : ''}
        ${pr.a ? `<div style="margin-top:.9rem"><b>${L(T('উত্তর জানো? সরাসরি লেখো:', 'Know the answer? Write it directly:', 'تعرف الإجابة؟ اكتبها مباشرة:'), true)}</b>
          <div class="direct">${pr.a.c ? inputFor(pr.a, 'direct') : `<label class="sr" for="direct">উত্তর</label><input class="in" id="direct" autocomplete="off" placeholder="${pr.a.ph || 'উত্তর'}"><button class="btn btn-solid" type="button" id="direct-go">যাচাই</button>`}</div>
          <div class="fb" id="direct-fb" aria-live="polite"></div></div>` : ''}
      </div>
      <h2 class="st">${L(T('এসো বুঝতে চেষ্টা করি', 'Let\'s try to understand it', 'تعالَ نحاول أن نفهم'))}</h2>
      <p class="muted">${L(T('প্রতিটি ধাপের উত্তর তুমি লিখবে। আটকে গেলে পাশের "আটকে গেছি" বোতাম চাপো।', 'You write the answer to each step. If you get stuck, press "I\'m stuck" beside it.', 'أنت تكتب إجابة كل خطوة. إذا توقفت، اضغط زر "توقفت" بجانبها.'))}</p>
      <div id="steps">${pr.steps.map((s, i) => `<div class="stepbox ${i === 0 ? 'active' : 'locked'}" id="sb${i}">
          <div class="sh"><span class="k">${bn(i + 1)}</span><span>${L(s.p)}</span></div>
          <div class="sbody" ${i === 0 ? '' : 'hidden'}>${inputFor(s.a, 'si' + i)}${s.a.c ? '<div class="row">' : ''}<button class="btn btn-help" type="button" data-help="${i}">🆘 ${MEDIUM === 'en' ? 'I\'m stuck' : 'আটকে গেছি'}</button></div>
            <div class="fb" id="fb${i}" aria-live="polite"></div><div class="hints" id="hn${i}"></div></div>
        </div>`).join('')}</div>
      <div id="done"></div>
    </div>`;

    const finish = viaSteps => {
      if (solved) return; solved = true;
      const con = viaSteps === true ? conclusion(pr) : null;
      const stars = helpMax >= 3 ? 1 : helpMax >= 1 ? 2 : 3;
      setStars(pid, stars);
      const nextK = k < c.problems.length ? k + 1 : 0;
      $('done').innerHTML = `${con ? `<div class="card concl" style="margin-top:1rem">✅ ${L(con)}</div>` : ''}<div class="card win" style="margin-top:1rem"><div class="big">${'⭐'.repeat(stars)}</div><h2 class="st">${L(stars === 3 ? T('অসাধারণ! পুরোটা নিজে করেছ!', 'Amazing! You did it all by yourself!', 'مذهل! حللتها كلها بنفسك!') : T('শাবাশ! তুমি অঙ্কটা শেষ করেছ।', 'Well done! You finished the sum.', 'أحسنت! لقد أكملت المسألة.'))}</h2>
        ${stars < 3 ? `<p class="muted">${L(T('আরেকবার সাহায্য ছাড়া করে ৩টি তারা জিততে পারো।', 'Try again without help to win 3 stars.', 'حاول مرة أخرى دون مساعدة لتربح 3 نجوم.'))}</p>` : ''}
        <p style="margin-top:.8rem">${nextK ? `<a class="btn btn-solid" href="#${B}/${n}/p/${nextK}">পরের ${QW().bn} →</a>` : `<a class="btn btn-solid" href="#${B}/${n}/practice">ফলাফল দেখো →</a>`}</p></div>`;
      NEXT = nextK ? { href: `${B}/${n}/p/${nextK}`, label: `পরের ${QW().bn}` } : { href: `${B}/${n}/practice`, label: 'ফলাফল' };
      chrome(); if (stars === 3) confetti();
      $('done').scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const openStep = i => {
      const box = $('sb' + i); if (!box) return finish(true);
      box.classList.remove('locked'); box.classList.add('active'); box.querySelector('.sbody').hidden = false;
      const inp = box.querySelector('input'); if (inp) inp.focus({ preventScroll: true });
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    const stepDone = i => {
      const box = $('sb' + i); box.classList.remove('active'); box.classList.add('done');
      box.querySelectorAll('input,button').forEach(el => { el.disabled = true; });
      cur = i + 1; if (cur >= pr.steps.length) finish(true); else openStep(cur);
    };
    const answerStep = (i, val, btn) => {
      if (i !== cur || solved) return;
      const s = pr.steps[i]; const fb = $('fb' + i);
      const ok = s.a.c ? +val === s.a.k : check(s.a, val);
      if (ok) { if (btn) btn.classList.add('right'); fb.className = 'fb ok'; fb.innerHTML = '✓ ' + L(pick(MSG.right), true); if (window.AalSound) AalSound.chime('right'); setTimeout(() => stepDone(i), 450); }
      else {
        if (btn) btn.classList.add('wrong');
        stepWrong[i]++; if (window.AalSound) AalSound.chime('wrong'); fb.className = 'fb no'; fb.innerHTML = '✗ ' + L(pick(MSG.wrong), true);
        if (stepWrong[i] >= 2 && stepHelp[i] === 0) fb.innerHTML += ` <span class="muted">(${L(T('পাশের "আটকে গেছি" বোতাম চাপতে পারো।', 'You can press "I\'m stuck".', 'يمكنك الضغط على "توقفت".'), true)})</span>`;
      }
    };
    app.querySelectorAll('[data-check]').forEach(b => {
      const id = b.dataset.check; const i = +id.slice(2); const inp = $(id);
      b.addEventListener('click', () => answerStep(i, inp.value));
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') answerStep(i, inp.value); });
    });
    app.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
      const f = b.dataset.for;
      if (f === 'direct') return directAnswer(b.dataset.opt, b);
      answerStep(+f.slice(2), b.dataset.opt, b);
    }));
    app.querySelectorAll('[data-help]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.help; const s = pr.steps[i]; const box = $('hn' + i);
      const lvl = ++stepHelp[i];
      helpMax = Math.max(helpMax, lvl <= s.h.length ? 1 : 3);
      if (lvl <= s.h.length) {
        box.insertAdjacentHTML('beforeend', `<div class="hint">💡 <b>ইঙ্গিত ${bn(lvl)}:</b> ${L(s.h[lvl - 1])}</div>`);
        b.textContent = lvl < s.h.length ? '🆘 আরেকটু সাহায্য' : '🆘 ধাপটা বুঝিয়ে দাও';
      } else {
        box.insertAdjacentHTML('beforeend', `<div class="hint explain">👩‍🏫 ${L(s.e)}<div class="muted" style="margin-top:.3rem">${L(T('এবার উত্তরটা নিজে লিখে ধাপটা শেষ করো।', 'Now write the answer yourself to finish this step.', 'الآن اكتب الإجابة بنفسك لإنهاء هذه الخطوة.'))}</div></div>`);
        b.disabled = true; b.textContent = '✓ বোঝানো হয়েছে';
      }
    }));
    function directAnswer(val, btn) {
      if (solved) return;
      const fb = $('direct-fb');
      const ok = pr.a.c ? +val === pr.a.k : check(pr.a, val);
      if (ok) {
        if (btn) btn.classList.add('right');
        fb.className = 'fb ok'; fb.innerHTML = '✓ ' + L(pick(MSG.right), true); if (window.AalSound) AalSound.chime('right');
        pr.steps.forEach((_, i) => { const box = $('sb' + i); box.classList.remove('active', 'locked'); box.classList.add('done'); box.querySelector('.sbody').hidden = true; });
        finish();
      } else {
        if (btn) btn.classList.add('wrong');
        if (window.AalSound) AalSound.chime('wrong'); fb.className = 'fb no'; fb.innerHTML = '✗ ' + L(T('এখনো মেলেনি। নিচে ধাপে ধাপে বুঝতে চেষ্টা করো।', 'Not yet. Try to understand it step by step below.', 'ليس بعد. حاوِل أن تفهمها خطوة بخطوة في الأسفل.'), true);
        $('sb0').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    if ($('direct-go')) { $('direct-go').addEventListener('click', () => directAnswer($('direct').value)); $('direct').addEventListener('keydown', e => { if (e.key === 'Enter') directAnswer($('direct').value); }); }
    NEXT = k < c.problems.length ? { href: `${B}/${n}/p/${k + 1}`, label: `পরের ${QW().bn}` } : { href: `${B}/${n}/practice`, label: 'ফলাফল' };
  }

  // ---------- animations ----------
  let players = [];
  function stopAnims() { players.forEach(p => p.stop()); players = []; }
  // Picture-scene animation for subject lessons: a lively stage where pictures pop in, float and move,
  // with a progress bar, chimes and a spoken caption (the device's own voice).
  const EMO = /\p{Extended_Pictographic}(?:\uFE0F|\u20E3|[\u{1F3FB}-\u{1F3FF}]|\u200D\p{Extended_Pictographic}\uFE0F?)*/gu;
  const SKY = ['#E6F4EC,#FFF7E0', '#E3EEFB,#F6E9FA', '#FFF1DD,#E4F5EF', '#F1E8FB,#E3F2FB', '#E8F7EA,#FDEDEE', '#FFF6D6,#E2EFF8'];
  const MOVES = ['rise', 'swing', 'zoom', 'slide'];
  function scenePlayer(sc, title) {
    return `<div class="scn" data-n="${sc.length}" data-title="${esc(JSON.stringify(title || null))}" data-caps="${esc(JSON.stringify(sc.map(x => x.t)))}">
      <div class="scn-stage">
        <button class="bigplay" type="button" data-sc="big" aria-label="চালাও">▶<small>দেখো ও শোনো</small></button>
        <span class="scn-deco d1" aria-hidden="true">✦</span><span class="scn-deco d2" aria-hidden="true">●</span><span class="scn-deco d3" aria-hidden="true">✧</span><span class="scn-deco d4" aria-hidden="true">◆</span>
        ${sc.map((x, i) => { const em = x.e.match(EMO) || []; const tx = x.e.replace(EMO, '').trim();
          return `<div class="scn-s m-${MOVES[i % MOVES.length]}" data-i="${i}" style="--sky:linear-gradient(135deg,${SKY[i % SKY.length]})"${i ? ' hidden' : ''}>
          <div class="scn-pics" aria-hidden="true">${em.length ? em.map((e, j) => `<span class="act${j === 0 ? ' hero' : ''}" style="--d:${(j * 0.45).toFixed(2)}s;--f:${(2.6 + (j % 3) * 0.5).toFixed(1)}s">${e}</span>`).join('') : ''}${tx ? `<span class="scn-tag" style="--d:${(em.length * 0.45).toFixed(2)}s">${esc(tx)}</span>` : ''}</div>
          <div class="scn-cap">${L(x.t)}</div></div>`; }).join('')}
      </div>
      <div class="scn-bar" aria-hidden="true"><i></i></div>
      <div class="scn-ctl"><button class="navbtn" type="button" data-sc="prev" aria-label="আগের দৃশ্য">⏮</button><button class="navbtn" type="button" data-sc="play">▶ চালাও</button><button class="navbtn" type="button" data-sc="next" aria-label="পরের দৃশ্য">⏭</button><button class="navbtn" type="button" data-sc="again">⟲ আবার দেখি</button>${window.AalSound ? AalSound.button() : ''}<span class="dots">${sc.map(() => '<i></i>').join('')}</span><span class="muted scn-no"></span></div></div>`;
  }
  function mountScenes() {
    const SND = window.AalSound;
    app.querySelectorAll('.scn').forEach(box => {
      const ss = [...box.querySelectorAll('.scn-s')], dots = [...box.querySelectorAll('.dots i')], bar = box.querySelector('.scn-bar i');
      const playBtn = box.querySelector('[data-sc=play]');
      let i = 0, playing = false, timer = null, minT = null, talked = true, waited = true, alive = true;
      const fill = (ms) => { bar.style.transition = 'none'; bar.style.width = '0%'; void bar.offsetWidth; if (ms) { bar.style.transition = `width ${ms}ms linear`; bar.style.width = '100%'; } };
      const show = k => {
        i = Math.max(0, Math.min(ss.length - 1, k));
        ss.forEach((el, j) => { el.hidden = j !== i; });
        const el = ss[i]; el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
        box.querySelector('.scn-stage').style.background = el.style.getPropertyValue('--sky');
        dots.forEach((d, j) => d.classList.toggle('on', j <= i));
        box.querySelector('.scn-no').textContent = `দৃশ্য ${bn(i + 1)}/${bn(ss.length)}`;
      };
      const advance = () => { if (!alive || !playing || !talked || !waited) return; if (i < ss.length - 1) { show(i + 1); run(); } else finish(); };
      const run = () => {
        clearTimeout(timer); clearTimeout(minT); talked = false; waited = false;
        if (SND) SND.chime('scene');
        const ms = 5200; fill(ms);
        minT = setTimeout(() => { waited = true; advance(); }, ms);
        const cap = sceneData[i];
        if (SND && SND.on) SND.say(SND.teach(cap, i, ss.length, sceneTitle), () => { talked = true; setTimeout(advance, 700); }, MEDIUM); else talked = true;
      };
      const stop = () => { playing = false; clearTimeout(timer); clearTimeout(minT); if (SND) SND.hush(); fill(0); playBtn.textContent = '▶ চালাও'; };
      const finish = () => { stop(); if (SND) SND.chime('done'); box.classList.add('fin'); miniConfetti(box.querySelector('.scn-stage')); };
      const start = k => { box.classList.add('live'); box.classList.remove('fin'); playing = true; playBtn.textContent = '⏸ থামাও'; show(k); run(); };
      const sceneData = JSON.parse(box.dataset.caps || '[]'); const sceneTitle = JSON.parse(box.dataset.title || 'null');
      box.addEventListener('click', e => {
        const b = e.target.closest('[data-sc]'); if (!b) return;
        const a = b.dataset.sc;
        if (a === 'big') start(i);
        if (a === 'play') { if (playing) stop(); else start(i === ss.length - 1 && box.classList.contains('fin') ? 0 : i); }
        if (a === 'again') start(0);
        if (a === 'next') { if (playing) { show(i + 1); run(); } else show(i + 1); }
        if (a === 'prev') { if (playing) { show(i - 1); run(); } else show(i - 1); }
      });
      if (SND) SND.wire(box);
      players.push({ stop() { alive = false; stop(); } }); show(0);
    });
  }
  function miniConfetti(host) {
    if (!host || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    const cols = ['#006A4E', '#F42A41', '#E3A82B', '#1D5FA8', '#7A3E8E'];
    for (let j = 0; j < 26; j++) { const d = document.createElement('i'); d.className = 'mc'; d.style.left = (Math.random() * 100) + '%'; d.style.background = cols[j % cols.length]; d.style.animationDelay = (Math.random() * 0.4) + 's'; d.style.setProperty('--x', ((Math.random() - 0.5) * 120) + 'px'); host.appendChild(d); setTimeout(() => d.remove(), 2200); }
  }
  function mountAnims() { mountScenes(); mountVideos(); app.querySelectorAll('.anim-slot').forEach(el => { const p = window.mountAnim && window.mountAnim(el, el.dataset.anim, L); if (p) players.push(p); }); }

  // ---------- confetti ----------
  function confetti() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = $('confetti'), cx = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight;
    const cols = ['#006A4E', '#F42A41', '#E3A82B', '#1D5FA8', '#7A3E8E'];
    const ps = Array.from({ length: 140 }, () => ({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .5, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 3, r: 4 + Math.random() * 5, c: cols[Math.floor(Math.random() * 5)], a: Math.random() * 6 }));
    let t = 0; (function f() { cx.clearRect(0, 0, cv.width, cv.height); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.a += .1; cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); cx.restore(); }); if (++t < 200) requestAnimationFrame(f); else cx.clearRect(0, 0, cv.width, cv.height); })();
  }

  // ---------- the editor (admins only) ----------
  async function loadEdits() {
    const r = await api('edits');
    if (!r.ok || !r.edits) return;
    const before = JSON.stringify(EDITS);
    EDITS = r.edits; LS.set('aal.edits', EDITS);
    if (JSON.stringify(EDITS) !== before) { applyEdits(); Object.values(KEYMAP).forEach(set => set.forEach(markTxt)); render(true); }
  }
  function setEditing(on) {
    EDITING = !!on && !!(me() && me().admin);
    document.body.classList.toggle('editing', EDITING);
    LS.set('aal.editmode', EDITING);
    edBtn(); render(true);
  }
  function edBtn() {
    let b = $('ed-toggle');
    const ok = !!(me() && me().admin);
    if (!ok) { if (b) b.remove(); EDITING = false; document.body.classList.remove('editing'); return; }
    if (!b) { b = document.createElement('button'); b.id = 'ed-toggle'; b.type = 'button'; b.className = 'ed-toggle'; $('user-chip').before(b); b.addEventListener('click', () => setEditing(!EDITING)); }
    b.textContent = EDITING ? '✏️ সম্পাদনা চালু · বন্ধ করো' : '✏️ সম্পাদনা';
    b.setAttribute('aria-pressed', EDITING);
    b.title = 'শুধু অ্যাডমিন দেখেন: এই পাতার লেখা ঠিক করার জন্য';
  }
  function openEditor(key) {
    const set = KEYMAP[key]; if (!set || !set.size) return;
    const t = [...set][0], o = t.__o || t, cur = EDITS[key] || o;
    let d = $('ed-dlg'); if (d) d.remove();
    d = document.createElement('dialog'); d.id = 'ed-dlg'; d.className = 'ed-dlg';
    const box = (lang, label, dir) => `<label class="ed-f"><span>${label}</span><textarea data-l="${lang}" rows="${Math.min(10, Math.max(2, Math.ceil((cur[lang] || '').length / 70)))}" dir="${dir}" lang="${lang}">${esc(cur[lang] || '')}</textarea>
      ${(o[lang] || '') !== (cur[lang] || '') ? `<small class="muted">মূল লেখা: ${esc(o[lang] || '—')}</small>` : ''}</label>`;
    d.innerHTML = `<form method="dialog">
      <h2 class="st" style="margin-top:0">✏️ লেখা সম্পাদনা</h2>
      <p class="muted" style="font-size:.9rem">এই লেখাটি সাইটের যেখানে যেখানে আছে (${bn(set.size)}টি জায়গায় দেখা গেছে), সবখানে বদলাবে। **গাঢ়** লিখতে দুই পাশে ** দাও।</p>
      ${box('bn', 'বাংলা', 'ltr')}${box('en', 'English', 'ltr')}${arBook() ? box('ar', 'العربية', 'rtl') : ''}
      <p class="err" id="ed-err"></p>
      <div class="ed-btns"><button class="btn btn-solid" value="save" id="ed-save">💾 সংরক্ষণ</button>
      ${EDITS[key] ? '<button class="btn btn-quiet" value="reset" id="ed-reset">↩ মূল লেখায় ফেরাও</button>' : ''}
      <button class="btn btn-quiet" value="cancel" formnovalidate>বাতিল</button></div></form>`;
    document.body.appendChild(d);
    const val = () => { const v = {}; d.querySelectorAll('textarea').forEach(x => { v[x.dataset.l] = x.value.trim(); }); if (!('ar' in v)) v.ar = cur.ar != null ? cur.ar : o.ar || ''; return v; };
    const done = async (method, body) => {
      const r = await api('edits', method, body);
      if (!r.ok) { $('ed-err').textContent = r.status === 403 ? 'এই অ্যাকাউন্টের সম্পাদনার অনুমতি নেই।' : r.error === 'offline' ? 'ইন্টারনেট সংযোগ নেই। আবার চেষ্টা করো।' : 'সংরক্ষণ করা যায়নি, আবার চেষ্টা করো।'; return false; }
      return true;
    };
    d.querySelector('#ed-save').addEventListener('click', async e => {
      e.preventDefault(); const v = val();
      if (!v.bn && !v.en) { $('ed-err').textContent = 'লেখা খালি রাখা যাবে না।'; return; }
      if (!(await done('POST', { key, val: v, orig: o }))) return;
      EDITS[key] = v; LS.set('aal.edits', EDITS); set.forEach(markTxt); d.close(); d.remove(); render(true);
    });
    const rs = d.querySelector('#ed-reset');
    if (rs) rs.addEventListener('click', async e => {
      e.preventDefault(); if (!(await done('DELETE', { key }))) return;
      delete EDITS[key]; LS.set('aal.edits', EDITS); set.forEach(markTxt); d.close(); d.remove(); render(true);
    });
    d.addEventListener('close', () => d.remove());
    d.showModal(); d.querySelector('textarea').focus();
  }
  // In edit mode a click on any text opens the editor instead of following links or buttons.
  document.addEventListener('click', e => {
    if (!EDITING) return;
    const el = e.target.closest('[data-ek]'); if (!el || e.target.closest('#ed-dlg, #ed-toggle')) return;
    e.preventDefault(); e.stopPropagation(); openEditor(el.dataset.ek);
  }, true);

  window.addEventListener('hashchange', () => { if (!history.state || typeof history.state.i !== 'number') { idx += 1; history.replaceState({ i: idx }, '', location.hash); setMax(idx); render(); } });
  EDITING = !!LS.get('aal.editmode', false) && !!(me() && me().admin); document.body.classList.toggle('editing', EDITING);
  render(); edBtn();
  refreshMe().then(() => { if (me()) chrome(); edBtn(); });
  loadEdits();
  window.addEventListener('online', () => { syncPending(); syncQuiz(); });
})();
