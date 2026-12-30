// Replaces the offline worker of the old site: clears its copies, then lets every open page load again from the network.
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())await caches.delete(k)
 await self.clients.claim()
 const pages=await self.clients.matchAll({type:'window'})
 await self.registration.unregister()
 await Promise.all(pages.map(page=>page.navigate(page.url).catch(()=>{})))
})()))
