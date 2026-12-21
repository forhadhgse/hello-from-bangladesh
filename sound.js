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
    chime(kind) {
      if (!S.on) return;
      if (kind === 'scene') { S.tone(660, 0, 0.35, 'triangle'); S.tone(990, 0.12, 0.45, 'sine', 0.08); }
      else if (kind === 'done') { [523, 659, 784, 1047].forEach((f, i) => S.tone(f, i * 0.12, 0.5, 'triangle', 0.1)); }
      else if (kind === 'pop') { S.tone(880, 0, 0.12, 'sine', 0.06); }
      else if (kind === 'tick') { S.tone(1200, 0, 0.08, 'square', 0.03); }
    },
    voices() { return window.speechSynthesis ? speechSynthesis.getVoices() : []; },
    pick(lang) {
      const v = S.voices();
      if (lang === 'en') return v.find(x => /en[-_]GB/i.test(x.lang)) || v.find(x => /en[-_](IN|AU|IE|NZ)/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null;
      return v.find(x => /^bn/i.test(x.lang)) || null;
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
      u.voice = voice; u.lang = voice.lang; u.rate = lang === 'en' ? 0.95 : 0.9; u.pitch = 1.05;
      u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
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
