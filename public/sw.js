// Saju Unnie home-screen app helper.
// Pages: always try the internet first (so the app is never out of date); if offline, show the last saved copy.
// The AI server (/api), ads and statistics are never stored.
const CACHE = 'saju-unnie-v1';
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  const isPage = r.mode === 'navigate';
  const isAsset = /\.(webp|png|woff2?|webmanifest)$/.test(u.pathname);
  if (!isPage && !isAsset) return;
  e.respondWith(fetch(r).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r).then((m) => m || (isPage ? caches.match('/') : Response.error()))));
});
