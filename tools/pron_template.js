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
  // Rule-based reading of fully vowelled Arabic (with harakat) in Bangla script, pausal style.
  // Used only when a word is not in the hand-made table.
  const AC = { 'ب': 'ব', 'ت': 'ত', 'ث': 'স', 'ج': 'জ', 'ح': 'হ', 'خ': 'খ', 'د': 'দ', 'ذ': 'য', 'ر': 'র', 'ز': 'য', 'س': 'স', 'ش': 'শ', 'ص': 'স', 'ض': 'দ', 'ط': 'ত', 'ظ': 'য', 'غ': 'গ', 'ف': 'ফ', 'ق': 'ক', 'ك': 'ক', 'ل': 'ল', 'م': 'ম', 'ن': 'ন', 'ه': 'হ', 'ة': 'ত', 'پ': 'প', 'چ': 'চ', 'گ': 'গ', 'ڤ': 'ভ' };
  const SUN = 'تثدذرزسشصضطظلن';
  const HAMZA = 'ءأإآؤئٱ';
  const VS = { a: 'া', i: 'ি', u: 'ু', A: 'া', I: 'ী', U: 'ূ' }, VI = { a: 'আ', i: 'ই', u: 'উ', A: 'আ', I: 'ঈ', U: 'ঊ' };
  function arTranslit(word) {
    // tokens: [base letter, marks]
    const t = []; for (const ch of word) { if (/[\u064B-\u0652\u0670]/.test(ch)) { if (t.length) t[t.length - 1].m += ch; } else if (ch !== '\u0640') t.push({ c: ch, m: '' }); }
    if (!t.length) return '';
    let out = '', i = 0;
    const vowel = m => /\u064E/.test(m) ? 'a' : /\u0650/.test(m) ? 'i' : /\u064F/.test(m) ? 'u' : /\u064B/.test(m) ? 'an' : /\u064D/.test(m) ? 'in' : /\u064C/.test(m) ? 'un' : /\u0670/.test(m) ? 'A' : '';
    // prefixes before the article: و ف ب ك ل (one letter with a short vowel)
    const art = j => t[j] && (t[j].c === 'ا' || t[j].c === 'ٱ') && t[j + 1] && t[j + 1].c === 'ل' && t.length > j + 3;
    if (['و', 'ف', 'ب', 'ك', 'ل'].includes(t[0].c) && vowel(t[0].m) && t[1] && (art(1) || (t[0].c === 'ل' && t[1].c === 'ل'))) {
      const v = vowel(t[0].m); out += t[0].c === 'و' ? 'ওয়া' : AC[t[0].c] + VS[v[0]]; i = 1;
      if (t[0].c === 'ل' && t[1].c === 'ل') { i = 1; t.splice(1, 0, { c: 'ا', m: '' }); }
    }
    if (art(i)) {
      const nx = t[i + 2];
      if (SUN.includes(nx.c) && /\u0651/.test(nx.m)) { out += (out ? 'ল' : 'আ') + (out ? '' : '') ; out = out.endsWith('ল') ? out.slice(0, -1) + AC[nx.c] + '-' : out + AC[nx.c] + '-'; nx.m = nx.m.replace('\u0651', ''); }
      else out += (out ? 'ল-' : 'আল-');
      i += 2;
    }
    if (!out && t[0].c === 'و' && vowel(t[0].m) === 'a' && t.length > 3 && t[1].c !== 'ا') { out = 'ওয়া '; i = 1; }
    let first = out === '' || out.endsWith('-') || out.endsWith(' ');
    for (; i < t.length; i++) {
      const { c, m } = t[i], nx = t[i + 1], last = i === t.length - 1;
      let v = vowel(m); const sh = /\u0651/.test(m);
      // tanwin -an written before a final alif
      if (v === 'an' && nx && nx.c === 'ا' && i + 1 === t.length - 1) { i++; }
      // long vowels
      if (v === 'a' && nx && (nx.c === 'ا' || nx.c === 'ى') && !vowel(nx.m)) { v = 'A'; i++; }
      else if (v === 'i' && nx && nx.c === 'ي' && !vowel(nx.m) && !/\u0651/.test(nx.m)) { v = 'I'; i++; }
      else if (v === 'u' && nx && nx.c === 'و' && !vowel(nx.m) && !/\u0651/.test(nx.m)) { v = 'U'; i++; }
      const lastNow = i === t.length - 1;
      if (c === 'ا' || c === 'ى' || c === 'ٱ') { if (first) { out += VI[v === 'A' ? 'A' : (v || 'a')[0]] || 'আ'; } else if (!v) out += 'া'; first = false; continue; }
      if (c === 'آ') { out += first ? 'আ' : 'আ'; first = false; continue; }
      if (HAMZA.includes(c) || c === 'ع') {
        if (lastNow && !first) { out += "'"; first = false; continue; }
        if (v) out += (c === 'ع' && !first ? "'" : '') === "'" ? VI[v[0]] : VI[v[0] === 'a' ? 'a' : v[0]] ;
        else if (!first) out += "'";
        if (v === 'A' || v === 'I' || v === 'U') { out = out.slice(0, -1) + VI[v]; }
        first = false; continue;
      }
      if (c === 'ة') { if (!/া$/.test(out)) out += 'া'; first = false; continue; }
      let cons = c === 'و' ? 'ওয়' : c === 'ي' ? 'য়' : AC[c];
      if (!cons) { first = false; continue; }
      if (c === 'و' && !v && !first) { out += 'ও'; continue; }           // diphthong aw / glide
      if (c === 'ي' && !v && !first) { out += 'ই'; continue; }           // diphthong ay
      if (first && c === 'ي') cons = 'ইয়';
      if (first && c === 'و') cons = 'ওয়';
      let base = sh ? (c === 'ي' ? 'য়্য' : cons + '্' + cons) : cons;
      if (sh && c === 'و') base = 'ওয়্‌ওয়';
      // pausal ending: drop final short vowel and tanwin (except -an → ান)
      if (lastNow || (nx && nx.c === 'ة' && i + 1 === t.length - 1)) {
        if (nx && nx.c === 'ة') { out += base + 'া'; i++; first = false; continue; }
        if (v === 'an') { out += base + 'ান'; first = false; continue; }
        if (v === 'A' || v === 'I' || v === 'U') { out += base + VS[v]; first = false; continue; }
        out += base; first = false; continue;
      }
      if (v === 'an' || v === 'in' || v === 'un') v = v[0];
      if (c === 'و' && v) { out += (v === 'a' || v === 'A') ? 'ওয়া' : v === 'i' || v === 'I' ? 'উই' : 'উ'; first = false; continue; }
      out += base + (v ? VS[v] : '');
      first = false;
    }
    return out.replace(/্$/, '');
  }

  function arWord(w) {
    const k = strip(w);
    if (AR[k]) return AR[k];
    // fallback: prefix و / ب / ل / ف + known word
    const pre = { 'و': 'ওয়া ', 'ب': 'বি', 'ل': 'লি', 'ف': 'ফা' };
    if (pre[k[0]] && AR[k.slice(1)]) return pre[k[0]] + AR[k.slice(1)];
    // a vowelled word not in the table: read it by rule
    const marks = (w.match(/[\u064B-\u0652\u0670]/g) || []).length;
    if (marks && marks * 3 >= k.length) return arTranslit(w);
    return '';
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
