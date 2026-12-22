// Necessário para o app poder ser instalado. Guarda só a página de abertura; o sistema sempre vem da internet.
const CACHE = 'abertura-v1';
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.mode === 'navigate' && u.origin === location.origin) {
    e.respondWith(fetch(e.request).catch(() => caches.match('./')));
  }
});
