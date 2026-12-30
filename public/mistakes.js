const mistakes=(()=>{
 const common=`I am agree with you.|I agree with you.|الفعل agree لا يحتاج am، فهو فعل وليس صفة.
He explained me the lesson.|He explained the lesson to me.|بعد explain نذكر الشيء أولاً ثم to والشخص.
I have 20 years.|I am 20 years old.|العمر بالإنجليزية يأتي مع be وليس have.
Open the light, please.|Turn on the light, please.|نستخدم turn on وturn off للأجهزة، وopen للباب والكتاب.
I did my best to don't be late.|I did my best not to be late.|نفي المصدر يكون بـ not to.
She is married with a doctor.|She is married to a doctor.|الصفة married تأخذ to.
The informations are useful.|The information is useful.|كلمة information لا تُجمع ولا تُعدّ.
I look forward to hear from you.|I look forward to hearing from you.|كلمة to هنا حرف جر، فيأتي بعدها ing.
He made me to wait.|He made me wait.|بعد make نستخدم أصل الفعل بلا to.
I want that you help me.|I want you to help me.|بعد want نضع الشخص ثم to مع الفعل.
In my opinion I think it is good.|In my opinion, it is good.|لا نجمع in my opinion مع I think.
Although it was late, but we stayed.|Although it was late, we stayed.|نستخدم although أو but، وليس الاثنين معاً.
The man he is tall.|The man is tall.|لا نكرّر الفاعل بضمير بعده.
I am living here since 2015.|I have lived here since 2015.|مع since نستخدم المضارع التام.
She asked me where do I live.|She asked me where I lived.|السؤال المنقول يأخذ ترتيب الجملة العادية.
I feel boring.|I feel bored.|صفة ed للشعور، وing لما يسبّب الشعور.
Everyone have a phone.|Everyone has a phone.|كلمة everyone تُعامل معاملة المفرد.
We discussed about the plan.|We discussed the plan.|الفعل discuss لا يأخذ about.
I am used to wake up early.|I am used to waking up early.|تعبير be used to يأتي بعده ing.
He is one of my best friend.|He is one of my best friends.|بعد one of نستخدم الجمع.
It depends of the weather.|It depends on the weather.|الفعل depend يأخذ on.
I went to home.|I went home.|كلمة home لا تحتاج to بعد go.
She gave me a good advice.|She gave me some good advice.|كلمة advice لا تُعدّ، فلا نستخدم a.
The life is short.|Life is short.|لا نستخدم the مع الأسماء العامة المجرّدة.`.split('\n').map(r=>r.split('|'))
 const labels={w:'المفردات',p:'كتابة الجمل',g:'القواعد',f:'إكمال الكلمة',y:'المرادفات',k:'أنواع الكلمات'}
 function word(l,i,stage=0){
  const row=data[l]?.[i]
  if(!row)return
  const key='w:'+l+':'+i
  if(l===2)return {key,kind:'choice',ask:'اختر الكلمة المناسبة',q:row[0],opts:row.slice(1,5),a:row[1],note:row[5]}
  const [en,ar]=row
  if(stage===1&&l>2){
   const start=i-i%10
   return {key,kind:'choice',ask:'ما الكلمة الإنجليزية؟',q:ar,opts:[en,...[3,6,8].map(k=>data[l][start+(i+k)%10][0])],a:en}
  }
  if(stage===2&&l>2)return {key,kind:'type',ask:'اكتب الكلمة بالإنجليزية',q:ar,a:en}
  return {key,kind:'choice',ask:'ما المعنى الصحيح؟',q:en,opts:row.slice(1,5),a:ar}
 }
 function item(key,stage){
  const [type,a,b]=key.split(':')
  if(type==='w')return word(+a,+b,stage)
  if(type==='p'){const r=phrases[a*10+ +b];return r&&{key,kind:'type',ask:'اكتب الجملة بالإنجليزية',q:r[1],a:r[0]}}
  if(type==='g'){const it=grammar.item(key);return it&&{...it}}
  if(type==='f')return det.item(key)
  if(type==='y')return games.item(key)
  if(type==='k')return kinds.item(key)
 }
 const rows=()=>Object.entries(plus.read().miss).map(([key,m])=>({key,...m,it:item(key,m.ok)})).filter(r=>r.it)
 const due=()=>Object.values(plus.read().miss).filter(r=>r.due<=day()).length
 function tabs(now){
  const box=drill.node('div');box.id='tabs'
  lab.querySelector('nav').after(box)
  action('أخطائي',()=>home(),now?'':'primary',box);action('أخطاء شائعة',usual,now?'primary':'',box)
 }
 function home(filter=''){
  stepper.root()
  // Sentences from the larger question bank have to be loaded before they can be shown.
  const ids=Object.keys(plus.read().miss),more=[det,kinds].filter(x=>x.lacks(ids))
  if(more.length&&!home.tried){home.tried=true;Promise.allSettled(more.map(x=>x.load())).then(()=>home(filter));return}
  const all=rows(),list=all.filter(r=>!filter||r.key[0]===filter),ready=list.filter(r=>r.due<=day())
  page('قسم الأخطاء','<div class="grid three"><div class="metric"><b>'+all.length+'</b>قيد المراجعة</div><div class="metric"><b>'+all.filter(r=>r.due<=day()).length+'</b>للمراجعة اليوم</div><div class="metric"><b>'+plus.read().mastered+'</b>أخطاء أتقنتها</div></div><p>كل إجابة خاطئة في الموقع تُحفظ هنا. يخرج الخطأ من القائمة بعد ثلاث إجابات صحيحة في أيام متباعدة، لأن التباعد يثبّت المعلومة.</p><div id="kinds"></div><div id="acts"></div><div id="missList"></div>')
  tabs(0)
  if(!all.length){action('ابدأ جولة كلمات',()=>go('/levels/'),'primary',$('acts'));$('missList').textContent='لا توجد أخطاء محفوظة. العب أي تمرين وستظهر أخطاؤك هنا.';return}
  const types=Object.keys(labels).filter(k=>all.some(r=>r.key[0]===k))
  if(types.length>1){
   action('الكل '+all.length,()=>home(),filter?'':'primary',$('kinds'))
   for(const k of types)action(labels[k]+' '+all.filter(r=>r.key[0]===k).length,()=>home(k),filter===k?'primary':'',$('kinds'))
  }
  if(ready.length)action('راجع أخطاء اليوم • '+Math.min(20,ready.length),()=>review(ready,filter),'primary',$('acts'))
  else $('acts').append(drill.node('p','note','أنهيت مراجعة اليوم. التدريب الإضافي لا يغيّر موعد المراجعة القادم.'))
  if(list.length>ready.length)action('تدرّب على كل الأخطاء',()=>review(list,filter),'',$('acts'))
  const host=$('missList')
  for(const r of list.sort((a,b)=>b.at-a.at).slice(0,60)){
   const el=drill.node('div','missRow'),q=drill.raw(drill.node('b','',r.it.q),r.it.q)
   el.append(q)
   const a=drill.node('p','','الصحيح ');a.append(Object.assign(drill.solution(r.it),{className:'ok'}));el.append(a)
   if(r.g){const g=drill.node('p','','إجابتك ');g.append((r.it.ui?drill.mark:drill.raw)(drill.node('bdi','bad',r.g),r.g));el.append(g)}
   const wait=r.due-day()
   el.append(drill.node('span','note',labels[r.key[0]]+' • أخطأت '+r.n+(r.n===1?' مرّة':' مرّات')+' • أتقنت '+r.ok+'/3 • '+(wait<=0?'اليوم':wait===1?'غداً':'بعد '+wait+' أيام')))
   host.append(el)
  }
  if(list.length>60)host.append(drill.node('p','note','نعرض أحدث ٦٠ خطأً.'))
 }
 function review(list,filter){
  const items=shuffle(list).sort((a,b)=>a.due-b.due).slice(0,20).map(r=>r.it)
  drill.run({title:'مراجعة الأخطاء',items,exit:()=>home(filter),done:(marks,its)=>{
   const n=drill.result('مراجعة الأخطاء',marks,its,'رجعت الأخطاء المتبقية إلى قائمتك.')
   if(n)plus.gain(5,'مراجعة مكتملة')
   action('قائمة الأخطاء',()=>home(filter),'primary')
  }})
 }
 function usual(){
  stepper.root()
  page('أخطاء شائعة','<p>أكثر الأخطاء التي تتكرّر عند المتحدثين بالعربية، مع التصحيح والسبب.</p><div id="missList"></div>')
  tabs(1)
  for(const [bad,good,why] of common){
   const el=drill.node('div','missRow')
   for(const [cls,t] of [['bad',bad],['ok',good]]){const p=drill.node('p');p.append(drill.mark(drill.node('bdi',cls,t),t));el.append(p)}
   el.append(drill.node('span','note',why));$('missList').append(el)
  }
  action('اختبر نفسك في الأخطاء الشائعة',quiz,'primary')
 }
 function quiz(){
  const items=shuffle(common).slice(0,10).map(([bad,good,note])=>({kind:'choice',ask:'أي جملة صحيحة؟',q:'',opts:[good,bad],a:good,note}))
  drill.run({title:'أخطاء شائعة',items,exit:usual,done:(m,its)=>{drill.result('أخطاء شائعة',m,its);action('مجموعة جديدة',quiz,'primary');action('القائمة',usual,'muted')}})
 }
 return {home,word,item,due}
})()
