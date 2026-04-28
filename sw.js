const CACHE_NAME = 'hermes-guide-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/learn.html',
  '/roots.html',
  '/flashcard.html',
  '/progress.html',
  '/root-detail.html',
  '/css/minimal.css',
  '/js/siteConfig.js',
  '/js/wordData.js',
  '/js/storage.js',
  '/manifest.json'
];

// Install
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(key) {
          return key !== CACHE_NAME;
        }).map(function(key) {
          return caches.delete(key);
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      if (response) {
        return response;
      }
      return fetch(event.request).then(function(fetchResponse) {
        if (!fetchResponse || fetchResponse.status !== 200 || fetchResponse.type !== 'basic') {
          return fetchResponse;
        }
        var responseToCache = fetchResponse.clone();
        caches.open(CACHE_NAME).then(function(cache) {
          cache.put(event.request, responseToCache);
        });
        return fetchResponse;
      }).catch(function() {
        return new Response('离线不可用', { status: 503, statusText: 'Offline' });
      });
    })
  );
});
