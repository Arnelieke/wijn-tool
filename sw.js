/* ============================================
   SERVICE WORKER - Offline Support
   ============================================ */

const CACHE_NAME = 'wijn-tool-v2';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/src/styles/app.css',
  '/src/data/wines.js',
  '/src/data/foodCategories.js',
  '/src/data/pairingRules.js',
  '/src/db/database.js',
  '/src/services/imageService.js',
  '/src/services/pairingEngine.js',
  '/src/services/cellarMatcher.js',
  '/src/app.js',
  '/icons/icon-192x192.svg',
  '/icons/icon-512x512.svg',
  '/icons/apple-touch-icon-180x180.svg',
  '/icons/favicon-32x32.svg'
];

// Install - cache all assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch - serve from cache, fall back to network
self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(event.request).then((networkResponse) => {
        // Don't cache non-ok responses or external requests
        if (!networkResponse || networkResponse.status !== 200 ||
            networkResponse.type !== 'basic') {
          return networkResponse;
        }

        // Cache the new response
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return networkResponse;
      });
    }).catch(() => {
      // Offline fallback for HTML pages
      if (event.request.destination === 'document') {
        return caches.match('/index.html');
      }
    })
  );
});
