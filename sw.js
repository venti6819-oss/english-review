const cacheName = 'english-review-shell-v2';
const assets = ['./','index.html','words.js','app.js','style.css','manifest.webmanifest','icon.png'];
self.addEventListener('install', event => event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('english-review-shell-') && k !== cacheName).map(k => caches.delete(k))))));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(event.request)) || (event.request.mode === 'navigate' ? await cache.match('./') : null) || fetch(event.request)));
});

