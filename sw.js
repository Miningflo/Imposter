// Netwerk eerst (dus updates komen meteen binnen), cache als er geen verbinding is.
const CACHE = 'imposter-v1';
const BESTANDEN = [
  './', 'index.html', 'style.css', 'js/app.js', 'js/game.js', 'js/words.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BESTANDEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((antwoord) => {
        if (antwoord.ok) {
          const kopie = antwoord.clone();
          e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, kopie)));
        }
        return antwoord;
      })
      .catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()),
  );
});
