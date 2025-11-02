self.addEventListener('install', (e)=>{
  self.skipWaiting();
  e.waitUntil(caches.open('ordi-app-v1').then(c=>c.addAll(['./','index.html','manifest.json'])));
});
self.addEventListener('fetch', (e)=>{
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
