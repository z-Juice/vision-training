// vision-training-v6.13.1
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const isHtml = req.mode === 'navigate' || (req.url && req.url.includes('.html'));
  if (isHtml) {
    e.respondWith(
      fetch(new Request(req, { cache: 'no-store' })).catch(() => caches.match(req))
    );
    return;
  }
  e.respondWith(fetch(req).catch(() => caches.match(req)));
});
