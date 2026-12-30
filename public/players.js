// Public player pages. Name, stars and rank come from the leaderboard; everything else is opt-in.
const players=(()=>{
 const path='/.netlify/functions/player'
 let timer,shown
 const on=()=>!!plus.read().me.open
 function card(){
  const p=plus.read(),days=Object.keys(log.days).map(Number),all=Object.values(log.days)
  return {score:s.score,streak:chain(),days:days.length,right:all.reduce((n,d)=>n+d.right,0),total:all.reduce((n,d)=>n+d.total,0),
   rounds:codes.map((_,i)=>plus.passed(i+3)),grammar:grammar.done(),medals:games.tally(),mastered:p.mastered,exam:det.best(),since:Math.min(day(),...days),certs:Object.keys(p.certs)}
 }
 async function post(body){
  log.starToken??=crypto.randomUUID();persistLog()
  const res=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:log.starToken,...body})})
  if(!res.ok)throw Error(String(res.status))
  const out=await res.json()
  if(log.starId!==out.mine){log.starId=out.mine;persistLog()}
 }
 function sync(){
  clearTimeout(timer)
  // Hidden on another linked device: withdraw what this one may have published in the meantime.
  if(shown&&!on())post({remove:true}).catch(()=>{})
  shown=on()
  if(!shown)return
  timer=setTimeout(()=>{
   if(!on())return
   const data=card(),text=JSON.stringify(data)
   if(plus.read().me.sent===text)return
   post({card:data}).then(()=>plus.edit(p=>{p.me.sent=text})).catch(()=>{})
  },1800)
 }
 async function toggle(open){
  clearTimeout(timer)
  if(open){const data=card();await post({card:data});plus.edit(p=>{p.me.open=true;p.me.sent=JSON.stringify(data)})}
  else{await post({remove:true});plus.edit(p=>{p.me.open=false;delete p.me.sent})}
  shown=open
 }
 const title=r=>r.nick||'Fox-'+r.id.slice(0,8)
 function search(note=''){
  page('ملفات اللاعبين','<form id="findPlayer"><label for="who">ابحث عن لاعب باسمه</label><input id="who" dir="auto" maxlength="20" autocomplete="off" placeholder="اكتب الاسم كما يظهر في الترتيب"><button class="primary">بحث</button></form><div id="findMsg" role="status"></div>')
  $('findMsg').textContent=note
  $('findPlayer').onsubmit=e=>{e.preventDefault();const v=$('who').value.trim();if(v)go('/player/?name='+encodeURIComponent(v))}
  const box=drill.node('div','switchBox');lab.append(box);consent(box)
  action('تصفّح ترتيب النجوم',()=>go('/leaderboard/'));if(log.starId&&on())action('شاهد ملفي كما يراه الآخرون',()=>go('/player/?id='+log.starId))
 }
 function consent(box){
  box.replaceChildren(drill.node('b','',on()?'ملفك العام ظاهر للاعبين':'ملفك العام مخفي'),drill.node('p','note',on()?'يرى الآخرون نجومك وسلسلتك ومستوياتك وميدالياتك وشهاداتك. لا يظهر اسمك على الشهادة ولا أخطاؤك ولا كتاباتك.':'عند إظهاره يرى اللاعبون نجومك وسلسلتك ومستوياتك وميدالياتك وشهاداتك. لا يظهر اسمك على الشهادة ولا أخطاؤك ولا كتاباتك.'))
  const b=action(on()?'إخفاء ملفي':'إظهار ملفي للاعبين',async()=>{b.disabled=true;try{await toggle(!on());consent(box)}catch{b.disabled=false;box.append(drill.node('p','bad','تعذّر الاتصال. حاول مرة ثانية.'))}},on()?'muted':'primary',box)
 }
 async function show(){
  const id=params.get('id'),name=params.get('name')
  if(!id&&!name)return search()
  page('ملف لاعب','<div id="card" aria-live="polite">جارٍ تحميل الملف…</div>')
  const host=$('card')
  let r
  try{
   const res=await fetch(path+'?'+(id?'id='+encodeURIComponent(id):'name='+encodeURIComponent(name)),{cache:'no-store'})
   if(host!==$('card'))return
   if(res.status===404||res.status===400)return search('لم نجد لاعباً بهذا الاسم. تأكد من كتابته كما يظهر في الترتيب.')
   if(!res.ok)throw Error()
   r=await res.json()
  }catch{if(host===$('card')){host.textContent='تعذّر تحميل الملف. تحقّق من الإنترنت.';action('إعادة المحاولة',show,'primary')}return}
  if(host!==$('card'))return
  host.textContent=''
  const own=r.id===log.starId,p=r.profile,me=card()
  const face=drill.node('div','face big',[...title(r)][0].toUpperCase()),h=drill.node('h2','',title(r));h.dir='auto'
  host.append(face,h,drill.node('p','',(r.rank?'المركز '+r.rank+' في ترتيب النجوم • ':'')+(r.score??0)+' ★'+(own?' • هذا ملفك':'')))
  if(!p){host.append(drill.node('p','note',own?'ملفك التفصيلي مخفي. يرى الآخرون الاسم والنجوم فقط.':'هذا اللاعب لم ينشر تفاصيل ملفه.'))}
  else{
   const got=p.certs.map(c=>({grammar:'القواعد',exam130:'الاستعداد للاختبار',program:'البرنامج الكامل'})[c]||c)
   const g=drill.node('div','grid three')
   for(const [v,k] of [[p.streak,'أيام متتالية'],[p.days,'أيام تدريب'],[p.total?Math.round(100*p.right/p.total)+'%':'—','دقّة الإجابات'],[p.grammar+'/24','قواعد متقنة'],[p.mastered,'أخطاء تجاوزها'],[p.exam||'—','أفضل تقدير للاختبار']]){const m=drill.node('div','metric');m.append(drill.node('b','',v),k);g.append(m)}
   host.append(g,drill.node('p','tally','🥇 '+p.medals[2]+'   🥈 '+p.medals[1]+'   🥉 '+p.medals[0]))
   if(got.length){const row=drill.node('div','chips');for(const c of got)row.append(drill.node('span','tag','🎓 '+c));host.append(row)}
   host.append(drill.node('h3','',own?'جولات المفردات':'جولات المفردات مقارنةً بك'))
   codes.forEach((c,i)=>{
    const max=bank[i].length/10,row=drill.node('div','versus');row.dir='ltr'
    for(const [v,cls] of own?[[p.rounds[i],'']]:[[p.rounds[i],''],[me.rounds[i],'mineBar']]){const bar=drill.node('progress',cls);bar.max=max;bar.value=v;row.append(bar,drill.node('span','',v+'/'+max))}
    row.prepend(drill.node('b','',c));host.append(row)
   })
   if(!own)host.append(drill.node('p','note','الشريط الأول للاعب والثاني لك. نجومك '+me.score+'.'))
  }
  if(own){const box=drill.node('div','switchBox');lab.append(box);consent(box)}
  if(own||p)action('نسخ رابط الملف',async e=>{const url=location.origin+'/player/?id='+r.id;try{await navigator.clipboard.writeText(url);plus.toast('تم نسخ الرابط')}catch{window.prompt('انسخ الرابط',url)}})
  action('ابحث عن لاعب آخر',()=>stepper.up('/player/'),'muted');action('ترتيب النجوم',()=>stepper.up('/leaderboard/'),'muted')
 }
 return {sync,show,consent,on}
})()
