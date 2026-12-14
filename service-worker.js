const CACHE = 'everhold-v11';
const ASSETS = [
  './',
  './index.html',
  './assets/css/styles.css?v=071',
  './assets/js/app.js?v=071',
  './assets/js/core.js?v=071',
  './assets/js/locales.js?v=071',
  './assets/js/languages.js?v=071',
  './assets/img/icon.svg',
  './assets/img/logo-mark.svg',
  './manifest.webmanifest?v=071'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith('everhold-') && key !== CACHE).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const shellUrls = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));
  if (event.request.mode === 'navigate' && shellUrls.has(url.href)) {
    event.respondWith(fetch(event.request).catch(() => caches.match('./index.html')));
    return;
  }
  if (!shellUrls.has(url.href)) return;
  event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request)).then(cached => cached || fetch(event.request)));
});
