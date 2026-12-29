const version='wordhop-2026-12-r5'
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['/','/game.js','/words.js','/lab.js','/hub.js','/style.css','/app.webmanifest','/192.png','/512.png','/apple.png','/lessons/','/reading/','/read.css','/read.js','/play/','/levels/','/daily/','/practice/','/writing/','/conversation/','/placement/','/stats/','/certificates/','/profile/','/install/','/leaderboard/','/today/','/grammar/','/games/','/det/','/mistakes/','/player/','/trail.svg','/fonts/tajawal-arabic-800-normal.woff2','/fonts/tajawal-arabic-500-normal.woff2','/fonts/tajawal-arabic-700-normal.woff2'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ids=>Promise.all(ids.filter(k=>k.startsWith('wordhop-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/.netlify/'))return
 e.respondWith(fetch(e.request).then(async res=>{if(res.ok&&res.type==='basic'){const c=await caches.open(version);await c.put(e.request,res.clone())}return res}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?new Response('<html lang=ar dir=rtl><meta charset=utf-8><meta name=viewport content=width=device-width><p>هذا الدرس يحتاج اتصالاً بالإنترنت أول مرة.</p><a href=/>الرجوع إلى اللعبة</a></html>',{headers:{'Content-Type':'text/html;charset=utf-8'}}):Response.error()))))
})
