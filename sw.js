const C="kayit-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html","./manifest.json","./icon.svg","./icon-192.png"])));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Önce ağdan; internet yoksa son kopya. Kayıt sırasında internet gerekmez.
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const same=new URL(e.request.url).origin===location.origin;
 const req=same?new Request(e.request.url,{cache:"no-store",credentials:"same-origin"}):e.request;
 e.respondWith(fetch(req).then(r=>{if(r&&r.ok&&same){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
