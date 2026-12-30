// Certificates are earned per level, not per round: every round at 8/10 or better, then a timed final exam.
const awards=(()=>{
 const need=24,count=30,minutes=25
 const names=['Beginner','Elementary','Intermediate','Upper Intermediate','Advanced','Mastery']
 const rounds=k=>data[k+3].length/10
 const examBest=k=>plus.read().games['exam'+k]?.best||0
 const list=()=>{
  const p=plus.read(),tests=p.mocks.filter(m=>m.full).sort((a,b)=>b.score-a.score)
  const levels=codes.map((c,k)=>({key:c,ar:'مستوى '+c+' • '+titles[k],en:'English Level '+c,sub:names[k]+' vocabulary and grammar',exam:k,
   steps:[['جولات بنتيجة ٨ من ١٠ فأكثر',plus.passed(k+3),rounds(k)],['الاختبار النهائي',examBest(k),need]],
   facts:()=>[['Final exam',examBest(k)+' / '+count],['Rounds passed',String(rounds(k))],['Vocabulary',data[k+3].length+' words']]}))
  const rest=[
   {key:'grammar',ar:'برنامج القواعد',en:'English Grammar Programme',sub:'24 topics from A1 to C2',link:'/grammar/',steps:[['قواعد أتقنتها',grammar.done(),grammar.topics.length]],facts:()=>[['Topics mastered',String(grammar.topics.length)],['Exercises','240'],['Range','A1 – C2']]},
   {key:'exam130',ar:'برنامج الاستعداد للاختبار',en:'English Test Preparation Programme',sub:'Independent practice course • target 130',link:'/det/',steps:[['أنواع أسئلة تدرّبت عليها ٣ مرات',det.trained(3),det.total],['اختبارات تجريبية مكتملة',Math.min(3,tests.length),3],['اختباران بتقدير ١٣٠ فأكثر',tests.slice(0,2).filter(m=>m.score>=130).length,2]],facts:()=>[['Practice tests',String(tests.length)],['Best estimate',String(tests[0]?.score||0)],['Task types',String(det.total)]]}
  ]
  const all=[...levels,...rest]
  all.push({key:'program',ar:'برنامج Englinoza الكامل',en:'Englinoza Complete Programme',sub:'All levels, grammar and test preparation',link:'/certificates/',steps:[['شهادات مكتملة',all.filter(c=>p.certs[c.key]).length,all.length]],facts:()=>[['Certificates',String(all.length)],['Vocabulary',bank.flat().length+' words'],['Range','A1 – C2']]})
  return all.map(c=>({...c,steps:c.steps.map(([t,n,goal])=>[t,Math.min(n,goal),goal]),got:p.certs[c.key]}))
 }
 const complete=c=>c.steps.every(([,n,goal])=>n>=goal)
 // Grants anything newly completed. The programme certificate depends on the others, so check twice.
 function settle(){
  const fresh=[]
  for(let k=0;k<2;k++)for(const c of list())if(!c.got&&complete(c)){
   plus.edit(p=>{p.certs[c.key]={at:day(),id:'EN-'+c.key.slice(0,4).toUpperCase()+'-'+crypto.randomUUID().slice(0,8).toUpperCase(),facts:c.facts()}})
   plus.gain(100,'شهادة جديدة');fresh.push(c.key)
  }
  if(fresh.length)players.sync()
  return fresh
 }
 function home(){
  stepper.root();settle()
  page('الشهادات','<p>تصدر الشهادة بعد إكمال مستوى أو برنامج كامل واجتياز اختباره النهائي، وليس بعد جولة واحدة. هذه شهادات إتمام تدريب وليست مؤهّلاً لغوياً معتمداً.</p><div id="certList"></div>')
  const p=plus.read()
  for(const c of list()){
   const el=drill.node('div','cert'+(c.got?' got':''))
   el.append(drill.node('h3','',c.ar))
   for(const [t,n,goal] of c.steps){
    const row=drill.node('div','step');row.append(drill.node('span','',t),drill.node('bdi','',n+' / '+goal))
    const bar=drill.node('progress');bar.max=goal;bar.value=n;row.append(bar);el.append(row)
   }
   $('certList').append(el)
   if(c.got)action('عرض الشهادة',()=>show(c),'primary',el)
   else if('exam' in c){
    const ready=c.steps[0][1]>=c.steps[0][2],saved=p.runs['exam'+c.exam]
    if(ready)action(saved?.until>Date.now()?'تابع الاختبار النهائي':'ابدأ الاختبار النهائي',()=>{stepper.open('intro',home);intro(c.exam)},'primary',el)
    else action('أكمل الجولات',()=>go('/levels/?level='+c.key),'',el)
   }else if(c.key!=='program')action('افتح البرنامج',()=>go(c.link),'',el)
  }
  const old=Object.values(log.badges)
  if(old.length)lab.append(drill.node('p','note','سجلّ الجولات: '+old.filter(b=>!b.daily).length+' جولة و'+old.filter(b=>b.daily).length+' تحدٍّ يومي بنتيجة ٨ من ١٠ فأكثر.'))
 }
 function intro(k){
  if(plus.passed(k+3)<rounds(k))return home()
  const saved=plus.read().runs['exam'+k]
  if(saved?.until>Date.now())return sit(k,saved)
  page('الاختبار النهائي • '+codes[k],'<ul class="rules"><li>٣٠ سؤالاً: ٢٠ في المفردات والاستماع و١٠ في القواعد.</li><li>الوقت ٢٥ دقيقة، والنجاح من ٢٤ إجابة صحيحة.</li><li>لا يظهر التصحيح إلا في النهاية.</li><li>إجاباتك محفوظة إذا أغلقت الصفحة، لكن الوقت يستمر.</li></ul>')
  action('ابدأ الاختبار',()=>{
   const l=k+3,sound=!!window.speechSynthesis?.getVoices().length
   const words=shuffle(data[l].map((_,i)=>i)).slice(0,20).map((i,n)=>['w:'+l+':'+i,n<8?0:n<14?1:n<17||!sound?2:3])
   const rules=shuffle(grammar.topics.filter(t=>t.level===codes[k]).flatMap(t=>t.items)).slice(0,10).map(it=>[it.key,0])
   const run={until:Date.now()+minutes*60000,items:[...words,...rules],marks:[]}
   plus.edit(p=>{p.runs['exam'+k]=run});sit(k,run)
  },'primary')
  action('رجوع',stepper.back,'muted')
 }
 function sit(k,run){
  const items=run.items.map(([key,stage])=>{
   if(stage<3)return {...mistakes.item(key,stage)}
   const it=mistakes.item(key,1);return {...it,ask:'اسمع واختر الكلمة',speak:it.a,q:'',show:it.a}
  })
  drill.run({title:'الاختبار النهائي • '+codes[k],items,exam:true,until:run.until,at:run.marks.length,marks:[...run.marks],
   answer:(it,ok,given,i,marks)=>plus.edit(p=>{const r=p.runs['exam'+k];if(r)r.marks=marks.map(Number)}),
   exit:home,
   done:(marks,its)=>{
    const n=marks.filter(Boolean).length
    plus.edit(p=>{delete p.runs['exam'+k];const r=p.games['exam'+k]??={best:0,n:0};r.best=Math.max(r.best,n);r.n++})
    const fresh=settle()
    drill.result('نتيجة اختبار '+codes[k],marks,its,n>=need?'نجحت في الاختبار النهائي.':'النجاح من ٢٤ إجابة. راجع أخطاءك ثم أعد المحاولة، والأسئلة تتغيّر كل مرة.')
    if(fresh.includes(codes[k])||n>=need)action('عرض الشهادة',()=>show(list()[k]),'primary')
    else action('راجع أخطاءك',()=>go('/mistakes/'),'primary')
    action('كل الشهادات',home,'muted')
   }})
 }
 function show(c){
  if(!c.got)return home()
  stepper.open('show',home)
  page('شهادة '+c.ar,'<canvas id="diploma" width="2000" height="1414" role="img"></canvas><label for="learner">الاسم على الشهادة</label><input id="learner" maxlength="40" autocomplete="off" placeholder="اكتب اسمك الكامل" dir="auto"><p class="note">اكتب الاسم كما تريد ظهوره. يُحفظ مع تقدّمك ولا يظهر في ملفك العام.</p>')
  const canvas=$('diploma'),input=$('learner')
  canvas.setAttribute('aria-label','شهادة '+c.ar)
  input.value=plus.read().me.name||''
  const down=action('تحميل الشهادة PNG',()=>canvas.toBlob(blob=>{
   const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download='Englinoza-'+c.key+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
  }),'primary')
  const draw=()=>{down.disabled=!input.value.trim();paint(canvas,c,plus.clean(input.value).trim())}
  input.oninput=()=>{plus.edit(p=>{p.me.name=plus.clean(input.value).slice(0,40)});draw()}
  action('كل الشهادات',home,'muted')
  draw();Promise.all(['500','700','800'].map(w=>document.fonts?.load(w+' 40px Tajawal','شهادة'))).then(()=>{if(canvas.isConnected)draw()}).catch(()=>{})
 }
 function paint(canvas,c,name){
  const x=canvas.getContext('2d'),W=2000,H=1414,navy='#16264d',gold='#b98a2f',ink='#3d4966'
  const serif='Georgia, "Times New Roman", serif',arab='Tajawal, Arial, sans-serif'
  x.setTransform(1,0,0,1,0,0);x.fillStyle='#fffdf8';x.fillRect(0,0,W,H)
  // Fine interlaced waves behind the text, as on printed diplomas.
  x.lineWidth=1;x.strokeStyle='#16264d0b'
  for(let k=0;k<26;k++){x.beginPath();for(let px=90;px<=W-90;px+=10){const y=H/2+Math.sin(px/150+k/4)*(120+k*14);px===90?x.moveTo(px,y):x.lineTo(px,y)}x.stroke()}
  x.strokeStyle=navy;x.lineWidth=26;x.strokeRect(45,45,W-90,H-90)
  x.strokeStyle=gold;x.lineWidth=4;x.strokeRect(78,78,W-156,H-156);x.lineWidth=1.5;x.strokeRect(92,92,W-184,H-184)
  for(const [cx,cy,sx,sy] of [[92,92,1,1],[W-92,92,-1,1],[92,H-92,1,-1],[W-92,H-92,-1,-1]]){
   x.save();x.translate(cx,cy);x.scale(sx,sy);x.strokeStyle=gold;x.lineWidth=3
   for(const r of [46,62,78]){x.beginPath();x.arc(0,0,r,0,Math.PI/2);x.stroke()}
   x.restore()
  }
  const line=(t,px,y,font,color,max=1560,space='0px',dir='ltr')=>{x.font=font;x.fillStyle=color;x.textAlign='center';x.direction=dir;try{x.letterSpacing=space}catch{}x.fillText(t,px,y,max);try{x.letterSpacing='0px'}catch{}}
  line('ENGLINOZA',W/2,206,'700 44px '+serif,navy,900,'14px')
  x.fillStyle=gold;x.fillRect(W/2-70,232,140,3)
  line('Certificate of Completion',W/2,340,'400 92px '+serif,navy)
  line('شهادة إتمام',W/2,414,'700 46px '+arab,gold,900,'0px','rtl')
  line('This certifies that',W/2,508,'italic 36px '+serif,ink)
  const arabic=/[\u0600-\u06ff]/.test(name)
  line(name||'Your name',W/2,628,arabic?'800 92px '+arab:'700 92px '+serif,name?navy:'#b9c0d0',1500,'0px',arabic?'rtl':'ltr')
  x.fillStyle='#d9c79c';x.fillRect(W/2-520,664,1040,2)
  line('has successfully completed all requirements of the',W/2,734,'italic 36px '+serif,ink)
  line(c.en,W/2,826,'700 66px '+serif,navy)
  line(c.sub,W/2,882,'400 34px '+serif,ink)
  line(c.ar,W/2,942,'700 38px '+arab,gold,1200,'0px','rtl')
  c.got.facts.forEach(([k,v],i)=>{const px=W/2+(i-1)*400;line(v,px,1026,'700 46px '+serif,navy,370);line(k,px,1066,'400 26px '+serif,ink,370)})
  const py=1222
  for(const [px,v,k] of [[400,new Date(c.got.at*864e5).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}),'Date of issue'],[W-400,c.got.id,'Certificate number']]){
   line(v,px,py-18,'700 32px '+serif,navy,460);x.fillStyle=gold;x.fillRect(px-190,py,380,2);line(k,px,py+38,'400 26px '+serif,ink,460)
  }
  x.save();x.translate(W/2,1188)
  x.fillStyle=gold;x.beginPath();for(let k=0;k<72;k++){const r=k%2?80:90,a=k*Math.PI/36;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill()
  x.fillStyle=navy;x.beginPath();x.arc(0,0,68,0,7);x.fill();x.strokeStyle='#f1dca6';x.lineWidth=2;x.beginPath();x.arc(0,0,59,0,7);x.stroke()
  line('EN',0,6,'700 44px '+serif,'#f6e6bd');line('COMPLETED',0,32,'700 13px '+serif,'#f6e6bd',100,'2px')
  x.restore()
  line('Training completion award. Not an accredited language qualification and not affiliated with any test provider.',W/2,1303,'400 22px '+serif,'#7a8398')
 }
 return {home,intro,settle,list,earned:()=>Object.keys(plus.read().certs)}
})()
