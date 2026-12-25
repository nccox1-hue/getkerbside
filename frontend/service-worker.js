const CACHE = 'kerbside-v32';
const STATIC = [
  '/',
  '/css/style.css',
  '/js/app.js',
  '/js/api.js',
  '/js/benchmarks.js',
  '/manifest.json',
];

self.addEventListener('install', event => {
  // Pre-cache static shell; skip waiting so new SW activates immediately
  event.waitUntil(
    // cache: 'reload' bypasses the browser's HTTP cache, so a new version never pre-caches stale files
    caches.open(CACHE)
      .then(c => c.addAll(STATIC.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  // Remove old caches from previous versions, then take control immediately
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  // API calls: network-first, no caching
  if (event.request.url.includes('/api/')) {
    return;
  }
  // Static files: network-first so a deploy reaches returning visitors on their next visit,
  // not the one after. The cache is the offline fallback, refreshed with each successful fetch.
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(c => c.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
