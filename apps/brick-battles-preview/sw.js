// Generated at build time by scripts/service-worker.mjs. Do not edit.
const CACHE = "brick-battles-preview-37e2ced6efdb";
const PREFIX = "brick-battles-preview-";
const FILES = [
  "./",
  "./assets/index-55kZUBsi.js",
  "./assets/index-CG0UpqAi.css",
  "./favicon.svg",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];

// Install: download the whole game into a fresh, versioned cache.
self.addEventListener('install', function onInstall(event) {
  event.waitUntil(
    caches.open(CACHE).then(function fill(cache) {
      return cache.addAll(FILES.map(function fresh(url) {
        return new Request(url, { cache: 'reload' });
      }));
    }).then(function ready() {
      return self.skipWaiting();
    })
  );
});

// Activate: delete caches from older versions, take over open pages.
self.addEventListener('activate', function onActivate(event) {
  event.waitUntil(
    caches.keys().then(function clean(keys) {
      return Promise.all(keys.filter(function old(key) {
        return key.startsWith(PREFIX) && key !== CACHE;
      }).map(function drop(key) {
        return caches.delete(key);
      }));
    }).then(function claim() {
      return self.clients.claim();
    })
  );
});

// Fetch: serve from the cache first (works offline); pages fall back to the
// cached index.html; anything else goes to the network.
// ignoreVary: module scripts are requested with an Origin header (Vite adds
// crossorigin), and servers that send "Vary: Origin" would otherwise never
// match the copies cached at install time. Safe: every file is versioned.
self.addEventListener('fetch', function onFetch(event) {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request, { ignoreVary: true, ignoreSearch: request.mode === 'navigate' }).then(function cached(hit) {
      if (hit) return hit;
      if (request.mode === 'navigate') {
        return caches.match('./index.html', { ignoreVary: true }).then(function page(index) {
          return index || fetch(request);
        });
      }
      return fetch(request);
    })
  );
});
