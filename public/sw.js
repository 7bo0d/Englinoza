const version='englinoza-2026-12-r1'
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['/','/game.js','/words.js','/lab.js','/hub.js','/style.css','/app.webmanifest','/192.png','/512.png','/apple.png','/lessons/','/reading/','/read.css','/read.js','/play/','/levels/','/daily/','/practice/','/writing/','/conversation/','/placement/','/stats/','/certificates/','/profile/','/install/','/leaderboard/','/today/','/grammar/','/games/','/words/','/cards/','/det/','/mistakes/','/player/','/trail.svg','/fonts/tajawal-arabic-800-normal.woff2','/fonts/tajawal-arabic-500-normal.woff2','/fonts/tajawal-arabic-700-normal.woff2']).then(()=>caches.match('/en.js')).then(used=>used&&c.add('/en.js'))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ids=>Promise.all(ids.filter(k=>(k.startsWith('wordhop-')||k.startsWith('englinoza-'))&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin||url.pathname.startsWith('/.netlify/')||req.headers.has('range'))return
 // Recordings and photographs carry their version in the address, so they outlive an update of the site.
 const media=/^\/(audio|photos)\//.test(url.pathname),key=url.origin+url.pathname+(media?url.search:'')
 const response=(async()=>{
  const cache=await caches.open(media?'whMedia-1':version)
  const cached=await cache.match(key)
  if(cached)return cached
  try{
   const res=await fetch(req)
   if(res.ok&&res.type==='basic'&&!res.redirected){
    const copy=res.clone()
    event.waitUntil(cache.put(key,copy).then(async()=>{
     if(!media)return
     const items=await cache.keys()
     await Promise.all(items.slice(0,Math.max(0,items.length-160)).map(item=>cache.delete(item)))
    }).catch(()=>{}))
   }
   return res
  }catch{
   return req.mode==='navigate'?new Response('<html lang=ar dir=rtl><meta charset=utf-8><meta name=viewport content=width=device-width><p>هذا الدرس يحتاج اتصالاً بالإنترنت أول مرة.</p><p lang=en dir=ltr>This page needs the internet the first time you open it.</p><a href=/>الرجوع إلى اللعبة</a></html>',{headers:{'Content-Type':'text/html;charset=utf-8'}}):Response.error()
  }
 })()
 event.respondWith(response)
 event.waitUntil(response.then(()=>{},()=>{}))
})
