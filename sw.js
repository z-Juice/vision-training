const CACHE = 'vt-v7.4.0';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const isCodeOrDoc = req.mode === 'navigate' || /\.(html|js)(\?|$)/i.test(req.url);
  if (isCodeOrDoc) {
    e.respondWith(
      fetch(new Request(req, { cache: 'no-store' })).catch(() => caches.match(req))
    );
  } else {
    e.respondWith(fetch(req).catch(() => caches.match(req)));
  }
});
