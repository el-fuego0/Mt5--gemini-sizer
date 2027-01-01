const CACHE = 'ledger-phone-v26-7-visual-refinement-precision-2';
const APP_FILES = [
  './',
  './index.html',
  './app.js',
  './pwa-register.js',
  './select-ui.js',
  './manifest.webmanifest',
  './icon.svg',
  './ef-monogram.svg',
  './ledger-icon-192.png',
  './ledger-icon-512.png',
  './ledger-mark.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    // Cache entries independently. A missing optional file or a cache write
    // failure must not prevent the worker from installing.
    let cache = null;
    try { cache = await caches.open(CACHE); } catch (error) {
      console.error('[Ledger PWA] Cache could not be opened:', error);
    }
    if (cache) {
      await Promise.all(APP_FILES.map(async file => {
        try {
          const url = new URL(file, self.registration.scope);
          const response = await fetch(url.href, { cache: 'reload', credentials: 'same-origin' });
          if (response && response.ok) await cache.put(url.href, response.clone());
          else console.warn('[Ledger PWA] Precache skipped:', url.href, response && response.status);
        } catch (error) {
          console.warn('[Ledger PWA] Precache failed:', file, error);
        }
      }));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('ledger-phone-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  const url = new URL(event.request.url);
  const isAppShell = url.pathname.endsWith('/') || /\/(index\.html|app\.js|manifest\.webmanifest|icon\.svg|select-ui\.js)$/.test(url.pathname);

  if (isAppShell) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(event.request);
      if (cached) return cached;
      try {
        const response = await fetch(event.request);
        if (response.ok) await cache.put(event.request, response.clone());
        return response;
      } catch {
        return (await cache.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    try { return await fetch(event.request); }
    catch { return (await caches.match('./index.html')) || Response.error(); }
  })());
});
