// Aalonova video lessons: an illustrated, narrated scene film that plays like a video
// (play/pause, seek, time, sound, speed, subtitles, full screen) but is drawn live in the page,
// so it costs a few kilobytes instead of megabytes. Narration: a recorded voice file with line times
// (made by tools/narrate.py), or, when there is none, the device's own voice line by line.
(() => {
  const W = 1280, H = 720;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const C = { ink: '#14213D', navy: '#13254F', sun: '#F5A623', teal: '#0E9F87', coral: '#EF5B4B', leaf: '#3FA34D', leaf2: '#2E7D32', sky: '#BFE3F7', skin: '#E8B48C', skin2: '#C98B63', hair: '#1F1A17', paper: '#FFFDF7', wood: '#B07B45', wood2: '#8A5A2C', soil: '#7A4E2D', pot: '#D9683B', grey: '#9AA5B1' };

  // ---------- backgrounds (1280 x 720) ----------
  const BG = {
    room: () => `<rect width="1280" height="720" fill="#FCEFD9"/><rect y="540" width="1280" height="180" fill="#E2C49A"/><rect y="536" width="1280" height="8" fill="#C9A577"/>
      <rect x="140" y="110" width="330" height="290" rx="10" fill="#9ED3F2" stroke="#FFFFFF" stroke-width="16"/><line x1="305" y1="110" x2="305" y2="400" stroke="#fff" stroke-width="10"/><line x1="140" y1="255" x2="470" y2="255" stroke="#fff" stroke-width="10"/>
      <circle cx="400" cy="175" r="34" fill="#FFE08A"/><rect x="120" y="398" width="370" height="18" rx="6" fill="#E9D3B0"/>`,
    dark: () => `<rect width="1280" height="720" fill="#3C3F58"/><rect y="540" width="1280" height="180" fill="#2C2E42"/><rect x="0" y="0" width="1280" height="720" fill="url(#vgShade)"/>`,
    split: () => `<rect width="640" height="720" fill="#FFF1D6"/><rect x="640" width="640" height="720" fill="#3C3F58"/><rect y="560" width="640" height="160" fill="#E2C49A"/><rect x="640" y="560" width="640" height="160" fill="#2C2E42"/>
      <circle cx="120" cy="110" r="60" fill="#FFD66B"/><g stroke="#FFD66B" stroke-width="6" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<line x1="${120 + Math.cos(r) * 78}" y1="${110 + Math.sin(r) * 78}" x2="${120 + Math.cos(r) * 98}" y2="${110 + Math.sin(r) * 98}"/>`; }).join('')}</g>
      <circle cx="1150" cy="110" r="44" fill="#E6E9F5"/><circle cx="1170" cy="96" r="40" fill="#3C3F58"/>`,
    garden: () => `<rect width="1280" height="720" fill="#CDEBFA"/><circle cx="1110" cy="120" r="62" fill="#FFD66B"/><path d="M0 470 Q320 400 640 460 T1280 450 V720 H0Z" fill="#9BD37A"/><rect y="560" width="1280" height="160" fill="#7FBF5E"/>
      <g fill="#fff" opacity=".9"><ellipse cx="260" cy="120" rx="70" ry="26"/><ellipse cx="310" cy="105" rx="46" ry="30"/><ellipse cx="720" cy="90" rx="60" ry="22"/></g>`,
    market: () => `<rect width="1280" height="720" fill="#FFF4E2"/><rect y="560" width="1280" height="160" fill="#E6CFAE"/>
      ${[0, 1, 2].map(i => `<g transform="translate(${90 + i * 400} 150)"><rect width="320" height="360" fill="#FFFFFF" stroke="#E0D2BC" stroke-width="4"/><path d="M-20 0 h360 l-30 70 h-300z" fill="${['#EF5B4B', '#0E9F87', '#F5A623'][i]}"/><path d="M-20 0 h360 l-30 70 h-300z" fill="url(#vgStripe)"/><rect x="20" y="250" width="280" height="110" fill="#F3E3C8"/></g>`).join('')}`,
    board: () => `<rect width="1280" height="720" fill="#EEF3FA"/><rect x="110" y="70" width="1060" height="470" rx="18" fill="#1F4E46" stroke="#B07B45" stroke-width="18"/><rect y="600" width="1280" height="120" fill="#D9C2A0"/>`,
    plain: () => `<rect width="1280" height="720" fill="#F5F7FB"/><circle cx="1120" cy="120" r="180" fill="#E6ECFA"/><circle cx="140" cy="640" r="200" fill="#E2F5F0"/>`,
    lab: () => `<rect width="1280" height="720" fill="#EAF4F7"/><rect y="500" width="1280" height="40" fill="#8FA3B3"/><rect y="540" width="1280" height="180" fill="#D6E2EA"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${120 + i * 270}" y="110" width="200" height="130" rx="8" fill="#FFFFFF" stroke="#C7D6E0" stroke-width="4"/>`).join('')}`,
  };
  const DEFS = `<defs><linearGradient id="vgShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
    <pattern id="vgStripe" width="40" height="70" patternUnits="userSpaceOnUse"><rect width="20" height="70" fill="#fff" opacity=".35"/></pattern>
    <filter id="vgSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".18"/></filter></defs>`;

  // ---------- props: each drawn in a box about 200 wide, standing on y=200 (its feet / base) ----------
  const kid = (o = {}) => { const g = o.g === 'boy', sh = o.shirt || (g ? '#3B82F6' : '#EF5B4B'), sk = o.skin || C.skin;
    const arm = o.pose === 'point' ? `<path d="M128 104 L178 74" stroke="${sk}" stroke-width="14" stroke-linecap="round"/>` : o.pose === 'think' ? `<path d="M128 104 Q150 92 120 70" stroke="${sk}" stroke-width="14" stroke-linecap="round" fill="none"/>` : o.pose === 'write' ? `<path d="M128 106 L150 128" stroke="${sk}" stroke-width="14" stroke-linecap="round"/>` : `<path d="M128 104 L142 150" stroke="${sk}" stroke-width="14" stroke-linecap="round"/>`;
    return `<g><path d="M72 104 L58 150" stroke="${sk}" stroke-width="14" stroke-linecap="round"/>${arm}
      <path d="M70 100 Q100 88 130 100 L136 170 H64Z" fill="${sh}"/><rect x="76" y="168" width="18" height="32" rx="6" fill="${C.navy}"/><rect x="106" y="168" width="18" height="32" rx="6" fill="${C.navy}"/>
      <circle cx="100" cy="62" r="30" fill="${sk}"/>${g ? `<path d="M70 58 Q72 26 100 28 Q130 26 130 58 Q118 42 100 44 Q82 42 70 58Z" fill="${C.hair}"/>` : `<path d="M68 66 Q66 26 100 26 Q134 26 132 66 Q128 44 100 42 Q76 44 72 70 Q70 92 64 96 Q60 80 68 66Z" fill="${C.hair}"/><circle cx="132" cy="44" r="9" fill="${C.coral}"/>`}
      <circle cx="90" cy="64" r="3.5" fill="${C.ink}"/><circle cx="110" cy="64" r="3.5" fill="${C.ink}"/>${o.mood === 'wow' ? `<ellipse cx="100" cy="78" rx="5" ry="6" fill="#B23A3A"/>` : `<path d="M91 76 Q100 84 109 76" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`}
      ${o.pose === 'write' ? `<rect x="138" y="122" width="44" height="34" rx="4" fill="#fff" stroke="${C.grey}" stroke-width="3"/>` : ''}</g>`; };
  const P = {
    girl: o => kid({ ...o, g: 'girl' }),
    boy: o => kid({ ...o, g: 'boy' }),
    teacher: o => `<g><path d="M66 104 L50 156" stroke="${C.skin2}" stroke-width="14" stroke-linecap="round"/><path d="M134 104 L176 70" stroke="${C.skin2}" stroke-width="14" stroke-linecap="round"/>
      <path d="M64 98 Q100 84 136 98 L146 200 H54Z" fill="#6A5AE0"/><circle cx="100" cy="56" r="30" fill="${C.skin2}"/><path d="M68 56 Q70 22 100 22 Q132 22 132 56 Q132 34 100 36 Q72 36 68 56Z" fill="${C.hair}"/>
      <circle cx="90" cy="58" r="3.5" fill="${C.ink}"/><circle cx="110" cy="58" r="3.5" fill="${C.ink}"/><path d="M91 70 Q100 78 109 70" stroke="${C.ink}" stroke-width="3" fill="none"/><circle cx="90" cy="58" r="9" fill="none" stroke="${C.ink}" stroke-width="2"/><circle cx="110" cy="58" r="9" fill="none" stroke="${C.ink}" stroke-width="2"/></g>`,
    pot: o => `<g><path d="M60 140 H140 L130 200 H70Z" fill="${C.pot}"/><rect x="54" y="132" width="92" height="16" rx="5" fill="#C2552C"/><ellipse cx="100" cy="134" rx="40" ry="6" fill="${C.soil}"/></g>`,
    plant: o => { const lean = o.lean || 0, pale = o.pale, col = pale ? '#C9C98A' : C.leaf, col2 = pale ? '#B5B074' : C.leaf2, h = o.h || 1;
      return `<g><path d="M60 140 H140 L130 200 H70Z" fill="${C.pot}"/><rect x="54" y="132" width="92" height="16" rx="5" fill="#C2552C"/>
        <g transform="rotate(${lean} 100 134)"><path d="M100 134 C100 ${134 - 50 * h} ${100 + lean} ${134 - 70 * h} ${100 + lean * 1.2} ${134 - 96 * h}" stroke="${col2}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <ellipse cx="${82 + lean * .5}" cy="${134 - 52 * h}" rx="22" ry="10" fill="${col}" transform="rotate(-30 ${82 + lean * .5} ${134 - 52 * h})"/><ellipse cx="${120 + lean * .7}" cy="${134 - 70 * h}" rx="22" ry="10" fill="${col}" transform="rotate(30 ${120 + lean * .7} ${134 - 70 * h})"/>
        ${o.flower ? `<g transform="translate(${100 + lean * 1.2} ${134 - 100 * h})">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse rx="9" ry="15" fill="#F7A21B" transform="rotate(${a}) translate(0 -12)"/>`).join('')}<circle r="9" fill="#E0701B"/></g>` : `<circle cx="${100 + lean * 1.2}" cy="${134 - 98 * h}" r="7" fill="${col}"/>`}</g></g>`; },
    sun: o => `<g><circle cx="100" cy="100" r="46" fill="#FFD66B"/><g stroke="#FFD66B" stroke-width="8" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<line x1="${100 + Math.cos(r) * 60}" y1="${100 + Math.sin(r) * 60}" x2="${100 + Math.cos(r) * 82}" y2="${100 + Math.sin(r) * 82}"/>`; }).join('')}</g></g>`,
    moon: o => `<g><circle cx="100" cy="100" r="44" fill="#E6E9F5"/><circle cx="122" cy="86" r="40" fill="${o.bg || '#3C3F58'}"/></g>`,
    rays: o => `<g opacity=".55">${[0, 1, 2, 3].map(i => `<path d="M0 ${20 + i * 40} L200 ${60 + i * 34}" stroke="#FFE08A" stroke-width="14" stroke-linecap="round"/>`).join('')}</g>`,
    bubble: o => `<g filter="url(#vgSh)"><path d="M20 20 H220 a20 20 0 0 1 20 20 V120 a20 20 0 0 1 -20 20 H90 L50 175 L60 140 H20 a20 20 0 0 1 -20 -20 V40 a20 20 0 0 1 20 -20Z" fill="#fff"/><text x="120" y="${o.t2 ? 72 : 92}" text-anchor="middle" font-size="${o.fs || 34}" font-weight="700" fill="${C.navy}" font-family="Noto Sans Bengali, Anek Bangla, Hind Siliguri, sans-serif">${esc(o.t)}</text>${o.t2 ? `<text x="120" y="112" text-anchor="middle" font-size="${o.fs || 34}" font-weight="700" fill="${C.navy}" font-family="Noto Sans Bengali, Anek Bangla, Hind Siliguri, sans-serif">${esc(o.t2)}</text>` : ''}</g>`,
    think: o => `<g filter="url(#vgSh)"><circle cx="40" cy="190" r="9" fill="#fff"/><circle cx="62" cy="166" r="14" fill="#fff"/><ellipse cx="140" cy="90" rx="120" ry="70" fill="#fff"/><text x="140" y="${o.t2 ? 80 : 102}" text-anchor="middle" font-size="${o.fs || 34}" font-weight="700" fill="${C.navy}" font-family="Noto Sans Bengali, Anek Bangla, Hind Siliguri, sans-serif">${esc(o.t)}</text>${o.t2 ? `<text x="140" y="122" text-anchor="middle" font-size="${o.fs || 34}" font-weight="700" fill="${C.navy}" font-family="Noto Sans Bengali, Anek Bangla, Hind Siliguri, sans-serif">${esc(o.t2)}</text>` : ''}</g>`,
    notebook: o => `<g filter="url(#vgSh)"><rect x="20" y="20" width="160" height="180" rx="10" fill="#fff" stroke="${C.grey}" stroke-width="3"/><rect x="20" y="20" width="22" height="180" rx="6" fill="${C.coral}"/>
      ${[0, 1, 2, 3, 4].map(i => `<line x1="56" y1="${62 + i * 28}" x2="164" y2="${62 + i * 28}" stroke="#D5DEEA" stroke-width="3"/>`).join('')}${(o.ticks || 0) ? [...Array(o.ticks)].map((_, i) => `<path d="M60 ${50 + i * 28} l8 8 l14 -16" stroke="${C.teal}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('') : ''}</g>`,
    calendar: o => `<g filter="url(#vgSh)"><rect x="20" y="30" width="160" height="160" rx="12" fill="#fff"/><rect x="20" y="30" width="160" height="40" rx="12" fill="${C.coral}"/><text x="100" y="60" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" font-family="Noto Sans Bengali, Anek Bangla, sans-serif">${esc(o.t || '৭ দিন')}</text>
      ${[...Array(7)].map((_, i) => `<circle cx="${45 + (i % 4) * 36}" cy="${100 + Math.floor(i / 4) * 42}" r="13" fill="${i < (o.n || 7) ? C.teal : '#E6ECFA'}"/>`).join('')}</g>`,
    chart: o => `<g filter="url(#vgSh)"><rect x="10" y="20" width="200" height="180" rx="12" fill="#fff"/><line x1="36" y1="176" x2="190" y2="176" stroke="${C.ink}" stroke-width="3"/><line x1="36" y1="40" x2="36" y2="176" stroke="${C.ink}" stroke-width="3"/>
      <rect x="60" y="${176 - (o.a || 120)}" width="46" height="${o.a || 120}" rx="6" fill="${C.leaf}"/><rect x="126" y="${176 - (o.b || 40)}" width="46" height="${o.b || 40}" rx="6" fill="#C9C98A"/><text x="83" y="196" text-anchor="middle" font-size="16">☀️</text><text x="149" y="196" text-anchor="middle" font-size="16">🌑</text></g>`,
    magnifier: o => `<g><circle cx="90" cy="90" r="52" fill="#DFF3FF" fill-opacity=".7" stroke="${C.navy}" stroke-width="12"/><path d="M128 128 L180 180" stroke="${C.wood2}" stroke-width="18" stroke-linecap="round"/></g>`,
    check: o => `<g><circle cx="100" cy="100" r="70" fill="${C.teal}"/><path d="M66 102 L92 128 L140 74" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    cross: o => `<g><circle cx="100" cy="100" r="70" fill="${C.coral}"/><path d="M72 72 L128 128 M128 72 L72 128" stroke="#fff" stroke-width="16" stroke-linecap="round"/></g>`,
    question: o => `<g><circle cx="100" cy="100" r="72" fill="${C.sun}"/><text x="100" y="132" text-anchor="middle" font-size="100" font-weight="700" fill="#fff" font-family="Noto Sans Bengali, Anek Bangla, sans-serif">?</text></g>`,
    bulb: o => `<g><circle cx="100" cy="86" r="56" fill="#FFE27A"/><rect x="78" y="136" width="44" height="34" rx="6" fill="${C.grey}"/><path d="M84 96 L100 70 L116 96" stroke="#E0A10B" stroke-width="6" fill="none"/><g stroke="#FFE27A" stroke-width="7" stroke-linecap="round"><line x1="100" y1="6" x2="100" y2="20"/><line x1="24" y1="80" x2="38" y2="82"/><line x1="176" y1="80" x2="162" y2="82"/></g></g>`,
    label: o => { const w = Math.max(120, (o.w || String(o.t || '').length * 18 + 50)); return `<g filter="url(#vgSh)"><rect x="${100 - w / 2}" y="60" width="${w}" height="70" rx="35" fill="${o.bg || C.navy}"/><text x="100" y="106" text-anchor="middle" font-size="${o.fs || 32}" font-weight="700" fill="${o.fg || '#fff'}" font-family="Noto Sans Bengali, Anek Bangla, Hind Siliguri, sans-serif">${esc(o.t)}</text></g>`; },
    step: o => `<g filter="url(#vgSh)"><rect x="0" y="40" width="200" height="120" rx="20" fill="#fff" stroke="${o.on ? C.sun : '#E1E7F0'}" stroke-width="${o.on ? 6 : 3}"/><circle cx="36" cy="100" r="22" fill="${o.on ? C.sun : '#E6ECFA'}"/><text x="36" y="110" text-anchor="middle" font-size="24" font-weight="700" fill="${C.navy}" font-family="Noto Sans Bengali, Anek Bangla, sans-serif">${esc(o.n)}</text>
      <text x="${o.ic ? 120 : 118}" y="${o.ic ? 88 : 108}" text-anchor="middle" font-size="${o.ic ? 30 : 22}">${o.ic || ''}</text><text x="118" y="${o.ic ? 132 : 108}" text-anchor="middle" font-size="${o.fs || 20}" font-weight="700" fill="${C.navy}" font-family="Noto Sans Bengali, Anek Bangla, Hind Siliguri, sans-serif">${esc(o.t)}</text></g>`,
    arrow: o => `<g><path d="M10 100 H160" stroke="${o.c || C.sun}" stroke-width="12" stroke-linecap="round"/><path d="M140 74 L180 100 L140 126" stroke="${o.c || C.sun}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    table: o => `<g><rect x="0" y="120" width="200" height="16" rx="4" fill="${C.wood}"/><rect x="16" y="136" width="12" height="64" fill="${C.wood2}"/><rect x="172" y="136" width="12" height="64" fill="${C.wood2}"/></g>`,
    egg: o => `<g>${[0, 1, 2].map(i => `<ellipse cx="${60 + i * 40}" cy="${150 - (i % 2) * 6}" rx="22" ry="30" fill="${o.c || '#F4E3C8'}" stroke="#D9C2A0" stroke-width="3"/>`).join('')}<rect x="20" y="168" width="160" height="30" rx="8" fill="#C9A577"/></g>`,
    pen: o => `<g transform="rotate(-35 100 100)"><rect x="20" y="88" width="150" height="24" rx="6" fill="${o.c || C.sky2 || '#3B82F6'}"/><path d="M170 88 L196 100 L170 112Z" fill="#E8D3B0"/><rect x="20" y="88" width="26" height="24" fill="${C.navy}"/></g>`,
    clock: o => `<g filter="url(#vgSh)"><circle cx="100" cy="100" r="80" fill="#fff" stroke="${C.navy}" stroke-width="8"/><line x1="100" y1="100" x2="100" y2="52" stroke="${C.navy}" stroke-width="8" stroke-linecap="round"/><line x1="100" y1="100" x2="138" y2="112" stroke="${C.coral}" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="${C.navy}"/></g>`,
    ruler: o => `<g><rect x="0" y="80" width="200" height="40" rx="4" fill="#FFE08A" stroke="#D9A821" stroke-width="3"/>${[...Array(11)].map((_, i) => `<line x1="${10 + i * 18}" y1="80" x2="${10 + i * 18}" y2="${i % 5 ? 94 : 102}" stroke="${C.ink}" stroke-width="2"/>`).join('')}</g>`,
    scale: o => `<g><rect x="94" y="40" width="12" height="140" fill="${C.grey}"/><rect x="60" y="180" width="80" height="14" rx="5" fill="${C.navy}"/><line x1="30" y1="60" x2="170" y2="60" stroke="${C.navy}" stroke-width="8" stroke-linecap="round"/><path d="M10 120 Q30 140 50 120Z M150 120 Q170 140 190 120Z" fill="${C.sun}"/><line x1="30" y1="60" x2="30" y2="120" stroke="${C.grey}" stroke-width="3"/><line x1="170" y1="60" x2="170" y2="120" stroke="${C.grey}" stroke-width="3"/></g>`,
    thermo: o => `<g><rect x="84" y="20" width="32" height="140" rx="16" fill="#fff" stroke="${C.navy}" stroke-width="6"/><circle cx="100" cy="166" r="26" fill="${C.coral}" stroke="${C.navy}" stroke-width="6"/><rect x="94" y="${150 - (o.lv || 80)}" width="12" height="${o.lv || 80}" fill="${C.coral}"/></g>`,
    star: o => `<g><path d="M100 20 L122 76 L182 80 L136 118 L150 178 L100 146 L50 178 L64 118 L18 80 L78 76Z" fill="${C.sun}"/></g>`,
    man: o => `<g transform="translate(-20 -60) scale(1.2)">${kid({ ...o, g: 'boy', shirt: o.shirt || '#0E9F87', skin: C.skin2 })}<path d="M88 72 Q100 66 112 72" stroke="${C.hair}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
    hand: o => { const s = o.big ? 1.3 : 1; return `<g transform="translate(${100 - 100 * s} ${200 - 200 * s}) scale(${s})"><path d="M60 190 Q50 140 58 120 L40 70 Q36 58 48 56 Q58 56 62 68 L74 104 L70 40 Q70 28 82 28 Q94 28 94 40 L96 98 L102 34 Q104 22 116 24 Q128 26 126 38 L120 100 L132 52 Q136 40 148 44 Q158 48 154 60 L140 120 Q166 104 172 112 Q178 120 168 132 L132 170 Q120 190 100 192Z" fill="${o.c || C.skin}" stroke="${C.skin2}" stroke-width="4"/></g>`; },
    sack: o => `<g><path d="M50 60 Q100 40 150 60 L164 190 Q100 206 36 190Z" fill="#E9D7B3" stroke="#B89A66" stroke-width="5"/><path d="M60 62 Q100 78 140 62" stroke="#B89A66" stroke-width="5" fill="none"/><text x="100" y="140" text-anchor="middle" font-size="30" font-weight="700" fill="#7A5A2A" font-family="Noto Sans Bengali, Anek Bangla, sans-serif">${esc(o.t || 'চাল')}</text></g>`,
    stopwatch: o => `<g filter="url(#vgSh)"><rect x="88" y="10" width="24" height="22" rx="4" fill="${C.navy}"/><circle cx="100" cy="112" r="78" fill="#fff" stroke="${C.navy}" stroke-width="10"/><line x1="100" y1="112" x2="100" y2="58" stroke="${C.coral}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="112" r="8" fill="${C.navy}"/>${[...Array(12)].map((_, i) => { const r = i * Math.PI / 6; return `<line x1="${100 + Math.sin(r) * 60}" y1="${112 - Math.cos(r) * 60}" x2="${100 + Math.sin(r) * 68}" y2="${112 - Math.cos(r) * 68}" stroke="${C.navy}" stroke-width="4"/>`; }).join('')}</g>`,
    tape: o => `<g><circle cx="70" cy="120" r="56" fill="#F5C842" stroke="#C99A1E" stroke-width="5"/><circle cx="70" cy="120" r="16" fill="#C99A1E"/><path d="M110 150 H196 V174 H104Z" fill="#FFE08A" stroke="#C99A1E" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${116 + i * 10}" y1="150" x2="${116 + i * 10}" y2="${i % 2 ? 158 : 164}" stroke="${C.ink}" stroke-width="2"/>`).join('')}</g>`,
    weight: o => `<g><path d="M60 190 L76 110 H124 L140 190Z" fill="#5B6478"/><rect x="88" y="90" width="24" height="24" rx="10" fill="none" stroke="#5B6478" stroke-width="8"/><text x="100" y="168" text-anchor="middle" font-size="30" font-weight="700" fill="#fff" font-family="Noto Sans Bengali, Anek Bangla, sans-serif">${esc(o.t || '১ kg')}</text></g>`,
    eye: o => `<g><path d="M20 100 Q100 30 180 100 Q100 170 20 100Z" fill="#fff" stroke="${C.navy}" stroke-width="7"/><circle cx="100" cy="100" r="30" fill="#3B6EA8"/><circle cx="100" cy="100" r="14" fill="${C.ink}"/><circle cx="110" cy="90" r="6" fill="#fff"/></g>`,
    // a picture tile (emoji in a soft card) for everyday things and animals
    emo: o => `<g>${o.plain ? '' : `<circle cx="100" cy="100" r="86" fill="${o.bg || '#FFFFFF'}" filter="url(#vgSh)"/>`}<text x="100" y="${o.plain ? 150 : 132}" text-anchor="middle" font-size="${o.fs || 96}" font-family="Noto Color Emoji, Apple Color Emoji, Segoe UI Emoji, sans-serif">${o.e}</text>${o.t ? `<rect x="${100 - Math.max(60, String(o.t).length * (o.tfs || 26) * .36)}" y="${(o.plain ? 196 : 222) - (o.tfs || 26) * 1.05}" width="${2 * Math.max(60, String(o.t).length * (o.tfs || 26) * .36)}" height="${(o.tfs || 26) * 1.5}" rx="${(o.tfs || 26) * .75}" fill="#FFFFFF" opacity=".95"/><text x="100" y="${o.plain ? 196 : 222}" text-anchor="middle" font-size="${o.tfs || 26}" font-weight="700" fill="${o.fg || C.navy}" font-family="Noto Sans Bengali, Anek Bangla, Hind Siliguri, sans-serif">${esc(o.t)}</text>` : ''}</g>`,
    cell: o => { const pl = o.kind === 'plant'; return `<g filter="url(#vgSh)">${pl ? `<rect x="10" y="30" width="180" height="140" rx="14" fill="#B9E07A" stroke="#5E8C2A" stroke-width="10"/><rect x="24" y="44" width="152" height="112" rx="8" fill="#E9F7D2" stroke="#7FB23A" stroke-width="3"/><rect x="60" y="62" width="80" height="60" rx="26" fill="#CDE8F7" opacity=".9"/>${[[40, 64], [150, 70], [44, 136], [156, 138], [100, 142]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#2E9E46"/>`).join('')}<circle cx="148" cy="104" r="16" fill="#8E6BBF"/><circle cx="148" cy="104" r="6" fill="#5B3F8C"/>`
      : `<ellipse cx="100" cy="100" rx="90" ry="72" fill="#FBD3C7" stroke="#D9826B" stroke-width="5"/><circle cx="104" cy="96" r="24" fill="#8E6BBF"/><circle cx="104" cy="96" r="9" fill="#5B3F8C"/>${[[50, 80], [150, 120], [70, 134], [140, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#E58F75"/>`).join('')}`}</g>`; },
    bricks: o => `<g>${[...Array(4)].map((_, r) => [...Array(4)].map((_, c) => `<rect x="${(r % 2 ? 22 : 0) + c * 46}" y="${40 + r * 32}" width="42" height="28" rx="5" fill="${o.c || '#E9F7D2'}" stroke="${o.s || '#7FB23A'}" stroke-width="3"/>`).join('')).join('')}</g>`,
    particles: o => { const st = o.st || 'solid', pts = []; let k = 0;
      if (st === 'solid') for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) pts.push([52 + c * 32, 64 + r * 32]);
      else if (st === 'liquid') [[50, 120], [86, 128], [122, 118], [156, 126], [64, 152], [100, 156], [136, 150], [70, 92], [112, 96], [150, 92], [48, 160], [160, 158]].forEach(p => pts.push(p));
      else [[40, 50], [140, 40], [90, 90], [160, 120], [50, 140], [110, 160], [70, 30]].forEach(p => pts.push(p));
      return `<g><rect x="20" y="20" width="160" height="160" rx="12" fill="#fff" stroke="${C.navy}" stroke-width="5"/>${st === 'liquid' ? '<rect x="25" y="80" width="150" height="95" rx="6" fill="#DFF1FF"/>' : ''}${pts.map(([x, y]) => `<circle class="pt" cx="${x}" cy="${y}" r="12" fill="${st === 'gas' ? '#9FB6D9' : st === 'liquid' ? '#3B82F6' : '#1F3C88'}" style="animation-delay:${(k++ % 7) * -.3}s"/>`).join('')}</g>`; },
    layers: o => `<g filter="url(#vgSh)"><circle cx="100" cy="100" r="92" fill="#7A5236"/><circle cx="100" cy="100" r="82" fill="#F08A3C"/><circle cx="100" cy="100" r="42" fill="#E5402E"/><circle cx="100" cy="100" r="20" fill="#FFD25A"/><path d="M100 100 L100 8 A92 92 0 0 1 192 100Z" fill="#F5F7FB" opacity="0"/></g>`,
    roots: o => o.kind === 'fibrous'
      ? `<g><rect x="0" y="70" width="200" height="130" fill="#C9A577" opacity=".5"/><path d="M100 70 V10" stroke="${C.leaf2}" stroke-width="8"/><path d="M100 10 l-30 -8 M100 22 l30 -10" stroke="${C.leaf}" stroke-width="10" stroke-linecap="round"/>${[-60, -40, -20, 0, 20, 40, 60].map(d => `<path d="M100 70 Q${100 + d * .5} 130 ${100 + d} 190" stroke="#8A5A2C" stroke-width="5" fill="none"/>`).join('')}</g>`
      : `<g><rect x="0" y="70" width="200" height="130" fill="#C9A577" opacity=".5"/><path d="M100 70 V10" stroke="${C.leaf2}" stroke-width="8"/><ellipse cx="80" cy="16" rx="24" ry="10" fill="${C.leaf}"/><ellipse cx="122" cy="24" rx="24" ry="10" fill="${C.leaf}"/><path d="M100 70 V192" stroke="#8A5A2C" stroke-width="12" stroke-linecap="round"/>${[96, 120, 146, 170].map((y, i) => `<path d="M100 ${y} l${i % 2 ? 34 : -34} 18" stroke="#8A5A2C" stroke-width="4"/>`).join('')}</g>`,
    leafv: o => `<g><path d="M100 190 Q20 120 100 10 Q180 120 100 190Z" fill="${C.leaf}"/>${o.kind === 'parallel' ? [-24, -12, 0, 12, 24].map(d => `<path d="M${100 + d * .4} 180 Q${100 + d} 100 ${100 + d * .4} 20" stroke="#BFE6A7" stroke-width="3" fill="none"/>`).join('')
      : `<path d="M100 186 V18" stroke="#BFE6A7" stroke-width="4"/>${[50, 80, 110, 140].map(y => `<path d="M100 ${y} l-38 -22 M100 ${y} l38 -22" stroke="#BFE6A7" stroke-width="3"/>`).join('')}`}</g>`,
    torch: o => `<g><rect x="10" y="80" width="90" height="40" rx="8" fill="${C.navy}"/><path d="M100 72 L130 60 V140 L100 128Z" fill="#5B6478"/><path d="M130 60 L200 ${40 - (o.w || 0)} V${160 + (o.w || 0)} L130 140Z" fill="#FFE27A" opacity=".55"/></g>`,
    wall: o => `<g><rect x="60" y="0" width="80" height="200" fill="#D9C7A7"/>${o.shadow ? `<text x="100" y="120" text-anchor="middle" font-size="70" opacity=".75" style="filter:brightness(0)">${o.shadow}</text>` : ''}</g>`,
    mirror: o => `<g><rect x="90" y="10" width="20" height="180" rx="6" fill="#BFE3F7" stroke="${C.navy}" stroke-width="5"/><path d="M0 40 L96 100" stroke="#F5A623" stroke-width="7" stroke-linecap="round"/><path d="M96 100 L0 160" stroke="#F5A623" stroke-width="7" stroke-dasharray="12 8" stroke-linecap="round"/><path d="M14 150 l-14 10 l18 2" stroke="#F5A623" stroke-width="6" fill="none"/></g>`,
    glasspencil: o => `<g><rect x="40" y="20" width="120" height="170" rx="10" fill="#EAF6FF" stroke="${C.navy}" stroke-width="5"/><rect x="44" y="90" width="112" height="96" rx="6" fill="#9FD3F5" opacity=".8"/><path d="M150 0 L104 90" stroke="#F5A623" stroke-width="12" stroke-linecap="round"/><path d="M92 90 L60 172" stroke="#F5A623" stroke-width="12" stroke-linecap="round"/></g>`,
    rainbow: o => `<g>${['#EF5B4B', '#F5A623', '#F7D23E', '#3FA34D', '#3B82F6', '#6A5AE0'].map((c, i) => `<path d="M${10 + i * 10} 180 A${90 - i * 10} ${90 - i * 10} 0 0 1 ${190 - i * 10} 180" stroke="${c}" stroke-width="10" fill="none"/>`).join('')}</g>`,
    eyed: o => `<g filter="url(#vgSh)"><circle cx="110" cy="100" r="80" fill="#fff" stroke="${C.navy}" stroke-width="5"/><path d="M140 30 A80 80 0 0 1 140 170" stroke="#EF5B4B" stroke-width="10" fill="none"/><ellipse cx="38" cy="100" rx="10" ry="34" fill="#9FD3F5" stroke="${C.navy}" stroke-width="3"/><ellipse cx="54" cy="100" rx="9" ry="22" fill="#F5D88A" stroke="${C.navy}" stroke-width="3"/><path d="M-40 70 L54 100 L182 120 M-40 130 L54 100 L182 80" stroke="#F5A623" stroke-width="4" fill="none" stroke-dasharray="8 6"/><path d="M190 100 h10" stroke="${C.navy}" stroke-width="10"/></g>`,
    wave: o => `<g><path d="M0 100 ${[...Array(8)].map((_, i) => `q12.5 ${i % 2 ? 30 : -30} 25 0`).join(' ')}" stroke="${o.c || C.sky2 || '#3B82F6'}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`,
    lever: o => `<g><path d="M70 196 L100 146 L130 196Z" fill="#C2552C"/><g transform="rotate(${o.tilt == null ? -12 : o.tilt} 100 140)"><rect x="-10" y="132" width="220" height="14" rx="6" fill="#C9A24A"/><rect x="-6" y="80" width="58" height="52" rx="14" fill="#8D8D8D"/></g><path d="M200 70 v40 m-12 -12 l12 14 l12 -14" stroke="${C.coral}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`,
    pulley: o => `<g><rect x="20" y="0" width="160" height="12" fill="${C.wood2}"/><line x1="100" y1="12" x2="100" y2="30" stroke="${C.grey}" stroke-width="6"/><circle cx="100" cy="50" r="24" fill="#fff" stroke="${C.navy}" stroke-width="7"/><line x1="76" y1="50" x2="76" y2="150" stroke="#8A5A2C" stroke-width="4"/><line x1="124" y1="50" x2="124" y2="190" stroke="#8A5A2C" stroke-width="4"/><path d="M60 150 H92 L88 190 H64Z" fill="#3B82F6"/><path d="M124 190 l-8 -10 m8 10 l8 -10" stroke="${C.coral}" stroke-width="5"/></g>`,
    ramp: o => `<g><path d="M0 196 L200 196 L200 90Z" fill="#C9A577" stroke="#8A5A2C" stroke-width="4"/><g transform="rotate(-28 80 150)"><rect x="60" y="112" width="44" height="40" rx="5" fill="#E0A44A" stroke="#8A5A2C" stroke-width="3"/></g><path d="M40 170 L150 112" stroke="${C.coral}" stroke-width="5" stroke-dasharray="10 7"/></g>`,
    pendulum: o => `<g><rect x="40" y="0" width="120" height="10" fill="${C.wood2}"/><g class="pend"><line x1="100" y1="10" x2="100" y2="150" stroke="${C.navy}" stroke-width="4"/><circle cx="100" cy="160" r="20" fill="${C.sun}"/></g></g>`,
    plate: o => `<g filter="url(#vgSh)"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#E1E7F0" stroke-width="6"/><path d="M100 100 L100 14 A86 86 0 0 1 100 186Z" fill="#8FD18A"/><path d="M100 100 L100 186 A86 86 0 0 1 14 100Z" fill="#F5D88A"/><path d="M100 100 L14 100 A86 86 0 0 1 100 14Z" fill="#F6B49A"/><text x="148" y="108" text-anchor="middle" font-size="34">🥬</text><text x="62" y="152" text-anchor="middle" font-size="30">🍚</text><text x="62" y="70" text-anchor="middle" font-size="30">🐟</text></g>`,
    swirl: o => `<g class="spinme"><circle cx="100" cy="100" r="88" fill="#3B3F6B" opacity=".4"/>${[0, 1, 2].map(i => `<path d="M100 100 m-${30 + i * 25} 0 a${30 + i * 25} ${30 + i * 25} 0 1 1 ${60 + i * 50} 0" stroke="#B8C2E8" stroke-width="5" fill="none" stroke-dasharray="6 10" opacity="${1 - i * .25}"/>`).join('')}<circle cx="100" cy="100" r="16" fill="#FFD66B"/></g>`,
    planets: o => `<g><circle cx="40" cy="100" r="34" fill="#FFD66B"/>${[[90, 6, '#B0A08A'], [118, 9, '#E8B04A'], [150, 11, '#3B82F6'], [182, 8, '#D9683B']].map(([x, r, c]) => `<circle cx="${x}" cy="100" r="${r}" fill="${c}"/>`).join('')}<circle cx="150" cy="100" r="18" fill="none" stroke="#F5A623" stroke-width="3"/></g>`,
    chain: o => `<g>${(o.items || []).map((e, i, a) => `<circle cx="${20 + i * (160 / Math.max(1, a.length - 1))}" cy="100" r="24" fill="#fff" filter="url(#vgSh)"/><text x="${20 + i * (160 / Math.max(1, a.length - 1))}" y="114" text-anchor="middle" font-size="30">${e}</text>`).join('')}</g>`,
    dash: o => `<g><line x1="0" y1="100" x2="${o.len || 200}" y2="${100 + (o.dy || 0)}" stroke="${o.c || C.teal}" stroke-width="7" stroke-dasharray="14 12" stroke-linecap="round"/></g>`,
  };

  // ---------- one film ----------
  function build(V, lang) {
    const lines = []; V.scenes.forEach((s, si) => s.lines.forEach((l, li) => lines.push({ si, li, t: l })));
    return lines;
  }
  const txt = (o, lang) => (o && (lang === 'en' ? (o.en || o.bn) : o.bn)) || '';
  const sayTxt = (o, lang) => (o && (lang === 'en' ? (o.enSay || o.en || o.bn) : (o.bnSay || o.bn))) || '';
  const fmt = (s, lang) => { s = Math.max(0, Math.floor(s)); const m = Math.floor(s / 60), x = String(s % 60).padStart(2, '0'); const t = `${m}:${x}`; return lang === 'en' ? t : t.replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]); };

  function sceneSVG(sc, upto, lang) {
    const items = (sc.items || []).map((it, k) => {
      const [p, x, y, s = 1, at = 0, a = '', o = {}] = it, f = P[p]; if (!f) return '';
      const opts = { ...o }; if (opts.t && typeof opts.t === 'object') opts.t = txt(opts.t, lang); if (opts.t2 && typeof opts.t2 === 'object') opts.t2 = txt(opts.t2, lang);
      const d = o.d != null ? `${o.d}s` : `${(k % 5) * -.6}s`;
      return `<g class="vi${at <= upto ? ' on' : ''}" data-at="${at}" transform="translate(${x} ${y}) scale(${s})" style="transition-delay:${o.d != null ? d : '0s'}"><g class="va ${a ? 'a-' + a : ''}" style="animation-delay:${d}">${f(opts)}</g></g>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="vstage" role="img">${DEFS}${(BG[sc.bg] || BG.plain)()}${items}</svg>`;
  }

  const CSS = `.vmodal{position:fixed;inset:0;z-index:200;background:rgba(10,16,36,.82);display:grid;place-items:center;padding:1rem}
  .vplayer{position:relative;width:min(1100px,100%);aspect-ratio:16/9;background:#0E1C3F;border-radius:18px;overflow:hidden;box-shadow:0 30px 80px -20px rgba(0,0,0,.6);color:#fff;font-family:"Noto Sans Bengali","Hind Siliguri",sans-serif}
  .vplayer:fullscreen{border-radius:0;width:100%;height:100%;aspect-ratio:auto}
  .vstage{position:absolute;inset:0;width:100%;height:100%;display:block}
  .vi{opacity:0;transition:opacity .5s, transform .6s}.vi.on{opacity:1}
  .vi .va{transform-box:fill-box;transform-origin:50% 100%}
  .vi.on .a-pop{animation:vpop .55s cubic-bezier(.3,1.6,.6,1) both}.vi.on .a-bob{animation:vbob 2.6s ease-in-out infinite}.vi.on .a-float{animation:vfloat 3.4s ease-in-out infinite}
  .vi.on .a-grow{animation:vgrow 1.6s ease-out both}.vi.on .a-pulse{animation:vpulse 1.6s ease-in-out infinite;transform-origin:50% 50%}.vi.on .a-sway{animation:vsway 3s ease-in-out infinite}
  .vi.on .a-slide{animation:vslide .8s ease-out both}.vi.on .a-shine{animation:vshine 2.2s ease-in-out infinite}
  @keyframes vpop{0%{transform:scale(.2);opacity:0}100%{transform:scale(1);opacity:1}}@keyframes vbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes vfloat{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-14px) rotate(1deg)}}@keyframes vgrow{0%{transform:scaleY(.2)}100%{transform:scaleY(1)}}
  @keyframes vpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}@keyframes vsway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
  @keyframes vslide{0%{transform:translateX(-60px);opacity:0}100%{transform:none;opacity:1}}@keyframes vshine{0%,100%{opacity:1}50%{opacity:.6}}
  @keyframes vpend{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(22deg)}}.vi.on .pend{animation:vpend 2s ease-in-out infinite;transform-origin:100px 10px;transform-box:view-box}
  @keyframes vjig{0%,100%{transform:translate(0,0)}25%{transform:translate(1.5px,-1px)}75%{transform:translate(-1.5px,1px)}}.vi.on .pt{animation:vjig .5s linear infinite}
  @keyframes vspin{to{transform:rotate(360deg)}}.vi.on .spinme{animation:vspin 12s linear infinite;transform-origin:100px 100px;transform-box:view-box}
  @media (prefers-reduced-motion:reduce){.vi .va,.vi .pend,.vi .pt,.vi .spinme{animation:none!important}}
  .vtop{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;padding:.6rem 1rem;background:linear-gradient(rgba(0,0,0,.45),transparent);font-size:.95rem;pointer-events:none}
  .vtop b{font-weight:600}.vtop .vbrand{opacity:.85}
  .vsub{position:absolute;left:50%;transform:translateX(-50%);bottom:4.2rem;max-width:88%;text-align:center;background:rgba(10,16,36,.78);padding:.35rem .9rem;border-radius:10px;font-size:clamp(.95rem,2.2vw,1.35rem);line-height:1.5}
  .vsub:empty,.vplayer.nocc .vsub{display:none}
  .vbar{position:absolute;left:0;right:0;bottom:0;padding:.4rem .8rem .6rem;background:linear-gradient(transparent,rgba(0,0,0,.65));display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}
  .vbar input[type=range]{flex:1 1 100%;order:-1;accent-color:#F5A623;height:4px;margin:0}
  .vbar button{background:none;border:0;color:#fff;font:inherit;font-size:1.05rem;cursor:pointer;padding:.15rem .4rem;border-radius:6px;min-width:2rem}
  .vbar button:hover{background:rgba(255,255,255,.15)}.vbar .grow{flex:1}.vbar .vtime{font-size:.9rem;font-variant-numeric:tabular-nums}
  .vbar .vcc.on{background:#F5A623;color:#13254F}
  .vbig{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:86px;height:86px;border-radius:50%;border:0;background:rgba(19,37,79,.75);color:#fff;font-size:2.2rem;cursor:pointer;box-shadow:0 0 0 8px rgba(255,255,255,.15)}
  .vplayer.playing .vbig{display:none}
  .vclose{position:fixed;top:1rem;right:1rem;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#13254F;font-size:1.4rem;cursor:pointer;z-index:201}
  .vend{position:absolute;inset:0;display:none;place-items:center;background:rgba(14,28,63,.82);text-align:center;font-size:1.3rem}
  .vplayer.ended .vend{display:grid}.vend button{margin-top:.8rem;font:inherit;font-weight:700;background:#F5A623;color:#13254F;border:0;border-radius:999px;padding:.5rem 1.3rem;cursor:pointer}
  @media (max-width:600px){.vsub{bottom:3.6rem;font-size:.85rem}.vbar button{font-size:.95rem;padding:.1rem .25rem;min-width:1.6rem}.vtop{font-size:.8rem}}`;
  let cssOn = false;

  function open(V, opt = {}) {
    if (!cssOn) { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); cssOn = true; }
    const lang = opt.lang === 'en' ? 'en' : 'bn', lines = build(V, lang), A = opt.audio;
    // line times: from the recording, or estimated from the length of each line (the device voice then holds the clock until it finishes)
    let starts = [], total = 0;
    if (A && A.t && A.t.length === lines.length) { starts = A.t.slice(); total = A.dur; }
    else { let t = 0.6; lines.forEach((l, i) => { if (i && lines[i - 1].si !== l.si) t += 0.6; starts.push(t); t += Math.max(2.4, txt(l.t, lang).length * (lang === 'en' ? 0.068 : 0.085)) + 0.35; }); total = t + 1; }
    // a clip: only scenes seg[0]..seg[1] of the film
    const seg = opt.seg, fi = seg ? lines.findIndex(l => l.si >= seg[0]) : 0, li = seg ? lines.findIndex(l => l.si > seg[1]) : -1;
    let T0 = seg && fi > 0 ? Math.max(0, starts[fi] - .4) : 0, T1 = seg && li >= 0 ? starts[li] - .1 : total, clip = !!seg;
    const box = document.createElement('div'); box.className = 'vmodal'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', txt(V.title, lang));
    const en = lang === 'en';
    box.innerHTML = `<button class="vclose" type="button" aria-label="${en ? 'Close' : 'বন্ধ করো'}">✕</button>
      <div class="vplayer" tabindex="-1"><div class="vscene"></div>
        <div class="vtop"><b>${esc(txt(V.title, lang))}</b><span class="vbrand">✦ Aalonova</span></div>
        <div class="vsub" aria-live="polite"></div>
        <button class="vbig" type="button" aria-label="${en ? 'Play' : 'চালাও'}">▶</button>
        <div class="vend"><div><span class="vendt">${seg ? (en ? 'That was the part of the video for this topic.' : 'এই বিষয়ের অংশটুকু দেখা হলো।') : (en ? 'Well done! You watched the whole lesson.' : 'দারুণ! পুরো পাঠটি দেখা হলো।')}</span><br><button type="button" class="vagain">↻ ${en ? 'Watch again' : 'আবার দেখো'}</button>${seg ? ` <button type="button" class="vfull">▶ ${en ? 'Watch the whole video' : 'পুরো ভিডিওটি দেখো'}</button>` : ''}</div></div>
        <div class="vbar"><input type="range" min="${T0.toFixed(1)}" max="${T1.toFixed(1)}" step="0.1" value="${T0.toFixed(1)}" aria-label="${en ? 'Seek' : 'সময়'}">
          <button type="button" class="vplay" aria-label="${en ? 'Play' : 'চালাও'}">▶</button><button type="button" class="vmute" aria-label="${en ? 'Sound' : 'শব্দ'}">🔊</button>
          <span class="vtime">${fmt(0, lang)} / ${fmt(T1 - T0, lang)}</span><span class="grow"></span>
          <button type="button" class="vspeed" aria-label="${en ? 'Speed' : 'গতি'}">${en ? '1×' : '১×'}</button><button type="button" class="vcc on" aria-label="${en ? 'Subtitles' : 'সাবটাইটেল'}">CC</button><button type="button" class="vfs" aria-label="${en ? 'Full screen' : 'পূর্ণ পর্দা'}">⛶</button></div>
      </div>`;
    document.body.appendChild(box); document.body.style.overflow = 'hidden';
    const $ = s => box.querySelector(s), pl = $('.vplayer'), scn = $('.vscene'), sub = $('.vsub'), rng = $('input[type=range]');
    let au = null; if (A && A.src) { au = new Audio(A.src); au.preload = 'auto'; }
    let playing = false, clock = 0, last = 0, speed = 1, muted = false, curLine = -1, curScene = -1, raf = 0, waitTTS = false, spokeLine = -1, alive = true;
    const SND = window.AalSound;
    const lineAt = t => { let i = 0; while (i + 1 < starts.length && starts[i + 1] <= t) i++; return t < starts[0] ? -1 : i; };
    const draw = t => {
      const i = Math.max(0, lineAt(t)), L = lines[i] || lines[0];
      if (L.si !== curScene) { curScene = L.si; scn.innerHTML = sceneSVG(V.scenes[L.si], L.li, lang); }
      scn.querySelectorAll('.vi').forEach(g => g.classList.toggle('on', +g.dataset.at <= L.li));
      if (i !== curLine) { curLine = i; sub.textContent = t >= starts[0] - .2 ? txt(L.t, lang) : ''; }
      rng.value = t.toFixed(1); $('.vtime').textContent = `${fmt(Math.max(0, t - T0), lang)} / ${fmt(T1 - T0, lang)}`;
    };
    const tick = now => {
      if (!alive) return;
      if (playing) {
        if (au) { clock = au.currentTime; if (au.ended || clock >= T1) end(); }
        else {
          const dt = Math.min(.25, (now - last) / 1000) * speed; last = now;
          const i = lineAt(clock), nextStart = starts[i + 1] != null ? starts[i + 1] : total;
          if (!muted && i >= 0 && spokeLine !== i && SND && SND.say) { spokeLine = i; waitTTS = true; SND.say(sayTxt(lines[i].t, lang), () => { waitTTS = false; }, lang); }
          if (!(waitTTS && clock + dt >= nextStart - .05)) clock += dt;   // hold until the device voice finishes the line
          if (clock >= T1) end();
        }
        draw(clock);
      }
      raf = requestAnimationFrame(tick);
    };
    const play = () => { if (pl.classList.contains('ended')) { seek(T0); pl.classList.remove('ended'); } playing = true; pl.classList.add('playing'); $('.vplay').textContent = '⏸'; last = performance.now(); if (au) { au.playbackRate = speed; au.muted = muted; au.play().catch(() => {}); } };
    const pause = () => { playing = false; pl.classList.remove('playing'); $('.vplay').textContent = '▶'; if (au) au.pause(); if (SND && SND.hush) SND.hush(); waitTTS = false; spokeLine = -1; };
    const end = () => { pause(); clock = T1; pl.classList.add('ended'); if (opt.onEnd) opt.onEnd(); };
    const seek = t => { clock = Math.max(T0, Math.min(T1, t)); if (au) au.currentTime = clock; if (SND && SND.hush) SND.hush(); waitTTS = false; spokeLine = -1; curScene = -1; curLine = -1; draw(clock); };
    const close = () => { alive = false; pause(); cancelAnimationFrame(raf); if (au) { au.src = ''; } box.remove(); document.body.style.overflow = ''; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); else if (e.key === ' ' || e.key === 'k') { e.preventDefault(); playing ? pause() : play(); } else if (e.key === 'ArrowRight') seek(clock + 5); else if (e.key === 'ArrowLeft') seek(clock - 5); };
    document.addEventListener('keydown', key);
    $('.vbig').onclick = play; $('.vplay').onclick = () => (playing ? pause() : play());
    $('.vagain').onclick = () => { pl.classList.remove('ended'); seek(T0); play(); };
    // after a clip: carry on with the whole film from its start
    if ($('.vfull')) $('.vfull').onclick = () => { clip = false; T0 = 0; T1 = total; rng.min = 0; rng.max = total.toFixed(1); $('.vendt').textContent = en ? 'Well done! You watched the whole lesson.' : 'দারুণ! পুরো পাঠটি দেখা হলো।'; $('.vfull').remove(); pl.classList.remove('ended'); seek(0); play(); };
    $('.vclose').onclick = close; box.addEventListener('click', e => { if (e.target === box) close(); });
    scn.addEventListener('click', () => (playing ? pause() : play()));
    rng.oninput = () => seek(+rng.value);
    $('.vmute').onclick = () => { muted = !muted; $('.vmute').textContent = muted ? '🔇' : '🔊'; if (au) au.muted = muted; if (muted && SND && SND.hush) SND.hush(); };
    const SP = [1, 1.25, 1.5, .75];
    $('.vspeed').onclick = () => { speed = SP[(SP.indexOf(speed) + 1) % SP.length]; $('.vspeed').textContent = (en ? speed : String(speed).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d])) + '×'; if (au) au.playbackRate = speed; };
    $('.vcc').onclick = () => { pl.classList.toggle('nocc'); $('.vcc').classList.toggle('on', !pl.classList.contains('nocc')); };
    $('.vfs').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (pl.requestFullscreen) pl.requestFullscreen().catch(() => {}); };
    if (T0) seek(T0); else draw(0);
    raf = requestAnimationFrame(tick); pl.focus();
    return { close, play, pause, seek, total };
  }
  // a still picture of the film's first scene, for the video card
  function poster(V, lang, si) { const sc = V.scenes[si || 0] || V.scenes[0]; return sceneSVG(sc, 99, lang); }
  // length of a clip (scenes seg[0]..seg[1]), from the recording's line times when there is one
  function clipLen(V, lang, A, seg) {
    const lines = build(V, lang), fi = lines.findIndex(l => l.si >= seg[0]), li = lines.findIndex(l => l.si > seg[1]);
    if (A && A.t && A.t.length === lines.length) return (li >= 0 ? A.t[li] - .1 : A.dur) - Math.max(0, A.t[Math.max(0, fi)] - .4);
    let t = 0; lines.forEach((l, i) => { if (l.si >= seg[0] && l.si <= seg[1]) t += Math.max(2.4, txt(l.t, lang).length * (lang === 'en' ? 0.068 : 0.085)) + .35; }); return t;
  }
  const duration = (V, lang, A) => { if (A && A.dur) return A.dur; let t = 1.6; V.scenes.forEach(s => { t += .6; s.lines.forEach(l => { t += Math.max(2.4, txt(l, lang).length * (lang === 'en' ? 0.068 : 0.085)) + .35; }); }); return t; };
  window.AalVideo = { open, poster, duration, clipLen, fmt, props: P, backgrounds: BG };
})();
