// Keeps a copy of the app's own files so it opens offline. It never handles your data.
const NAME = 'my-shelf-21', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('my-shelf-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
// 2026-12-29: play time and trophies from the TrimUI Brick. (Any change to this file makes the app fetch its new version.)
// 2026-12-30: adding searches every kind at once.
// 2026-12-30: a faster app. New versions are fetched from the site itself, never from a copy the browser kept.
FILES.forEach((f, n) => { FILES[n] = new Request(f, { cache: 'reload' }); });
