let log={days:{},badges:{},id:crypto.randomUUID().slice(0,8)}
try{document.documentElement.classList.toggle('dark',localStorage.whNight==='1');log=JSON.parse(localStorage.whLog)||log}catch{}
function persistLog(){try{localStorage.whLog=JSON.stringify(log);cloud.dirty()}catch{keep.alarm()}}
function chain(today=day()){
 let d=log.days[today]?today:today-1,n=0
 while(log.days[d--])n++
 return n
}
function logPlay(ok){
 const today=day(),row=log.days[today]??={total:0,right:0}
 row.total++;if(ok)row.right++
 persistLog();$('days').textContent=chain()
 if(ok)plus.event('right')
}
function award(l,r,n,daily){
 if(n<8)return
 const key=l+'-'+(daily?'d'+s.date:r)
 if((log.badges[key]?.n||0)>=n)return
 log.badges[key]={l,r,n,daily,date:daily?s.date:day()}
 persistLog()
}
const dateLabel=d=>new Date(d*86400000).toISOString().slice(0,10)
function statistics(){
 const days=Object.values(log.days),total=days.reduce((sum,v)=>sum+v.total,0),right=days.reduce((sum,v)=>sum+v.right,0)
 const recent=Array.from({length:7},(_,i)=>day()-6+i),max=Math.max(1,...recent.map(d=>log.days[d]?.total||0))
 page('إحصائياتي','<div class="grid">'+[[s.score,'النجوم'],[chain(),'أيام متتالية'],[total?Math.round(right*100/total)+'%':'—','دقّة الإجابات'],[right+' / '+total,'صحيحة من المجموع']].map(([v,k])=>'<div class="metric"><b dir="ltr">'+v+'</b>'+k+'</div>').join('')+'</div><p>عدد الإجابات خلال ٧ أيام</p><div class="week" dir="ltr">'+recent.map(d=>{let n=log.days[d]?.total||0;return '<span>'+n+'<i style="height:'+(2+62*n/max)+'px"></i>'+dateLabel(d).slice(8)+'</span>'}).join('')+'</div><p>الجولات المكتملة</p>'+codes.map((c,i)=>{let num=Object.keys(s.record).filter(k=>k.startsWith((i+3)+'-')).length,m=bank[i].length/10;return '<div class="course" dir="ltr">'+c+'<progress max="'+m+'" value="'+num+'"></progress>'+num+'/'+m+'</div>'}).join('')+'<p class="note">جاوب على سؤال واحد من اللعبة كل يوم بتوقيت بغداد حتى تحافظ على السلسلة. تگدر تربط جهاز ثاني من ملفي ← ربط الأجهزة.</p>')
 const more=document.createElement('div');more.className='grid';lab.append(more)
 const p=plus.read()
 for(const [v,k,to] of [[grammar.done()+'/'+grammar.topics.length,'قواعد متقنة','/grammar/'],[games.tally().reduce((a,b)=>a+b),'ميداليات الألعاب','/games/'],[mistakes.due()+' / '+Object.keys(p.miss).length,'أخطاء مستحقّة اليوم','/mistakes/'],[det.ready()+'%','الجاهزية لخطة ١٣٠','/det/']]){const b=action('',()=>go(to),'',more),n=document.createElement('b');n.dir='ltr';n.textContent=v;b.append(n,k)}
 action('الشهادات',()=>go('/certificates/'),'primary')
}
async function ranking(index=Math.max(0,(s.l??3)-3),post=false){
 const code=codes[index],slot=s.slots['daily'+(index+3)],done=slot?.date===day()&&slot.i===10
 page('ترتيب اليوم','<div id="tabs" dir="ltr"></div><p>أفضل ٣٠ نتيجة في تحدّي '+code+' اليوم</p><div id="list" aria-live="polite">جارٍ التحميل…</div><p class="note">اسمك المستعار <bdi id="dailyNick"></bdi> • الترتيب للتسلية ويتجدّد عند منتصف الليل بتوقيت بغداد.</p>')
 $('dailyNick').textContent=playerName()
 action('تغيير الاسم ✎',()=>go('/profile/?edit=1'),'muted')
 codes.forEach((c,i)=>action(c,()=>ranking(i),i===index?'primary':'',$('tabs')))
 const list=$('list')
 if(!done)action('ابدأ تحدّي '+code,()=>{lab.close();start(index+3,0,'daily')},'primary')
 const show=()=>{if(done&&slot.responses?.length===10)action('انشر نتيجتي بالاسم المستعار',()=>ranking(index,true),'primary')}
 try{
 const data=await dailyFetch(index,post)
 if($('dailyNick'))$('dailyNick').textContent=playerName()
 if(list!==$('list'))return
 list.textContent=data.rows.length?'':'بعد ما شارك أحد. كن أول لاعب!'
 data.rows.forEach(({name,score,id},i)=>{const div=document.createElement(id?'a':'div');if(id)div.href='/player/?id='+id;div.className='entry';div.dir='ltr';div.textContent=(i+1)+'.   '+name+'   •   '+score+'/10';if(id&&id===log.starId)div.classList.add('mine');list.append(div)})
 if(!data.rows.some(r=>r.id&&r.id===log.starId)){if(post)list.prepend('نتيجتك خارج أول ٣٠ اليوم.');else show()}
 }catch{if(list!==$('list'))return;list.textContent='تعذّر الاتصال بلوحة الترتيب. نتيجتك تبقى محفوظة عندك.';action('إعادة المحاولة',()=>ranking(index,post))}
}
let installRequest
const appView=window.matchMedia('(display-mode: standalone)')
let installed=!!navigator.standalone||appView.matches
function installState(){
 for(const btn of document.querySelectorAll('[data-install]')){
   if($('installed')&&!$('installSteps')){
     const guide=document.createElement('section')
     guide.id='installSteps'
     guide.innerHTML='<h2>طريقة تثبيت اللعبة</h2>'+installSteps()
     btn.before(guide)
   }
   if($('installSteps'))$('installSteps').hidden=installed
   if($('installed')&&installed)$('installed').textContent='اللعبة مثبّتة على جهازك.'
   btn.hidden=installed
   btn.onclick=installGame
 }
}
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault()
 if(installed)return
 installRequest=e
 if($('installHelp')&&$('lab').open&&!$('installNow')){
   action('تثبيت الآن',installGame,'primary').id='installNow'
 }
})
window.addEventListener('appinstalled',()=>{
 installed=true;installRequest=null;installState()
 if($('installHelp')&&$('lab').open)$('lab').close()
})
function installSteps(){
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 const android=/Android/i.test(navigator.userAgent)
 const instructions=ios
 ?['افتح اللعبة في <bdi>Safari</bdi> واضغط زر المشاركة، أو افتح قائمة الصفحة ثم اختَر «مشاركة».','مرّر للأسفل واختَر «إضافة إلى الشاشة الرئيسية» <bdi>(Add to Home Screen)</bdi>.','فعّل «فتح كتطبيق ويب» إذا ظهر، ثم اضغط «إضافة».']
 :android?['افتح الرابط في <bdi>Chrome</bdi> واضغط القائمة ⋮.','اختَر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».','اضغط «إضافة» أو «تثبيت» للتأكيد.']
 :['افتح الرابط في <bdi>Chrome</bdi> أو <bdi>Edge</bdi>.','ابحث عن رمز تثبيت التطبيق بشريط العنوان أو خيار التثبيت بقائمة المتصفح.','إذا ما ظهر الخيار، تقدر تحفظ الرابط بالمفضّلة.']
 return '<ol style="text-align:start;line-height:1.75;padding-inline-start:1.6em">'+instructions.map(t=>'<li>'+t+'</li>').join('')+'</ol>'
}
function installHelp(){
 page('إضافة إلى الشاشة الرئيسية','<div id="installHelp"><img src="/apple.png" width="68" height="68" alt="Englinoza"><p dir="ltr">Add to Home Screen</p>'+installSteps()+'</div>')
}
async function installGame(){
 if(installed)return
 if(!installRequest){installHelp();return}
 const req=installRequest
 installRequest=null
 try{
  await req.prompt()
  const result=await req.userChoice
  if(result?.outcome==='accepted'&&$('installHelp')&&$('lab').open)$('lab').close()
 }catch{if(!installed)installHelp()}
}
function initHeader(){
 $('days').textContent=chain()
 installState()
 setupTheme()
 persistLog()
 if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
}
