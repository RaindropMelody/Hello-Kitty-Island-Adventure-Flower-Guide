const CACHE='island-companion-v9';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('island-companion-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 const allowed=FILES.map(x=>new URL(x,self.registration.scope).href);
 const isAppNavigation=event.request.mode==='navigate'&&allowed.slice(0,2).includes(new URL(event.request.url).origin+new URL(event.request.url).pathname);
 if(isAppNavigation){
  event.respondWith(fetch(event.request).then(response=>{if(response.ok){const clone=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',clone));}return response;}).catch(async()=>await caches.match('./index.html')||await caches.match('./')));
 }else if(allowed.includes(event.request.url)){
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));
 }
});
