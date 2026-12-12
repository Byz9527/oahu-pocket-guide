importScripts('./credits.js');
const prefix='oahu-pocket-', version=prefix+'20261211-7';
const files=['./','./index.html','./join.html','./style.css','./app.js','./hours.js','./route-data.js','./routes.js','./local-data.js','./origin.js','./plan.js','./now.js','./live.js','./places.js','./credits.js','./app.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png',...credits.map(([id])=>'./img/'+id+'.webp')];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  const existing=await cache.match(req,{ignoreSearch:true});
  if(existing)return existing;
  try{return await fetch(req)}catch(err){
   if(req.mode==='navigate')return cache.match('./index.html');
   throw err;
  }
 })());
});
