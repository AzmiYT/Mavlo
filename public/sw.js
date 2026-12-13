const CACHE_NAME = 'mavlo-shell-v3';
const APP_BASE = new URL('./', self.registration.scope);
const APP_ENTRY = new URL('./index.html', self.registration.scope);
const APP_ASSETS = [
  APP_ENTRY.href,
  new URL('./manifest.webmanifest', self.registration.scope).href,
  new URL('./mavlo-icon.svg', self.registration.scope).href,
  new URL('./mavlo-192.png', self.registration.scope).href,
  new URL('./mavlo-512.png', self.registration.scope).href,
  new URL('./mavlo-icon-maskable.svg', self.registration.scope).href,
  new URL('./mavlo-desktop.webp', self.registration.scope).href,
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith('mavlo-shell-') && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(APP_BASE.href)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(APP_ENTRY.href, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(request)) || (await caches.match(APP_ENTRY.href));
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      return cached || Response.error();
    }
  })());
});
