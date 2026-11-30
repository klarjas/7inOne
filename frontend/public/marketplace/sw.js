/* 7inOne service worker
   - Pages, CSS and JS: network first, so every deploy is picked up right away;
     the cached copy is used only when the network is unavailable.
   - Icons and images: cache first, refreshed in the background.
   - /api/ requests and other sites are never touched.
   - Offline and nothing cached yet: show offline.html. */
const VERSION = 'v1';
const SHELL_CACHE = '7inone-shell-' + VERSION;
const ASSET_CACHE = '7inone-assets-' + VERSION;
const SCOPE = new URL(self.registration.scope).pathname;
const OFFLINE_URL = SCOPE + 'offline.html';
const PRECACHE = [
  OFFLINE_URL,
  SCOPE + 'icons/icon-192.png',
  SCOPE + 'icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL_CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL_CACHE, ASSET_CACHE]);
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith('7inone-') && !keep.has(name)).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === 'basic') cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    if (cached) return cached;
    if (request.mode === 'navigate') return (await cache.match(OFFLINE_URL)) || Response.error();
    throw error;
  }
}

async function cacheFirst(request, event) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(request);
  const refresh = fetch(request).then((response) => {
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  }).catch(() => null);
  if (cached) {
    event.waitUntil(refresh);
    return cached;
  }
  return (await refresh) || Response.error();
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (!url.pathname.startsWith(SCOPE)) return;

  const isPageOrCode = request.mode === 'navigate' || /\.(?:html|css|js|webmanifest)$/.test(url.pathname) || url.pathname === SCOPE;
  if (isPageOrCode) {
    event.respondWith(networkFirst(request));
    return;
  }
  if (/\.(?:png|jpe?g|webp|gif|svg|ico|woff2?)$/.test(url.pathname)) {
    event.respondWith(cacheFirst(request, event));
  }
});
