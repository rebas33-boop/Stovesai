const CACHE_NAME = 'stoves-ghpages-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './gg122c7d9760.gif','./gg13441bdd7f.gif','./gg62f36d7bfd.gif','./gg2ccb60836e.gif',
  './ggf82250599e.gif','./gg35b3bef6e2.gif','./gg8fe06d82fe.gif','./gg65b65bc738.gif','./gg04a7642ce9.gif','./gg5bc208e054.gif'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME && caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
      const cp = resp.clone();
      if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) {
        caches.open(CACHE_NAME).then(c => c.put(e.request, cp));
      }
      return resp;
    }).catch(() => caches.match('./index.html')))
  );
});