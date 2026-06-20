const CACHE_NAME = 'cafe-kiosk-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // 네트워크 우선 전략 — Firebase 실시간 DB와 호환
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
