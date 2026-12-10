// Generated at build time by scripts/service-worker.mjs. Do not edit.
const CACHE = "brick-battles-1f1ff3933497";
const PREFIX = "brick-battles-";
const FILES = [
  "./",
  "./assets/index-CErD3rEp.js",
  "./assets/index-g5z9Vmr_.css",
  "./favicon.svg",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./narration/archer.mp3",
  "./narration/boombug.mp3",
  "./narration/dragon.mp3",
  "./narration/golem.mp3",
  "./narration/healer.mp3",
  "./narration/knight.mp3",
  "./narration/rocketbird.mp3",
  "./narration/skeleton.mp3",
  "./narration/spider.mp3",
  "./narration/wizard.mp3",
  "./narration/zombie.mp3"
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
