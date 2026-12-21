// Rally Racers offline cache: the game opens with no signal, and picks up updates when online.
const CACHE = 'rally-racers-v17';
const FILES = ['./', './index.html', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png',
  './fonts/fonts.css', './fonts/barlow-semi-condensed-latin-400-normal.woff2', './fonts/barlow-semi-condensed-latin-500-normal.woff2',
  './fonts/barlow-semi-condensed-latin-600-normal.woff2', './fonts/barlow-semi-condensed-latin-700-normal.woff2',
  './fonts/saira-extra-condensed-latin-600-normal.woff2', './fonts/saira-extra-condensed-latin-800-normal.woff2',
  './fonts/saira-extra-condensed-latin-900-normal.woff2', './fonts/silkscreen-latin-400-normal.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
// the game page itself: newest from the network when online, the saved copy when offline
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then((c) => fetch(e.request).then((r) => { if (r && r.ok) c.put('./index.html', r.clone()); return r; })
      .catch(async () => (await c.match('./index.html')) || new Response('Offline', { status: 503 }))));
    return;
  }
  // fonts and icons: from the cache straight away, refreshed in the background
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then((r) => { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || new Response('Offline', { status: 503 });
  }));
});
