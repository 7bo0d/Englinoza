// localStorage is the instant copy and is written on every answer. IndexedDB holds a mirror and
// one snapshot per day, so missing or damaged progress is rebuilt before the page starts.
// The keys start with wordhop, the site's first name. Renaming them would hide everybody's progress.
const keep=(()=>{
 const core=['wordhop','whLog','whPlus']
 const keys=[...core,'wordhopTest','whRead1','whVoice','whNight','whLang','whVault1','whMoved']
 const table='copies',days=7
 let timer,db,last='',asked=false,at=0
 const parse=text=>{try{return JSON.parse(text)}catch{return undefined}}
 const local=k=>{try{return localStorage.getItem(k)}catch{return null}}
 const current=()=>Object.fromEntries(keys.map(k=>[k,local(k)]).filter(([,v])=>v!==null))
 function open(){
  db??=new Promise((yes,no)=>{
   const req=indexedDB.open('wordhop-keep',1)
   req.onupgradeneeded=()=>req.result.createObjectStore(table)
   req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();db=null};yes(req.result)}
   req.onerror=()=>no(req.error)
   req.onblocked=()=>no(Error('blocked'))
  }).catch(e=>{db=null;throw e})
  return db
 }
 async function tx(mode,fn){
  const base=await open()
  return new Promise((yes,no)=>{
   const t=base.transaction(table,mode),out=fn(t.objectStore(table))
   t.oncomplete=()=>yes(out?.result)
   t.onerror=t.onabort=()=>no(t.error)
  })
 }
 const stamp=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Baghdad'}).format(Date.now())
 async function mirror(){
  clearTimeout(timer);timer=null
  const data=current()
  if(!data.wordhop&&!data.whPlus)return
  const text=JSON.stringify(data)
  if(text===last)return
  try{
   const row={at:Date.now(),data}
   const names=await tx('readonly',s=>s.getAllKeys())
   const old=names.filter(k=>k.startsWith('day-')).sort().slice(0,-days)
   await tx('readwrite',s=>{s.put(row,'latest');s.put(row,'day-'+stamp());old.forEach(k=>s.delete(k))})
   last=text;at=row.at
  }catch{}
 }
 function touch(){
  if(!asked){asked=true;try{navigator.storage?.persist?.().catch(()=>{})}catch{}}
  timer??=setTimeout(mirror,350)
 }
 function alarm(){
  if(document.querySelector('.saveAlert'))return
  const el=document.createElement('div')
  el.className='saveAlert';el.setAttribute('role','alert')
  el.textContent='المتصفح يمنع حفظ تقدّمك. أوقف وضع التصفّح الخاص أو اسمح بتخزين بيانات الموقع.'
  document.body.append(el)
 }
 async function recover(canRestore){
  const initial=current()
  const lost=core.filter(k=>local(k)===null),broken=keys.filter(k=>{const v=local(k);return v!==null&&parse(v)===undefined})
  if(!lost.length&&!broken.length)return
  const copy=await tx('readonly',s=>s.get('latest'))
  if(!copy||!canRestore())return
  const all=lost.includes('wordhop')&&lost.includes('whLog')
  let count=0
  for(const k of keys)if(local(k)===(initial[k]??null)&&copy.data[k]!=null&&parse(copy.data[k])!==undefined&&(broken.includes(k)||lost.includes(k)||all&&local(k)===null)){
   localStorage.setItem(k,copy.data[k]);count++
  }
  return count
 }
 function ready(start){
  try{localStorage.setItem('whProbe','1');localStorage.removeItem('whProbe')}catch{alarm();start();return}
  const intact=core.every(k=>local(k)!==null)&&keys.every(k=>local(k)===null||parse(local(k))!==undefined)
  const go=()=>{start();setTimeout(mirror,1200)}
  if(intact||!window.indexedDB)return go()
  let waiting=true
  const limit=new Promise(r=>setTimeout(r,1500))
  Promise.race([recover(()=>waiting).catch(()=>{}),limit]).then(()=>{waiting=false;go()})
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)mirror()})
 window.addEventListener('pagehide',mirror)
 // Backup files are untrusted input: same rules as a cloud copy, plus an allow-list of keys.
 function check(data){
  const out={}
  for(const k of keys){
   if(k==='whVault1'||data?.[k]==null)continue
   if(typeof data[k]!=='string')throw Error('invalid')
   JSON.parse(data[k],(name,v)=>{
    if(['__proto__','constructor','prototype'].includes(name)||/[<>]/.test(name)||typeof v==='string'&&name!=='draft'&&/[<>]/.test(v))throw Error('invalid')
    return v
   })
   out[k]=data[k]
  }
  const game=parse(out.wordhop),log=parse(out.whLog)
  if(!Number.isSafeInteger(game?.score)||game.score<0||typeof log?.days!=='object'||typeof log.id!=='string')throw Error('invalid')
  return out
 }
 // Used before a restore, so the replaced progress can itself be brought back.
 async function archive(){
  await mirror();const data=current()
  await tx('readwrite',s=>s.put({at:Date.now(),data},'day-'+stamp()+'-before'))
 }
 function put(data){
  const next=check(data),old=current()
  try{
   for(const k of keys)if(k!=='whVault1'){if(k in next)localStorage.setItem(k,next[k]);else if(k==='whPlus')localStorage.setItem(k,'{}');else localStorage.removeItem(k)}
  }catch(e){for(const k of keys)if(k in old)localStorage.setItem(k,old[k]);else localStorage.removeItem(k);throw e}
 }
 async function list(){
  const names=await tx('readonly',s=>s.getAllKeys()),rows=await tx('readonly',s=>s.getAll())
  return names.map((id,i)=>({id,...rows[i]})).filter(r=>r.id.startsWith('day-')).sort((a,b)=>b.at-a.at)
 }
 // The progress that came from the old address, so a second visit adds only what is new.
 const note=(id,data)=>tx('readwrite',s=>s.put({at:Date.now(),data},id)),find=id=>tx('readonly',s=>s.get(id))
 return {ready,touch,mirror,archive,alarm,current,check,put,list,note,find,savedAt:()=>at}
})()
