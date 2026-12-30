// Runs on the first address of the site, wordhopen.netlify.app. A browser shows saved progress only to the
// address that saved it, so this page reads it and carries it to the new address. It never deletes anything.
(async()=>{
 const home='https://englinoza.netlify.app',limit=900000
 const keys=['wordhop','whLog','whPlus','wordhopTest','whRead1','whVoice','whNight','whLang','whVault1']
 const $=id=>document.getElementById(id),params=new URLSearchParams(location.search)
 const local=k=>{try{return localStorage.getItem(k)}catch{return null}}
 const whole=text=>{try{JSON.parse(text);return text!==null}catch{return false}}
 const english=/^[12]$/.test(local('whLang')||''),t=(ar,en)=>english?en:ar
 if(english){document.documentElement.lang='en';document.documentElement.dir='ltr'}
 document.documentElement.classList.toggle('dark',local('whNight')==='1')
 $('title').textContent=t('صار اسمنا Englinoza','We are now Englinoza')
 $('text').textContent=t('ننقلك إلى الرابط الجديد…','Taking you to the new address…')
 $('go').textContent=t('افتح Englinoza','Open Englinoza')
 $('file').textContent=t('تنزيل ملف نسخة احتياطية','Download a backup file')
 // The offline copy of the old site is no longer needed. sw.js does the same for its pages that are still open.
 navigator.serviceWorker?.getRegistrations().then(list=>list.forEach(r=>r.unregister())).catch(()=>{})
 window.caches?.keys().then(list=>list.forEach(k=>caches.delete(k))).catch(()=>{})

 // The mirror that the site keeps in IndexedDB, for a browser that lost its first copy.
 const mirror=()=>new Promise(done=>{
  setTimeout(()=>done({}),1500)
  try{
   const req=indexedDB.open('wordhop-keep',1)
   req.onupgradeneeded=()=>req.transaction.abort()
   req.onerror=()=>done({})
   req.onsuccess=()=>{
    try{const get=req.result.transaction('copies').objectStore('copies').get('latest');get.onsuccess=()=>done(get.result?.data||{});get.onerror=()=>done({})}catch{done({})}
   }
  }catch{done({})}
 })
 const data={}
 for(const k of keys)if(whole(local(k)))data[k]=local(k)
 if(!data.wordhop||!data.whLog||!data.whPlus){const copy=await mirror();for(const k of keys)if(!data[k]&&typeof copy[k]==='string'&&whole(copy[k]))data[k]=copy[k]}
 const found=['wordhop','whPlus','whRead1','whVault1'].some(k=>data[k])
 const asked=params.has('move'),stay=params.has('file')
 for(const k of ['move','file'])params.delete(k)
 const query=params.toString(),to=location.pathname+(query?'?'+query:'')+location.hash

 async function pack(){
  let bytes=new TextEncoder().encode(JSON.stringify({v:1,to,data})),kind='r'
  if(window.CompressionStream){bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());kind='z'}
  let str=''
  for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192))
  return kind+btoa(str).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 }
 if(!found){
  const next=home+(asked||stay?'/move/?none=1':to)
  $('go').href=next
  return location.replace(next)
 }
 $('file').hidden=false
 $('file').onclick=()=>{
  // The cloud code stays out of the file, as in the backup files of the site.
  const {whVault1,...rest}={wordhop:'{"score":0,"run":0,"best":[0,0,0]}',whLog:'{"days":{},"badges":{},"id":"'+crypto.randomUUID().slice(0,8)+'"}',...data}
  const url=URL.createObjectURL(new Blob([JSON.stringify({app:'wordhop',v:1,at:Date.now(),data:rest})],{type:'application/json'}))
  const a=document.createElement('a');a.href=url;a.download='englinoza-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
  $('text').textContent=t('افتح Englinoza، وادخل على ملفي ثم حفظ البيانات، واختر «استرجاع من ملف».','Open Englinoza, go to My profile, then Save data, and choose “Restore from a file”.')
  $('go').href=home+'/profile/?backup=1'
 }
 let next
 try{const text=await pack();if(text.length<limit)next=home+'/move/#'+text}catch{}
 if(!next){
  $('go').href=home+'/profile/?backup=1'
  $('text').textContent=t('تقدّمك محفوظ هنا. نزّل ملف النسخة، ثم استرجعه من الرابط الجديد.','Your progress is saved here. Download the backup file, then restore it at the new address.')
  return
 }
 $('go').href=next
 $('go').textContent=t('انقل تقدّمي','Move my progress')
 $('text').textContent=t('تقدّمك محفوظ، وننقله إلى الرابط الجديد…','Your progress is safe. Moving it to the new address…')
 // An app opened from the iPhone home screen has its own storage, so the player chooses the way there.
 if(stay||navigator.standalone){
  $('text').textContent=t('تقدّمك محفوظ هنا. انقله بضغطة، وإذا لم تجده في الرابط الجديد نزّل ملف النسخة واسترجعه من ملفك هناك.','Your progress is saved here. Move it with one tap. If you do not find it at the new address, download the backup file and restore it from your profile there.')
  return
 }
 location.replace(next)
})()
