// Sound for the animations: soft chimes (Web Audio) and spoken captions (the browser's own voices, Web Speech).
// Nothing is downloaded. Sound is on by default and the reader can turn it off; the choice is remembered.
(() => {
  let ctx = null;
  const KEY = 'aal.sound';
  const get = () => { try { return localStorage.getItem(KEY) !== 'off'; } catch (e) { return true; } };
  const S = {
    on: get(),
    set(v) { S.on = v; try { localStorage.setItem(KEY, v ? 'on' : 'off'); } catch (e) {} if (!v) S.hush(); },
    audio() {
      if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ctx = new AC(); }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    },
    tone(f, t, d, type = 'sine', vol = 0.12) {
      const a = S.audio(); if (!a) return;
      const o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.value = f; o.connect(g); g.connect(a.destination);
      const s = a.currentTime + t; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + d);
      o.start(s); o.stop(s + d + 0.05);
    },
    slide(f1, f2, t, d, type = 'sine', vol = 0.08) {
      const a = S.audio(); if (!a) return;
      const o = a.createOscillator(), g = a.createGain();
      o.type = type; o.connect(g); g.connect(a.destination);
      const s0 = a.currentTime + t; o.frequency.setValueAtTime(f1, s0); o.frequency.exponentialRampToValueAtTime(f2, s0 + d);
      g.gain.setValueAtTime(0, s0); g.gain.linearRampToValueAtTime(vol, s0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s0 + d);
      o.start(s0); o.stop(s0 + d + 0.05);
    },
    chime(kind) {
      if (!S.on) return;
      if (kind === 'scene') { S.tone(660, 0, 0.35, 'triangle'); S.tone(990, 0.12, 0.45, 'sine', 0.08); }
      else if (kind === 'done') { [523, 659, 784, 1047].forEach((f, i) => S.tone(f, i * 0.12, 0.5, 'triangle', 0.1)); }
      else if (kind === 'pop') { S.tone(880, 0, 0.12, 'sine', 0.06); }
      else if (kind === 'tick') { S.tone(1200, 0, 0.08, 'square', 0.03); }
      else if (kind === 'right') { S.tone(784, 0, 0.18, 'triangle', 0.14); S.tone(1175, 0.11, 0.35, 'triangle', 0.13); }   // bright rising ding-ding
      else if (kind === 'wrong') { S.slide(260, 150, 0, 0.38, 'sawtooth', 0.05); S.slide(250, 140, 0.02, 0.38, 'square', 0.03); } // soft low buzz, not harsh
      else if (kind === 'win') { [523, 659, 784, 1047, 1319].forEach((f, i) => S.tone(f, i * 0.1, 0.45, 'triangle', 0.1)); }
      else if (kind === 'try') { S.tone(392, 0, 0.3, 'triangle', 0.1); S.tone(523, 0.18, 0.4, 'triangle', 0.1); }
    },
    voices() { return window.speechSynthesis ? speechSynthesis.getVoices() : []; },
    // A standard, warm female voice: Bangla (Bangladesh first), else British English. Male voices are avoided.
    pick(lang) {
      const v = S.voices();
      const male = /male(?!.*female)|\b(ryan|george|daniel|thomas|arthur|oliver|alfie|elliot|noah|ethan|guy|bashkar|pradeep|ravi|hemant|prabhat|aditya|madhur)\b/i;
      const fem = /female|woman|\b(nabanita|tanishaa|sonia|libby|hazel|susan|kate|serena|martha|stephanie|fiona|moira|tessa|karen|catherine|neerja|heera|veena|swara|zira|aria|jenny|samantha|victoria|google)\b/i;
      const score = (x, want) => {
        let sc = 0;
        if (want.test(x.lang)) sc += 100; else return -1;
        if (fem.test(x.name)) sc += 30;
        if (male.test(x.name) && !/female/i.test(x.name)) sc -= 60;
        if (/natural|neural|online|premium|enhanced/i.test(x.name)) sc += 15;
        if (x.localService === false) sc += 3;
        return sc;
      };
      const best = wants => { let b = null, bs = -1; for (const w of wants) for (const x of v) { const s2 = score(x, w.re) + w.bonus; if (s2 > bs) { bs = s2; b = x; } } return bs >= 0 ? b : null; };
      if (lang === 'en') return best([{ re: /^en[-_]GB/i, bonus: 20 }, { re: /^en[-_](IN|IE|AU|NZ)/i, bonus: 10 }, { re: /^en/i, bonus: 0 }]);
      return best([{ re: /^bn[-_]BD/i, bonus: 20 }, { re: /^bn/i, bonus: 0 }]);
    },
    clean(s) {
      return String(s || '').replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '$1/$2').replace(/\*\*/g, '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').replace(/\s+/g, ' ').trim();
    },
    // Speak a trilingual text. Bangla when the device has a Bangla voice; otherwise English (British first).
    say(t, done, mode) {
      S.hush();
      const fin = () => { if (done) { const d = done; done = null; d(); } };
      if (!S.on || !window.speechSynthesis || !t) return fin();
      const want = mode === 'en' ? ['en', 'bn'] : ['bn', 'en'];
      let lang = null, voice = null;
      for (const l of want) { const v = S.pick(l); if (v && t[l]) { lang = l; voice = v; break; } }
      if (!voice) return fin();
      const u = new SpeechSynthesisUtterance(S.clean(t[lang]));
      try { u.voice = voice; } catch (e) {} u.lang = voice.lang; u.rate = lang === 'en' ? 0.88 : 0.85; u.pitch = 0.84;          // a little lower = a fuller, steadier voice
      u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
    },
    // Wrap a caption in a teacher's words: an opening for the first step, a link for the middle ones, a recap at the end.
    teach(t, i, n, title) {
      if (!t) return t;
      const mid = [['এবার দেখো, ', 'Now look: '], ['খেয়াল করো, ', 'Notice this: '], ['তারপর, ', 'Next, '], ['আরেকটি কথা, ', 'One more thing: ']];
      let bnP = '', enP = '', bnE = '', enE = '';
      if (i === 0) { bnP = title && title.bn ? `চলো, আজ আমরা শিখব: ${title.bn}। প্রথমে, ` : 'চলো, শুরু করি। প্রথমে, '; enP = title && title.en ? `Let's learn: ${title.en}. First, ` : "Let's begin. First, "; }
      else if (i === n - 1) { bnP = 'আর শেষে, '; enP = 'And finally, '; }
      else { const m = mid[(i - 1) % mid.length]; bnP = m[0]; enP = m[1]; }
      if (i === n - 1) { bnE = ' খুব ভালো! এবার নিজের ভাষায় একবার বলো তো, কী শিখলে।'; enE = ' Well done! Now say in your own words what you have learned.'; }
      return { bn: bnP + (t.bn || '') + bnE, en: t.en ? enP + t.en + enE : '' };
    },
    hush() { if (window.speechSynthesis) speechSynthesis.cancel(); },
    button() { return `<button class="navbtn snd" type="button" data-snd aria-pressed="${S.on}" title="শব্দ চালু/বন্ধ">${S.on ? '🔊 শব্দ' : '🔇 শব্দ বন্ধ'}</button>`; },
    wire(root) {
      root.querySelectorAll('[data-snd]').forEach(b => b.addEventListener('click', () => {
        S.set(!S.on); document.querySelectorAll('[data-snd]').forEach(x => { x.textContent = S.on ? '🔊 শব্দ' : '🔇 শব্দ বন্ধ'; x.setAttribute('aria-pressed', S.on); });
      }));
    },
  };
  if (window.speechSynthesis) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); }
  window.AalSound = S;
})();
