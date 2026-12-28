let log={days:{},badges:{},id:crypto.randomUUID().slice(0,8)}
try{log=JSON.parse(localStorage.whLog)||log;document.documentElement.classList.toggle('dark',localStorage.whNight==='1')}catch{}
function persistLog(){try{localStorage.whLog=JSON.stringify(log);cloud.dirty()}catch{}}
function chain(today=day()){
 let d=log.days[today]?today:today-1,n=0
 while(log.days[d--])n++
 return n
}
function logPlay(ok){
 const today=day(),row=log.days[today]??={total:0,right:0}
 row.total++;if(ok)row.right++
 persistLog();$('days').textContent=chain()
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
 action('شهاداتي',()=>go('/certificates/'),'primary')
}
function certificates(){
 const badges=Object.values(log.badges).sort((a,b)=>b.date-a.date)
 page('شهادات الإنجاز','<p>احصل على ٨ من ١٠ أو أكثر في جولة كلمات أو تحدّي يومي لتفتح شهادة تدريب. هذه الشهادات لا تثبت مستوى لغوياً معتمداً.</p>')
 if(!badges.length){action('اختَر جولة',()=>go("/levels/"),'primary');return}
 for(const b of badges)action(codes[b.l-3]+' • '+(b.daily?'تحدّي اليوم':'جولة '+(b.r+1))+' • '+b.n+'/10 • '+dateLabel(b.date),()=>certificate(b))
}
function certificate(b){
 page('شهادة إنجاز','<label for="learner">اسمك على الشهادة</label><input id="learner" maxlength="45" autocomplete="off" placeholder="اكتب الاسم هنا" dir="auto"><p class="note">يُستخدم الاسم على جهازك فقط.</p><canvas id="diploma" width="1600" height="1120"></canvas>')
 const canvas=$('diploma'),ctx=canvas.getContext('2d'),input=$('learner')
 function render(){
 ctx.fillStyle='#fffdf7';ctx.fillRect(0,0,1600,1120);ctx.strokeStyle='#154678';ctx.lineWidth=18;ctx.strokeRect(38,38,1524,1044);ctx.strokeStyle='#ce9637';ctx.lineWidth=4;ctx.strokeRect(65,65,1470,990)
 function line(text,y,size,color='#14385f'){ctx.textAlign='center';ctx.font='bold '+size+'px Arial';ctx.fillStyle=color;ctx.fillText(text,800,y,1340)}
 line('WordHop',180,66,'#236bca');line('CERTIFICATE OF ACHIEVEMENT',300,68);line('شهادة إنجاز في تدريب اللغة الإنكليزية',395,46)
 line(input.value.trim()||'اسم المتعلّم',558,92,'#986318');line('Completed '+codes[b.l-3]+' • '+(b.daily?'Daily Challenge':'Vocabulary Round '+(b.r+1)),704,54)
 line('Score   '+b.n+' / 10',802,56,'#167352');line(dateLabel(b.date),914,40);line('Practice award • Not a proficiency qualification',1010,30)
 download.disabled=!input.value.trim()
 }
 const download=action('تحميل الشهادة PNG',()=>{let link=document.createElement('a');link.href=canvas.toDataURL();link.download='WordHop-'+codes[b.l-3]+'.png';link.click()},'primary')
 action('كل الشهادات',certificates);input.oninput=render;render()
}
async function ranking(index=Math.max(0,(s.l??3)-3),post=false){
 const code=codes[index],slot=s.slots['daily'+(index+3)],done=slot?.date===day()&&slot.i===10
 page('ترتيب اليوم','<div id="tabs" dir="ltr"></div><p>أفضل ٣٠ نتيجة في تحدّي '+code+' اليوم</p><div id="list" aria-live="polite">جارٍ التحميل…</div><p class="note">اسمك المستعار <bdi id="dailyNick"></bdi> • الترتيب للتسلية ويتجدّد عند منتصف الليل بتوقيت بغداد.</p>')
 $('dailyNick').textContent=playerName()
 action('تغيير الاسم ✎',()=>go('/profile/?edit=1&back=today'),'muted')
 codes.forEach((c,i)=>action(c,()=>ranking(i),i===index?'primary':'',$('tabs')))
 const list=$('list')
 if(!done)action('ابدأ تحدّي '+code,()=>{lab.close();start(index+3,0,'daily')},'primary')
 const show=()=>{if(done&&slot.responses?.length===10)action('انشر نتيجتي بالاسم المستعار',()=>ranking(index,true),'primary')}
 try{
 const data=await dailyFetch(index,post)
 if($('dailyNick'))$('dailyNick').textContent=playerName()
 if(list!==$('list'))return
 list.textContent=data.rows.length?'':'بعد ما شارك أحد. كن أول لاعب!'
 data.rows.forEach(({name,score,id},i)=>{const div=document.createElement('div');div.className='entry';div.dir='ltr';div.textContent=(i+1)+'.   '+name+'   •   '+score+'/10';if(id&&id===log.starId)div.classList.add('mine');list.append(div)})
 if(!data.rows.some(r=>r.id&&r.id===log.starId)){if(post)list.prepend('نتيجتك خارج أول ٣٠ اليوم.');else show()}
 }catch{if(list!==$('list'))return;list.textContent='تعذّر الاتصال بلوحة الترتيب. نتيجتك تبقى محفوظة عندك.';action('إعادة المحاولة',()=>ranking(index,post))}
}
let installRequest
const appView=window.matchMedia('(display-mode: standalone)')
let installed=!!navigator.standalone||appView.matches
function installState(){
 for(const btn of document.querySelectorAll('[data-install]')){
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
function installHelp(){
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 const android=/Android/i.test(navigator.userAgent)
 const instructions=ios
 ?['افتح اللعبة في <bdi>Safari</bdi> واضغط زر المشاركة، أو افتح قائمة الصفحة ثم اختَر «مشاركة».','مرّر للأسفل واختَر «إضافة إلى الشاشة الرئيسية» <bdi>(Add to Home Screen)</bdi>.','فعّل «فتح كتطبيق ويب» إذا ظهر، ثم اضغط «إضافة».']
 :android?['افتح الرابط في <bdi>Chrome</bdi> واضغط القائمة ⋮.','اختَر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».','اضغط «إضافة» أو «تثبيت» للتأكيد.']
 :['افتح الرابط في <bdi>Chrome</bdi> أو <bdi>Edge</bdi>.','ابحث عن رمز تثبيت التطبيق بشريط العنوان أو خيار التثبيت بقائمة المتصفح.','إذا ما ظهر الخيار، تقدر تحفظ الرابط بالمفضّلة.']
 page('إضافة إلى الشاشة الرئيسية','<div id="installHelp"><img src="/apple.png" width="68" height="68" alt="WordHop"><p dir="ltr">Add to Home Screen</p><ol>'+instructions.map(t=>'<li>'+t+'</li>').join('')+'</ol></div>')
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
 if($('installed')&&installed)$('installed').textContent='اللعبة مثبّتة على جهازك.'
 if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
}
