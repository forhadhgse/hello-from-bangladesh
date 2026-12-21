// Aalonova offline cache. Goal: download each file once, then work on slow or no internet.
// - Files with ?v=<hash> never change: served from the cache, fetched only once.
// - The page itself (index.html): fresh copy when the network answers quickly, else the saved copy.
// - Textbook chapters (books/) and fonts: saved the first time they are opened.
// - Account data (/api/) always goes to the network; the app keeps unsent progress on the phone itself.
const CACHE = 'aalonova-v1';
const SHELL = ['/', '/index.html'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch('/', { cache: 'no-cache' });
      if (r.ok) {
        const html = await r.clone().text();
        await c.put('/', r);
        const core = [...html.matchAll(/<script src="([^"]+\?v=[0-9a-f]+)"/g)].map(m => '/' + m[1].replace(/^\//, ''));
        await Promise.all(core.map(u => fetch(u).then(x => x.ok && c.put(u, x)).catch(() => {})));
      }
    } catch (err) { /* offline during install: the cache fills as pages are used */ }
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// keep only the newest version of each file
async function putVersioned(c, req, res) {
  const u = new URL(req.url);
  const old = await c.keys();
  await Promise.all(old.filter(k => { const o = new URL(k.url); return o.pathname === u.pathname && o.search !== u.search; }).map(k => c.delete(k)));
  await c.put(req, res);
}

async function cacheFirst(req, versioned) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') { const copy = res.clone(); (versioned ? putVersioned(c, req, copy) : c.put(req, copy)).catch(() => {}); }
  return res;
}

async function networkFirst(req, wait) {
  const c = await caches.open(CACHE);
  const net = fetch(req).then(res => { if (res.ok) c.put('/', res.clone()).catch(() => {}); return res; });
  const saved = await c.match('/');
  if (!saved) return net;
  // slow line: show the saved page after `wait` ms, the fresh one is saved for next time
  return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(() => ok(saved), wait))]);
}

async function staleWhileRevalidate(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()).catch(() => {}); return res; }).catch(() => hit);
  return hit || net;
}

// Recorded chapters: players ask for pieces ("Range"). Cut them from the saved copy if there is one, else stream.
async function audioRange(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req.url);
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || '');
  if (!hit || !m) return fetch(req);
  const buf = await hit.arrayBuffer(), from = +m[1], to = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${buf.byteLength}` } });
  return new Response(buf.slice(from, to + 1), { status: 206, headers: { 'Content-Type': 'audio/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': String(to - from + 1), 'Content-Range': `bytes ${from}-${to}/${buf.byteLength}` } });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    if (u.pathname.startsWith('/api/')) return;
    if (u.pathname === '/sw.js') return;
    if (req.mode === 'navigate' || u.pathname === '/' || u.pathname === '/index.html') {
      if (u.pathname === '/' || u.pathname === '/index.html') return e.respondWith(networkFirst(req, 3500));
      return; // other pages (lab.html) load normally
    }
    if (u.pathname.startsWith('/audio/') && req.headers.has('range')) return e.respondWith(audioRange(req));
    if (u.searchParams.has('v')) return e.respondWith(cacheFirst(req, true));
    if (u.pathname.startsWith('/books/')) return e.respondWith(cacheFirst(req, false));
    return e.respondWith(staleWhileRevalidate(req));
  }
  if (/^(fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)) return e.respondWith(cacheFirst(req, false));
});
