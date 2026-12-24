const cacheName='panda-static-8d73b2b906',here=new URL('./',self.location.href).href,assets=["./","icon.png","icon-192.png","icon-512.png","app.webmanifest","game-8d73b2b906.js","room-8d73b2b906.css","room.webp","guide.webp","s0.webp","s1.webp","s2.webp","s3.webp","badge0.webp","badge1.webp","badge2.webp","badge3.webp","badge4.webp","badge5.webp"].map(f=>new URL(f,here).href);
async function populate(){
 let c=await caches.open(cacheName);
 let store=async u=>{
 let r=await fetch(u,{cache:'reload'});
 if(u===here&&!(await r.clone().text()).includes('game-8d73b2b906.js')){
 r=await fetch(here+'?v=8d73b2b906',{cache:'no-store'});
 if(!(await r.clone().text()).includes('game-8d73b2b906.js'))throw Error('version not ready')
 }
 if(!r.ok||r.redirected)throw Error('unavailable');await c.put(u,r)
 };
 await Promise.all(assets.slice(0,7).map(store));for(let i=7;i<assets.length;i+=3)await Promise.all(assets.slice(i,i+3).map(store));
 await self.skipWaiting()
}
self.addEventListener('install',e=>e.waitUntil(populate()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(let n of await caches.keys())if(n.startsWith('panda-static-')&&n!==cacheName)await caches.delete(n)})()));
self.addEventListener('fetch',e=>{
 let req=e.request;if(req.method!=='GET'||!req.url.startsWith(here))return;
 const url=req.mode==='navigate'?here:req.url;
 if(!assets.includes(url))return;
 e.respondWith((async()=>{let c=await caches.open(cacheName);return await c.match(url)||fetch(req)})())
});