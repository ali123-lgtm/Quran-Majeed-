const C='quran-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||/\.mp3/.test(r.url))return;
e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok&&(n.type==='basic'||/fonts\.(googleapis|gstatic)/.test(r.url)))caches.open(C).then(c=>c.put(r,n.clone()));return n}).catch(()=>caches.match('index.html'))))});
