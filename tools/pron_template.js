// Bangla-script pronunciation guides for English and Arabic text.
// English: CMU Pronouncing Dictionary converted to Bangla script, plus hand-written names and local words.
// Arabic: hand-written Bangla transliteration per word (pausal reading, without case endings).
(() => {
  const EN = __EN__;
  const AR = __AR__;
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

  function enWord(w) {
    const lw = w.toLowerCase();
    if (w.length >= 2 && w.length <= 3 && /^[A-Z]+$/.test(w)) return lw.split('').map(c => LETTER[c]).join('-');
    if (EN[lw]) return EN[lw];
    if (lw.endsWith("'s") && EN[lw.slice(0, -2)]) return EN[lw.slice(0, -2)] + 'স';
    if (w.length <= 3 && /^[A-Z]+$/.test(w) && w !== 'I') return w.toLowerCase().split('').map(c => LETTER[c]).join('-');
    if (lw.length === 1) return LETTER[lw] || lw;
    return lw.split('').map(c => LETTER[c] || '').join('-');
  }
  window.pronEn = text => {
    let s = String(text).replace(/\*\*/g, '').replace(/\{([^{}\/]+)\/([^{}]+)\}/g, ' $1 over $2 ');
    const out = [];
    const re = /(\d+)(st|nd|rd|th)\b|(\d+(?:,\d{3})*(?:\.\d+)?)|([A-Za-z]+(?:'[a-z]+)?)|([=+−×÷%°²³<>⟂∠])|(-)(?=\s*\d)|([.,!?;:()"])/g;
    let m, prevNum = false;
    while ((m = re.exec(s))) {
      if (m[1]) { out.push((ORD[+m[1]] || enNum(m[1]) + 'th').split(' ').map(enWord).join(' ')); prevNum = true; continue; }
      if (m[3]) { out.push(enNum(m[3]).split(' ').map(enWord).join(' ')); prevNum = true; continue; }
      if (m[4]) {
        const w = m[4];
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
  function arWord(w) {
    const k = strip(w);
    if (AR[k]) return AR[k];
    // fallback: prefix و / ب / ل / ف + known word
    const pre = { 'و': 'ওয়া ', 'ب': 'বি', 'ل': 'লি', 'ف': 'ফা' };
    if (pre[k[0]] && AR[k.slice(1)]) return pre[k[0]] + AR[k.slice(1)];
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
