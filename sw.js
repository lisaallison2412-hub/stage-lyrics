const C='stagelyrics-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-180.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request.mode==='navigate'||e.request.url.endsWith('.html')||e.request.url.endsWith('/')?new Request(e.request.url,{cache:'no-store'}):e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=e.request.url.split('?')[0];const cp=r.clone();caches.open(C).then(c=>c.put(k,cp))}return r})
  .catch(()=>caches.match(e.request.url.split('?')[0]).then(r=>r||caches.match('index.html'))))});
