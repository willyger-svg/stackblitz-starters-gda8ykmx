const CACHE_NAME = 'willyger-cache-v1';
const urlsToCache = [
  '/index.html',
  '/music.html',
  '/movies.html',
  '/sports.html',
  '/politics.html',
  '/about.html',
  '/styles.css',
  '/script.js',
  '/offline.html',
  'https://i.postimg.cc/1Yxqq4mK/Gemini-Generated-Image-prfgriprfgirpfpg.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) return caches.delete(k);
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('/offline.html'))
    );
    return;
  }
  event.respondWith(
    caches
      .match(event.request)
      .then(
        (resp) =>
          resp ||
          fetch(event.request).catch(() => caches.match('/offline.html'))
      )
  );
});
