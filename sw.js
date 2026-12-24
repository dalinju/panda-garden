const cacheName='panda-static-fast-4cb4573044',here=new URL('./',self.location.href).href,assets=["./","icon.png","icon-192.png","icon-512.png","app.webmanifest","room.webp","guide.webp","s0.webp","s1.webp","s2.webp","s3.webp","badge0.webp","badge1.webp","badge2.webp","badge3.webp","badge4.webp","badge5.webp"].map(f=>new URL(f,here).href);
async function populate(){
 let c=await caches.open(cacheName);
 let store=async u=>{
 let last;
 for(let attempt=0;attempt<3;attempt++){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8500+attempt*3000);
 try{
 let r=await fetch(u,{cache:'reload',signal:controller.signal});
 if(u===here&&!(await r.clone().text()).includes('fast-4cb4573044')){
 r=await fetch(here+'?v=fast-4cb4573044',{cache:'no-store',signal:controller.signal});
 if(!(await r.clone().text()).includes('fast-4cb4573044'))throw Error('version not ready')
 }
 if(!r.ok||r.redirected)throw Error('unavailable');
 await c.put(u,r);return
 }catch(err){last=err}finally{clearTimeout(timer)}
 if(attempt<2)await new Promise(done=>setTimeout(done,350+attempt*900))
 }
 throw last
 };
 let next=0;const marker=assets.find(u=>u.endsWith('/icon-192.png'));const queue=assets.filter(u=>u!==marker);
 async function fill(){while(next<queue.length)await store(queue[next++])}
 await Promise.all([fill(),fill(),fill()]);await store(marker);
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