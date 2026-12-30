// The page /move/. It receives progress from the first address of the site (see old-address/) and joins it
// to the progress here. Both sides stay complete: nothing is replaced, and nothing is counted twice.
const mover=(()=>{
 const from='https://wordhopen.netlify.app'
 const fields=['wordhop','whLog','wordhopTest','whRead1','whVoice','whPlus']
 const who=['id','starToken','starId','nickname','nicknameConfirmed','nameConflict','nicknamePending','publicStars','syncedStars','postedDays']
 const copy=x=>x==null?x:structuredClone(x)
 const named=log=>!!(log.nicknameConfirmed&&log.nickname)
 // Every field that a merge reads, for players who used only some of the sections.
 function fill(state){
  const s={...Object.fromEntries(fields.map(k=>[k,null])),...copy(state)},game=s.wordhop??={}
  game.score??=0;game.run??=0;game.best??=[0,0,0];game.record??={};game.slots??={};game.pen??={slots:{},last:null};game.pen.slots??={}
  const log=s.whLog??={};log.days??={};log.badges??={}
  s.whPlus??={}
  return s
 }
 const least=(a,b)=>Object.fromEntries(Object.keys(a||{}).filter(k=>typeof a[k]==='number').map(k=>[k,Math.min(a[k],b?.[k]||0)]))
 // One player on both sides without a known common start: the shared part is the lower number of each pair.
 function shared(old,mine){
  const base=fill({whLog:{...copy(old.whLog),days:{},badges:{}},whVoice:copy(old.whVoice),wordhopTest:copy(old.wordhopTest)})
  base.wordhop.score=Math.min(old.wordhop.score,mine.wordhop.score)
  for(const [d,row] of Object.entries(old.whLog.days))base.whLog.days[d]=least(row,mine.whLog.days[d])
  for(const [k,x] of Object.entries(old.wordhop.slots))if(mine.wordhop.slots[k])base.wordhop.slots[k]=copy(x)
  for(const [k,x] of Object.entries(old.wordhop.pen.slots))if(mine.wordhop.pen.slots[k])base.wordhop.pen.slots[k]=copy(x)
  base.wordhop.key=old.wordhop.key;base.wordhop.pen.last=old.wordhop.pen.last
  if(old.wordhop.slots[old.wordhop.key])base.wordhop.slots[old.wordhop.key]=copy(old.wordhop.slots[old.wordhop.key])
  const a=old.whPlus,b=mine.whPlus,plus=base.whPlus
  for(const part of ['miss','runs','me'])plus[part]=Object.fromEntries(Object.entries(a[part]||{}).filter(([k])=>k in (b[part]||{})&&!(part==='me'&&/^(done|form\d)/.test(k))))
  plus.mastered=Math.min(a.mastered||0,b.mastered||0)
  if(a.quests?.date===b.quests?.date)plus.quests={date:a.quests?.date,count:least(a.quests?.count,b.quests?.count)}
  return base
 }
 // old: progress of the first address. mine: progress here. before: what came the last time, if anything.
 // link and oldLink are the cloud saves of the two sides.
 function join(old,mine,{link=null,oldLink=null,before=null}={}){
  old=fill(old);mine=fill(mine)
  const same=!!old.whLog.id&&old.whLog.id===mine.whLog.id
  const untie=s=>{const c=fill(s);c.whLog.starToken='x';return c}
  let out,keepMine=true
  if(before||same){
   const base=before||oldLink?.base||shared(old,mine)
   out=cloud.merge(untie(base),untie(old),untie(mine))
  }else{
   // Two separate starts: what was earned here is added on top of the older progress.
   const none=fill({});none.whLog=Object.assign(copy(mine.whLog),{days:{},badges:{}})
   out=cloud.merge(untie(none),untie(mine),untie(old))
   keepMine=!!link||!oldLink&&named(mine.whLog)&&!named(old.whLog)
   const a=old.whPlus.me||{},b=mine.whPlus.me||{}
   for(const k of Object.keys(a))if(/^c:/.test(k)&&k in b&&parseInt(a[k])>parseInt(b[k]))out.whPlus.me[k]=a[k]
  }
  // Exactly one identity continues, with its own name, leaderboard row and cloud save.
  const owner=keepMine?mine.whLog:old.whLog
  for(const k of who)if(owner[k]===undefined)delete out.whLog[k];else out.whLog[k]=copy(owner[k])
  if(out.whPlus.me)delete out.whPlus.me.sent
  return {state:out,link:link||(owner.id===old.whLog.id?oldLink:null)}
 }
 const parse=text=>{try{return JSON.parse(text)??null}catch{return null}}
 const strict=text=>JSON.parse(text,(k,v)=>{
  if(['__proto__','constructor','prototype'].includes(k)||/[<>]/.test(k)||typeof v==='string'&&k!=='draft'&&/[<>]/.test(v))throw Error('invalid')
  return v
 })
 function cloudLink(text){
  try{
   const m=strict(text)
   if(!/^[A-HJ-NP-Z2-9]{24}$/.test(m.code)||typeof m.device!=='string'||!m.base?.whLog?.starToken||!Number.isSafeInteger(m.base.wordhop?.score))return null
   const link={code:m.code,base:m.base,device:m.device}
   if(typeof m.pending?.id==='string'&&m.pending.state)link.pending={id:m.pending.id,state:m.pending.state}
   return link
  }catch{return null}
 }
 async function unpack(text){
  const raw=atob(text.slice(1).replaceAll('-','+').replaceAll('_','/')),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0))
  const plain=text[0]==='z'?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text():new TextDecoder().decode(bytes)
  const body=JSON.parse(plain)
  if(body.v!==1||!body.data||typeof body.data!=='object')throw Error('invalid')
  return body
 }
 const digest=async text=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))).slice(0,8),x=>x.toString(16).padStart(2,'0')).join('')
 // Only a path of this site, never another address.
 function inside(to){
  try{const u=new URL(to,location.origin);return u.origin===location.origin&&!u.pathname.startsWith('/move')?u.pathname+u.search+u.hash:'/'}catch{return '/'}
 }
 const pick=text=>Object.fromEntries(fields.map(k=>[k,parse(text[k]??'null')]))
 async function receive(text){
  const body=await unpack(text),to=inside(body.to)
  const data={wordhop:'{"score":0,"run":0,"best":[0,0,0]}',whLog:'{"days":{},"badges":{},"id":"'+crypto.randomUUID().slice(0,8)+'"}',...body.data}
  const oldLink=data.whVault1?cloudLink(data.whVault1):null
  const safe=keep.check(data);delete safe.whMoved
  const old=pick(safe),mark=await digest(JSON.stringify(fields.map(k=>body.data[k]??null)))
  return cloud.lock(async()=>{
   const seen=parse(localStorage.whMoved??'null'),done=Array.isArray(seen)?seen:[]
   if(done.includes(mark))return {to,again:true}
   const now=keep.current(),link=parse(now.whVault1??'null'),mine=pick(now)
   const row=done.length?await keep.find('moved-'+done.at(-1)).catch(()=>null):null
   const fresh=!now.wordhop&&!now.whPlus&&!now.whRead1&&!link
   const res=fresh?{state:fill(old),link:oldLink}:join(old,mine,{link,oldLink,before:row?pick(row.data):null})
   keep.check(Object.fromEntries(fields.filter(k=>res.state[k]!=null).map(k=>[k,JSON.stringify(res.state[k])])))
   if(!fresh)await keep.archive().catch(()=>{})
   await keep.note('moved-'+mark,safe).catch(()=>{})
   cloud.install(res.state,res.link)
   localStorage.whMoved=JSON.stringify([...done,mark].slice(-5))
   for(const k of ['whNight','whLang'])if(localStorage.getItem(k)===null&&safe[k]!=null)localStorage.setItem(k,safe[k])
   try{sessionStorage.removeItem('whPull')}catch{}
   await keep.mirror()
   return {to,stars:old.wordhop.score,total:res.state.wordhop.score,days:Object.keys(res.state.whLog.days).length,certs:Object.keys(res.state.whPlus.certs||{}).length,cloud:!!res.link,joined:!fresh}
  })
 }
 return {join,receive,unpack,from}
})()
if(typeof document!=='undefined'){
 const sent=location.hash.slice(1),host=document.getElementById('move'),query=new URLSearchParams(location.search)
 // The progress leaves the address bar before anything else happens.
 if(sent)history.replaceState(null,'','/move/')
 const add=(tag,text,cls='',href)=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;if(href)el.href=href;host.append(el);return el}
 const show=(title,...lines)=>{host.replaceChildren();add('h1',title);for(const t of lines)add('p',t,'intro')}
 const header=()=>{const s=document.createElement('script');s.src='/read.js';document.body.append(s)}
 const trouble=()=>{
  show('لم يكتمل النقل','تقدّمك القديم باقٍ في مكانه، ولم يتغيّر شيء هنا.','ارجع إلى الرابط القديم ونزّل ملف النسخة الاحتياطية، ثم استرجعه من صفحة حفظ البيانات.')
  add('a','افتح الرابط القديم','cta',mover.from+'/?file=1');add('a','صفحة حفظ البيانات','linkLine','/profile/?backup=1');header()
 }
 if(/^[rz][\w-]+$/.test(sent)){
  // Only the old address may bring progress, so nobody can plant theirs with a prepared link.
  const trusted=document.referrer.startsWith(mover.from+'/')
  ;(trusted?new Promise(go=>keep.ready(go)).then(()=>mover.receive(sent)):Promise.reject(Error('source'))).then(r=>{
   if(r.again)return location.replace(r.to)
   sessionStorage.whMove=JSON.stringify(r);location.replace('/move/?done=1')
  }).catch(trouble)
 }else{
  let r=null
  try{r=query.has('done')?JSON.parse(sessionStorage.whMove):null}catch{}
  if(r){
   show('انتقل تقدّمك',r.joined?'أضفنا تقدّمك القديم إلى تقدّمك هنا، ولم يُحذف شيء من الاثنين.':'كل شيء مثل ما تركته.')
   const box=add('div','','moveBox')
   for(const [n,label] of [[r.total,'النجوم'],[r.days,'أيام اللعب'],[r.certs,'الشهادات']]){const el=document.createElement('div'),b=document.createElement('b'),s=document.createElement('span');b.textContent=n;s.textContent=label;el.append(b,s);box.append(el)}
   add('a','كمّل اللعب','cta',r.to)
   if(!r.cloud){add('p','فعّل الحفظ السحابي حتى يبقى تقدّمك وياك على أي رابط وأي جهاز.','intro');add('a','تفعيل الحفظ السحابي','linkLine','/profile/?sync=1')}
  }else if(query.has('none')){
   show('لم نجد تقدّماً قديماً','هذا المتصفح لا يحتوي على تقدّم محفوظ من الرابط القديم. جرّب من الجهاز والمتصفح اللذين كنت تلعب بهما، أو افتح أيقونة اللعبة القديمة.')
   add('a','الرجوع إلى اللعبة','cta','/')
  }else{
   show('نقل تقدّمك من WordHop','صار اسم الموقع Englinoza وتغيّر رابطه، والمتصفح يحفظ التقدّم لكل رابط وحده.','افتح النقل من نفس الجهاز ونفس المتصفح الذي كنت تلعب به. ننقل نجومك وجولاتك وأخطاءك وشهاداتك، ونضيفها إلى تقدّمك هنا.')
   add('a','انقل تقدّمي','cta',mover.from+'/?move=1')
   add('p','تقدّمك القديم لا يُحذف من مكانه.','small')
  }
  header()
 }
}
