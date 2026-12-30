// Everything added after the first release lives under one key. Each change re-reads storage first,
// so two open tabs never overwrite each other.
const plus=(()=>{
 const key='whPlus',limit=400
 let memory='{}',seen=null
 function read(){
  let p
  try{p=JSON.parse(localStorage.getItem(key))}catch{}
  try{p??=JSON.parse(memory)}catch{}
  if(!p||typeof p!=='object'||Array.isArray(p))p={}
  for(const k of ['grammar','games','skills','certs','runs','miss','me','quests'])if(!p[k]||typeof p[k]!=='object')p[k]={}
  if(!Array.isArray(p.mocks))p.mocks=[]
  p.mastered||=0
  return p
 }
 function edit(fn){
  const p=read(),out=fn(p)
  memory=JSON.stringify(p)
  try{localStorage.setItem(key,memory);seen=memory;cloud.dirty()}catch{keep.alarm()}
  return out
 }
 // Tabs run in separate processes, so two of them can save at the same instant without seeing each
 // other. When a save arrives that was not built on ours, combine both instead of losing one.
 window.addEventListener('storage',e=>{
  if(e.key!==key||!e.newValue)return
  // Each unanswered save is combined once, so two tabs can never keep rewriting each other.
  const ours=seen;seen=null
  if(!ours||ours===e.oldValue||ours===e.newValue)return
  try{
   const mine=JSON.parse(ours),theirs=JSON.parse(e.newValue),both=cloud.mergePlus(JSON.parse(e.oldValue||'{}'),mine,theirs)
   both.mastered=Math.max(mine.mastered||0,theirs.mastered||0)
   localStorage.setItem(key,JSON.stringify(both));cloud.dirty()
  }catch{}
 })
 const clean=t=>String(t??'').replace(/[<>]/g,'').slice(0,80)
 // Mistake keys point at content by position (w = word, p = phrase, g = grammar, f = fill the blank,
 // y = synonym, k = word types), so word and exercise lists must only ever grow at the end.
 function miss(id,given){
  edit(p=>{
   const old=p.miss[id]
   p.miss[id]={n:(old?.n||0)+1,ok:0,at:day(),due:day(),g:clean(given)}
   const all=Object.entries(p.miss)
   if(all.length>limit)for(const [k] of all.sort((a,b)=>a[1].at-b[1].at).slice(0,all.length-limit))delete p.miss[k]
  })
 }
 // Three correct answers on separate days (today, +1, +3) clear a mistake.
 function hit(id){
  const row=read().miss[id]
  if(!row||row.due>day())return false
  return edit(p=>{
   const m=p.miss[id];m.ok++
   if(m.ok>=3){delete p.miss[id];p.mastered++;return true}
   m.due=day()+[1,3][m.ok-1]
   return false
  })
 }
 function toast(text){
  document.querySelector('.voiceToast')?.remove()
  const el=document.createElement('div')
  el.className='voiceToast';el.setAttribute('role','status');el.textContent=text
  document.body.append(el);setTimeout(()=>el.remove(),2600)
 }
 function gain(stars,why){
  if(!stars)return
  s.score+=stars;save();$('points').textContent=s.score;queueStars()
  if(why)toast(why+' • +'+stars+' ★')
 }
 const pool=[
  ['right',25,'أجب ٢٥ إجابة صحيحة في أي قسم','/levels/'],
  ['grammar',1,'أكمل تمارين قاعدة واحدة','/grammar/'],
  ['game',2,'العب لعبتين من ألعاب التحدّي','/games/'],
  ['round',2,'أنهِ جولتين من المفردات','/levels/'],
  ['det',1,'أكمل تدريباً من قسم Duolingo','/det/'],
  ['daily',1,'أكمل تحدّي اليوم','/daily/'],
  ['write',8,'اكتب ٨ إجابات في قسم الكتابة','/writing/'],
  ['kinds',1,'أكمل تمريناً من أنواع الكلمات','/words/'],
  ['cards',10,'راجع ١٠ بطاقات','/cards/']
 ]
 const quests=()=>{
  const p=read().quests,today=p.date===day()?p:{count:{},paid:{}}
  return [0,2,4].map(k=>pool[(day()+k)%pool.length]).map(([id,goal,label,link])=>({id,goal,label,link,n:Math.min(goal,today.count?.[id]||0),paid:!!today.paid?.[id]}))
 }
 function event(id,n=1){
  edit(p=>{
   if(p.quests.date!==day())p.quests={date:day(),count:{},paid:{}}
   p.quests.count[id]=(p.quests.count[id]||0)+n
  })
  const won=quests().find(x=>x.id===id&&x.n>=x.goal&&!x.paid)
  if(!won)return
  edit(p=>{p.quests.paid[id]=1})
  const all=quests().every(x=>x.paid)
  gain(all?40:15,all?'أكملت كل مهمّات اليوم':'مهمّة مكتملة')
 }
 function questBox(){
  const box=document.createElement('div');box.className='quests'
  const h=document.createElement('h3');h.textContent='مهمّات اليوم';box.append(h)
  for(const x of quests()){
   const a=document.createElement('a');a.href=x.link;a.className=x.paid?'done':''
   const t=document.createElement('span');t.textContent=(x.paid?'✓ ':'')+x.label
   const bar=document.createElement('progress');bar.max=x.goal;bar.value=x.n;bar.setAttribute('aria-label',x.label)
   const c=document.createElement('bdi');c.textContent=x.n+'/'+x.goal
   a.append(t,c,bar);box.append(a)
  }
  return box
 }
 const passed=l=>Array.from({length:data[l].length/10},(_,r)=>s.record[roundKey(l,r)]||0).filter(n=>n>=8).length
 return {read,edit,miss,hit,clean,gain,toast,event,quests,questBox,passed}
})()
