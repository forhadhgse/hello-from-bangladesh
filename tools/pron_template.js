// Bangla-script pronunciation guides for English and Arabic text.
// English: CMU Pronouncing Dictionary converted to Bangla script, plus hand-written names and local words.
// Arabic: hand-written Bangla transliteration per word (pausal reading, without case endings).
(() => {
  const EN = __EN__;
  const AR = __AR__;
  // a subject's own words arrive with its lessons (pron/<subject>.js)
  window.pronAdd = (e, a) => { Object.assign(EN, e || {}); Object.assign(AR, a || {}); };
  const LETTER = { a: 'এ', b: 'বি', c: 'সি', d: 'ডি', e: 'ই', f: 'এফ', g: 'জি', h: 'এইচ', i: 'আই', j: 'জে', k: 'কে', l: 'এল', m: 'এম', n: 'এন', o: 'ও', p: 'পি', q: 'কিউ', r: 'আর', s: 'এস', t: 'টি', u: 'ইউ', v: 'ভি', w: 'ডাবলিউ', x: 'এক্স', y: 'ওয়াই', z: 'জেড' };

  // ---------- English numbers ----------
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function enInt(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
    if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + enInt(n % 100) : '');
    if (n < 1e6) return enInt(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + enInt(n % 1000) : '');
    if (n < 1e9) return enInt(Math.floor(n / 1e6)) + ' million' + (n % 1e6 ? ' ' + enInt(n % 1e6) : '');
    return enInt(Math.floor(n / 1e9)) + ' billion' + (n % 1e9 ? ' ' + enInt(n % 1e9) : '');
  }
  const enNum = s => { const [i, d] = s.replace(/,/g, '').split('.'); let w = enInt(parseInt(i, 10) || 0); if (d) w += ' point ' + d.split('').map(x => ONES[+x]).join(' '); return w; };
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth', 7: 'seventh', 8: 'eighth', 9: 'ninth', 10: 'tenth' };
  const EN_SYM = { '=': 'equals', '+': 'plus', '−': 'minus', '×': 'times', '÷': 'divided by', '%': 'percent', '°': 'degrees', '²': 'squared', '³': 'cubed', '<': 'is less than', '>': 'is greater than', '⟂': 'is perpendicular to', '∠': 'angle', '→': '', '←': '' };


  // ---------- people's names and titles (welcome line etc.) ----------
  const TITLES = { prof: 'প্রফেসর', dr: 'ড.', md: 'মোঃ', mohd: 'মোঃ', mst: 'মোসাম্মৎ', mr: 'মিস্টার', mrs: 'মিসেস', ms: 'মিস', engr: 'প্রকৌশলী' };
  const NAMES = { mohammad: 'মোহাম্মদ', mohammed: 'মোহাম্মদ', muhammad: 'মুহাম্মদ', mohamed: 'মোহাম্মদ', md: 'মোঃ', mohd: 'মোঃ',
    forhad: 'ফরহাদ', farhad: 'ফরহাদ', hossain: 'হোসেন', hussain: 'হোসেন', hosen: 'হোসেন', hossen: 'হোসেন', ahmed: 'আহমেদ', ahmad: 'আহমদ',
    rahman: 'রহমান', islam: 'ইসলাম', uddin: 'উদ্দিন', abdul: 'আব্দুল', abdullah: 'আব্দুল্লাহ', begum: 'বেগম', akter: 'আক্তার', akhter: 'আখতার', akther: 'আক্তার',
    khatun: 'খাতুন', chowdhury: 'চৌধুরী', choudhury: 'চৌধুরী', alam: 'আলম', haque: 'হক', hoque: 'হক', huq: 'হক', mia: 'মিয়া', miah: 'মিয়া',
    sarker: 'সরকার', sarkar: 'সরকার', khan: 'খান', ali: 'আলী', karim: 'করিম', rahim: 'রহিম', hasan: 'হাসান', hassan: 'হাসান', kabir: 'কবির',
    mahmud: 'মাহমুদ', mahmood: 'মাহমুদ', sultana: 'সুলতানা', nasrin: 'নাসরিন', fatema: 'ফাতেমা', fatima: 'ফাতিমা', ayesha: 'আয়েশা', aysha: 'আয়েশা',
    das: 'দাস', roy: 'রায়', saha: 'সাহা', ghosh: 'ঘোষ', chakraborty: 'চক্রবর্তী', sheikh: 'শেখ', talukder: 'তালুকদার', bhuiyan: 'ভূঁইয়া',
    molla: 'মোল্লা', mollah: 'মোল্লা', kumar: 'কুমার', chandra: 'চন্দ্র', sharmin: 'শারমিন', jahan: 'জাহান', nahar: 'নাহার', parvin: 'পারভীন',
    parveen: 'পারভীন', rashid: 'রশিদ', aziz: 'আজিজ', hamid: 'হামিদ', habib: 'হাবিব', jamal: 'জামাল', kamal: 'কামাল', nurul: 'নুরুল', aminul: 'আমিনুল',
    shahidul: 'শহিদুল', rafiqul: 'রফিকুল', mizanur: 'মিজানুর', mostafa: 'মোস্তফা', mustafa: 'মোস্তফা', anwar: 'আনোয়ার', mamun: 'মামুন', sumon: 'সুমন',
    rana: 'রানা', biswas: 'বিশ্বাস', mondal: 'মণ্ডল', pramanik: 'প্রামানিক', siddique: 'সিদ্দিক', siddiqui: 'সিদ্দিকী', rubel: 'রুবেল', tania: 'তানিয়া' };
  // a rough reading of a romanised Bangla name, used when a word is in no table
  function nameTr(w) {
    const DI = { sh: 'শ', ch: 'চ', kh: 'খ', gh: 'ঘ', th: 'থ', dh: 'ধ', ph: 'ফ', bh: 'ভ', jh: 'ঝ' };
    const C = { b: 'ব', c: 'ক', d: 'দ', f: 'ফ', g: 'গ', h: 'হ', j: 'জ', k: 'ক', l: 'ল', m: 'ম', n: 'ন', p: 'প', q: 'ক', r: 'র', s: 'স', t: 'ত', v: 'ভ', x: 'ক্স', z: 'জ' };
    const IV = { a: 'আ', e: 'এ', i: 'ই', o: 'ও', u: 'উ' }, MV = { a: 'া', e: 'ে', i: 'ি', o: '', u: 'ু' };
    let out = '', i = 0, afterC = false;
    while (i < w.length) {
      const two = w.slice(i, i + 2), c = w[i], end = i === w.length - 1;
      if (two === 'ee' || two === 'ii') { out += afterC ? 'ি' : 'ই'; i += 2; afterC = false; continue; }
      if (two === 'oo' || two === 'ou') { out += afterC ? 'ু' : 'উ'; i += 2; afterC = false; continue; }
      if (two === 'ai' || two === 'ay') { out += afterC ? 'াই' : 'আই'; i += 2; afterC = false; continue; }
      if (DI[two]) { out += DI[two]; i += 2; afterC = true; continue; }
      if ('aeiou'.includes(c)) { out += afterC ? (c === 'o' && end ? 'ো' : MV[c]) : IV[c]; i++; afterC = false; continue; }
      if (c === 'y') { if (end) { out += afterC ? 'ি' : 'ই'; afterC = false; } else { out += out ? 'য়' : 'ইয়'; afterC = true; } i++; continue; }
      if (c === 'w') { out += 'ও'; i++; afterC = false; continue; }
      if (C[c]) { if (c === w[i + 1]) { out += C[c] + '্' + C[c]; i += 2; afterC = true; continue; } out += C[c]; i++; afterC = true; continue; }
      i++;
    }
    return out || w;
  }

  function enWord(w) {
    const lw = w.toLowerCase();
    if (lw === 'readd') return 'রেড';   // read (past): set by pronEn from the words before it
    if (w.length >= 2 && w.length <= 3 && /^[A-Z]+$/.test(w)) return lw.split('').map(c => LETTER[c]).join('-');
    if (NAMES[lw] && /^[A-Z]/.test(w)) return NAMES[lw];
    if (EN[lw]) return EN[lw];
    if (lw.endsWith("'s") && EN[lw.slice(0, -2)]) return EN[lw.slice(0, -2)] + 'স';
    if (w.length <= 3 && /^[A-Z]+$/.test(w) && w !== 'I') return w.toLowerCase().split('').map(c => LETTER[c]).join('-');
    if (lw.length === 1) return LETTER[lw] || lw;
    if (NAMES[lw]) return NAMES[lw];
    return nameTr(lw);
  }
  window.pronEnKnown = w => !!EN[String(w).toLowerCase()];
  window.pronEn = text => {
    let s = String(text).replace(/\b(is|are|was|were|been|have|has|had|he|she|it|father|mother|Sadia)\s+read\b/gi, '$1 readd').replace(/\*\*/g, '').replace(/\{([^{}\/]+)\/([^{}]+)\}/g, ' $1 over $2 ');
    const out = [];
    const re = /(\d+)(st|nd|rd|th)\b|(\d+(?:,\d{3})*(?:\.\d+)?)|([A-Za-z]+(?:'[a-z]+)?)|([=+−×÷%°²³<>⟂∠])|(-)(?=\s*\d)|([.,!?;:()"])/g;
    let m, prevNum = false;
    while ((m = re.exec(s))) {
      if (m[1]) { out.push((ORD[+m[1]] || enNum(m[1]) + 'th').split(' ').map(enWord).join(' ')); prevNum = true; continue; }
      if (m[3]) { out.push(enNum(m[3]).split(' ').map(enWord).join(' ')); prevNum = true; continue; }
      if (m[4]) {
        const w = m[4];
        if (TITLES[w.toLowerCase()] && /^[A-Z]/.test(w) && s[re.lastIndex] === '.') { out.push(TITLES[w.toLowerCase()]); re.lastIndex++; prevNum = false; continue; }
        // algebra: a single letter right after a number (5x) or a lone variable reads as its letter name
        if (w.length === 1 && (prevNum || /[xyzmnkb]/.test(w))) out.push(LETTER[w.toLowerCase()]);
        else if (/^[a-z]$/.test(w) && w !== 'a') out.push(LETTER[w]);
        else out.push(enWord(w));
        prevNum = false; continue;
      }
      if (m[5]) { const v = EN_SYM[m[5]]; if (v) out.push(v.split(' ').map(enWord).join(' ')); prevNum = false; continue; }
      if (m[6]) { out.push(enWord('minus')); continue; }
      if (m[7]) {
        if (m[7] === ':' && prevNum) { out.push(enWord('is') + ' ' + enWord('to')); continue; }
        if (out.length && /[.,!?;:]/.test(m[7])) out[out.length - 1] += m[7] === ':' ? ':' : m[7];
        prevNum = false;
      }
    }
    return out.join(' ').replace(/\s+([.,!?;:])/g, '$1').trim();
  };

  // ---------- Arabic numbers (pausal, masculine counting form) ----------
  const AO = ['সিফর', 'ওয়াহিদ', 'ইসনান', 'সালাসা', 'আরবাআ', 'খামসা', 'সিত্তা', 'সাবআ', 'সামানিয়া', 'তিসআ', 'আশারা'];
  const AT = ['', '', 'ইশরূন', 'সালাসূন', 'আরবাঊন', 'খামসূন', 'সিত্তূন', 'সাবঊন', 'সামানূন', 'তিসঊন'];
  const AH = ['', 'মিআ', 'মিআতান', 'সালাসুমিআ', 'আরবাউমিআ', 'খামসুমিআ', 'সিত্তুমিআ', 'সাবউমিআ', 'সামানিমিআ', 'তিসউমিআ'];
  function arInt(n) {
    if (n <= 10) return AO[n];
    if (n === 11) return 'আহাদা আশার';
    if (n === 12) return 'ইসনা আশার';
    if (n < 20) return AO[n - 10] + 'তা আশার';
    if (n < 100) return (n % 10 ? AO[n % 10] + ' ওয়া ' : '') + AT[Math.floor(n / 10)];
    if (n < 1000) return AH[Math.floor(n / 100)] + (n % 100 ? ' ওয়া ' + arInt(n % 100) : '');
    if (n < 1e6) { const k = Math.floor(n / 1000); const kw = k === 1 ? 'আলফ' : k === 2 ? 'আলফান' : k <= 10 ? arInt(k) + ' আলাফ' : arInt(k) + ' আলফ'; return kw + (n % 1000 ? ' ওয়া ' + arInt(n % 1000) : ''); }
    const mm = Math.floor(n / 1e6); return (mm === 1 ? 'মিলইয়ূন' : mm === 2 ? 'মিলইয়ূনান' : arInt(mm) + (mm <= 10 ? ' মালাঈন' : ' মিলইয়ূন')) + (n % 1e6 ? ' ওয়া ' + arInt(n % 1e6) : '');
  }
  const arNum = s => { const [i, d] = s.replace(/,/g, '').split('.'); let w = arInt(parseInt(i, 10) || 0); if (d) w += ' ফাসিলা ' + d.split('').map(x => AO[+x]).join(' '); return w; };
  const AR_SYM = { '=': 'ইউসাবী', '+': 'যাইদ', '−': 'নাকিস', '×': 'ফী', '÷': 'আলা', '%': 'বিল-মিআ', '°': 'দারাজা', '²': 'তারবী', '³': 'তাকঈব', '<': 'আসগারু মিন', '>': 'আকবারু মিন', '⟂': 'আমূদী আলা', '∠': 'যাবিয়া', '←': '', '→': '' };
  const strip = w => w.replace(/[\u064B-\u0652\u0640\u0670]/g, '');
  // Reading of vowelled Arabic (with harakat) in Bangla script, pausal style: the marks decide, not a guess.
  const AC = { 'ب': 'ব', 'ت': 'ত', 'ث': 'স', 'ج': 'জ', 'ح': 'হ', 'خ': 'খ', 'د': 'দ', 'ذ': 'য', 'ر': 'র', 'ز': 'য', 'س': 'স', 'ش': 'শ', 'ص': 'স', 'ض': 'দ', 'ط': 'ত', 'ظ': 'য', 'غ': 'গ', 'ف': 'ফ', 'ق': 'ক', 'ك': 'ক', 'ل': 'ল', 'م': 'ম', 'ن': 'ন', 'ه': 'হ', 'ة': 'ত', 'پ': 'প', 'چ': 'চ', 'گ': 'গ', 'ڤ': 'ভ' };
  const SUN = 'تثدذرزسشصضطظلن', HAMZA = 'ءأإآؤئ';
  const VS = { a: 'া', i: 'ি', u: 'ু' }, VI = { a: 'আ', i: 'ই', u: 'উ' };
  // words whose own first letter is و (not the conjunction "and")
  const WAW = /^(وصف|ورق|وقت|واحد|ولد|وضع|وجد|وزن|وسط|وطن|وجه|وظ|وحد|وسي|وسائ|ورد|ورود|وصل|وصول|وقع|وقوع|وثق|ورث|وزع|وزي|وزار|وجب|وجود|وعد|وعي|وعاء|وفاء|وفير|ولاد|وادي|واد|واسع|والد|واجب|واقع|واضح|وقف|وقوف|وقود|وقاي|ودود|ودي|وشاح|وصف|وجبة|وفد|وراث|وراء|وداع|وثيق|وكال|وكيل|ولي|ولاي|وضوء|وحش|وحي|وهم)/;
  function arTranslit(word) {
    const t = []; for (const ch of word) { if (/[\u064B-\u0652\u0670]/.test(ch)) { if (t.length) t[t.length - 1].m += ch; } else if (ch !== '\u0640') t.push({ c: ch === 'ٱ' ? 'ا' : ch, m: '' }); }
    if (!t.length) return '';
    const sv = m => /\u064E/.test(m) ? 'a' : /\u0650/.test(m) ? 'i' : /\u064F/.test(m) ? 'u' : /\u0670/.test(m) ? 'a' : '', tan = m => /\u064B/.test(m) ? 'a' : /\u064D/.test(m) ? 'i' : /\u064C/.test(m) ? 'u' : '', bare = x => x && !sv(x.m) && !tan(x.m) && !/\u0651/.test(x.m);
    let out = '', i = 0;
    const isArt = j => t[j] && t[j].c === 'ا' && bare(t[j]) && t[j + 1] && t[j + 1].c === 'ل' && bare(t[j + 1]) && t.length > j + 3;
    const article = pre => { const nx = t[i]; if (SUN.includes(nx.c)) { nx.m = nx.m.replace('\u0651', ''); return `${pre}${AC[nx.c]}-`; } return `${pre}ল-`; };
    const p0 = sv(t[0].m), bareWord = word.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
    if (isArt(0)) { i = 2; out = article('আ'); }
    else if (p0 && 'وفبكل'.includes(t[0].c) && isArt(1)) { i = 3; out = article((t[0].c === 'و' ? 'ওয়' : AC[t[0].c]) + VS[p0]); }
    else if (p0 && t[0].c === 'و' && t[1] && 'بلف'.includes(t[1].c) && sv(t[1].m) && isArt(2)) { i = 4; out = article(`ওয়া ${AC[t[1].c]}${VS[sv(t[1].m)]}`); }
    else if (p0 && t[0].c === 'ل' && t[1] && t[1].c === 'ل' && t.length > 3 && !sv(t[1].m)) { i = 2; out = article('লি'); }
    else if (p0 === 'a' && t[0].c === 'و' && t[1] && t[1].c === 'ل' && t[2] && t[2].c === 'ل' && !sv(t[2].m) && t.length > 4) { i = 3; out = article('ওয়া লি'); }
    else if (p0 === 'a' && t[0].c === 'و' && t.length > 2 && !WAW.test(bareWord) && !(t[1].c === 'ا' && bare(t[1])) && !/\u0652/.test(t[1].m)) { i = 1; out = 'ওয়া '; }
    let prev = '';   // the last sound: '' start, 'c' a consonant, 'a' 'i' 'u' a vowel
    const V = (v, hz) => { if (!v) return; out += hz || prev !== 'c' ? VI[v] : VS[v]; prev = v; };
    for (; i < t.length; i++) {
      const { c, m } = t[i]; let nx = t[i + 1];
      let v = sv(m); const tn = tan(m), sh = /\u0651/.test(m); let long = false;
      if (c === 'آ') { out += 'আ'; prev = 'a'; continue; }
      if (c === 'ا' || c === 'ى') {
        if (!prev) { const third = t[i + 2]; V(v || (third && /\u0652/.test((nx || { m: '' }).m) && sv(third.m) === 'u' && /\u0652/.test(t[t.length - 1].m) ? 'u' : 'i'), true); }   // linking alif at the start
        else if (prev === 'c' && !(i === t.length - 1 && t[i - 1].c === 'و')) V('a');
        continue;
      }
      if (c === 'ة') { if (prev === 'c') V('a'); if (nx) { out += 'ত'; prev = 'c'; V(v); } continue; }
      // a long vowel swallows the letter that carries it
      const wasl = nx && nx.c === 'ا' && t[i + 2] && /[\u0652\u0651]/.test(t[i + 2].m) && i + 2 < t.length - 1;   // بِانْتِبَاهٍ, وَاسْتَقَرَّ: the alif is silent
      if (v === 'a' && nx && (nx.c === 'ا' || nx.c === 'ى') && bare(nx)) { long = !wasl; i++; }
      else if (v === 'i' && nx && (nx.c === 'ي' || nx.c === 'ى') && bare(nx) && !(/[\u0652]/.test(nx.m) && false)) { long = true; i++; }
      else if (v === 'u' && nx && nx.c === 'و' && bare(nx)) { long = true; i++; if (t[i + 1] && t[i + 1].c === 'ا' && i + 1 === t.length - 1) i++; }
      else if (v && v !== 'a' && wasl) i++;
      else if (tn === 'a' && nx && (nx.c === 'ا' || nx.c === 'ى')) { const mq = nx.c === 'ى'; i++; if (mq) { v = 'a'; long = true; } }
      const last = i === t.length - 1;
      let say = last && !long ? (tn === 'a' ? 'a' : '') : v || (tn && !last ? tn : '');
      const nun = last && !long && tn === 'a' ? 'ন' : '';
      const hz = HAMZA.includes(c) || c === 'ع';
      if (hz) {
        if (say) { V(say, true); out += nun; if (nun) prev = 'c'; }
        else if (!last) { out += "'"; prev = 'c'; }
        else if (c === 'ع') { out += "'"; prev = 'c'; }
        continue;
      }
      if (c === 'ي') {
        if (!say) { if (prev === 'a') { out += 'ই'; prev = 'c'; } else if (prev === 'i') { /* iyy at the end: a long i already said */ } else { out += 'ই'; prev = 'i'; } continue; }
        if (sh && prev === 'i') out += 'য়্য'; else if (sh) out += 'ইয়'; else out += prev && prev !== 'c' ? 'য়' : 'ইয়';
        prev = 'c'; V(say); out += nun; continue;
      }
      if (c === 'و') {
        if (!say) { if (prev !== 'u') out += prev === 'a' ? 'ও' : 'উ'; prev = prev === 'a' ? 'c' : 'u'; continue; }
        out += 'ওয়'; prev = 'c'; V(say); out += nun; continue;
      }
      const k = AC[c]; if (!k) continue;
      out += sh && prev ? (last && !say ? `${k}্${k}` : `${k}্${k}`) : k; prev = 'c'; V(say); out += nun;
    }
    return out.replace(/''/g, "'").replace(/ইয়ু/g, 'ইউ').trim();
  }
  // small words read in full, and loan words or names (their sounds are not in Arabic letters) come from the table
  const AR_FN = new Set('هو هي ثم أين كيف الذي التي له لها لك لكم لنا به بها فيه فيها منه منها عليه عليها إليه إليها أنا أنت نحن هم هن هذا هذه ذلك تلك كان كانت ليس ليست بعد قبل بين نحو عند مع مما لماذا ماذا ما لا في على إلى حتى إذا إذن هل أيها أيتها هنا هناك الله والله لله بالله إله تحت فوق حول دون ولا وما وفي وهو وهي أو أم قد لم لن كم'.split(' '));
  const AR_VOW = { 'مَنْ': 'মান', 'مَنِ': 'মান', 'مِنْ': 'মিন', 'مِنَ': 'মিনা', 'مِنِ': 'মিন', 'أَنَّ': 'আন্না', 'إِنَّ': 'ইন্না', 'أَنْ': 'আন', 'إِنْ': 'ইন', 'وَمَنْ': 'ওয়া মান', 'وَمِنْ': 'ওয়া মিন', 'وَمِنَ': 'ওয়া মিনা', 'لَكِنْ': 'লাকিন', 'لَكِنَّ': 'লাকিন্না', 'وَلَكِنْ': 'ওয়া লাকিন', 'لِأَنَّ': 'লিআন্না', 'عَنِ': 'আনি', 'بِمَ': 'বিমা', 'لِمَ': 'লিমা' };
  const AR_LOAN = /[টঠডঢপচছভঝঘংধথড়]/;

  function arWord(w) {
    const k = strip(w), marks = (w.match(/[\u064B-\u0652\u0670]/g) || []).length, n = w.replace(/\u0651/g, '');
    if (AR_VOW[w]) return AR_VOW[w];
    if (AR[k] && (AR_FN.has(k) || AR_LOAN.test(AR[k]) || k.length <= 2)) return AR[k];
    if (marks * 2.3 >= k.length) return arTranslit(w);
    if (AR[k]) return AR[k];
    const pre = { 'و': 'ওয়া ', 'ب': 'বি', 'ل': 'লি', 'ف': 'ফা' };
    if (pre[k[0]] && AR[k.slice(1)]) return pre[k[0]] + AR[k.slice(1)];
    return marks ? arTranslit(w) : '';
  }
  window.pronAr = text => {
    let s = String(text).replace(/\*\*/g, '').replace(/\{([^{}\/]+)\/([^{}]+)\}/g, ' $1 ÷ $2 ');
    const out = [];
    const re = /(\d+(?:,\d{3})*(?:\.\d+)?)|([\u0621-\u064A\u0671\u064B-\u0652\u0640\u0670]+)|([A-Za-z]+)|([=+−×÷%°²³<>⟂∠])|(-)(?=\s*\d)|([.,!?;:()"،؟؛])/g;
    let m, prevNum = false;
    while ((m = re.exec(s))) {
      if (m[1]) { out.push(arNum(m[1])); prevNum = true; continue; }
      if (m[2]) { const r = arWord(m[2]); if (r) out.push(r); prevNum = false; continue; }
      if (m[3] && TITLES[m[3].toLowerCase()] && /^[A-Z]/.test(m[3])) { out.push(TITLES[m[3].toLowerCase()]); if (s[re.lastIndex] === '.') re.lastIndex++; prevNum = false; continue; }
      if (m[3]) { const w = m[3]; out.push(w.length <= 3 ? w.toLowerCase().split('').map(c => LETTER[c]).join('-') : (window.pronEn ? window.pronEn(w) : w)); prevNum = /^[a-z]$/.test(w) ? false : prevNum; continue; }
      if (m[4]) { const v = AR_SYM[m[4]]; if (v) out.push(v); prevNum = false; continue; }
      if (m[5]) { out.push('নাকিস'); continue; }
      if (m[6]) {
        if (m[6] === ':' && prevNum) { out.push('ইলা'); continue; }
        const p = { '،': ',', '؟': '?', '؛': ';' }[m[6]] || m[6];
        if (out.length && /[.,!?;:]/.test(p)) out[out.length - 1] += p;
        prevNum = false;
      }
    }
    return out.join(' ').replace(/\s+([.,!?;:])/g, '$1').trim();
  };
})();
