/* Keeps the app's own files so it opens with no network. It never sees or keeps any numbers. */
const V = 'masareefy-7a5b43a8d3', FILES = ['./', 'app.js', 'parser.js', 'door.js', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png', 'font-ar.woff2', 'font-la.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('masareefy-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(V), key = e.request.mode === 'navigate' ? './' : e.request;
    try { const r = await fetch(e.request, { cache: 'no-cache', signal: AbortSignal.timeout(4000) }); if (r.ok) c.put(key, r.clone()); return r; } catch { return (await c.match(key, { ignoreSearch: true })) || Response.error(); }
  })());
});
