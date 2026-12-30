// Pages of the exam section: today's plan, lessons, practice, the practice tests and their reports.
const exam=(()=>{
 const {T,ids,mean,scale,recent,stats,tier,ready,roadmap}=det,{node,mark}=drill
 const skillNames={reading:'القراءة',listening:'الاستماع',writing:'الكتابة',speaking:'المحادثة'},medal=['','🥉','🥈','🥇','💎'],medalName=['لم تبدأ','برونزي','فضّي','ذهبي','ماسي']
 const up=stepper.up,home0='/det/',link=(task,id)=>home0+'?task='+task+(id?'&id='+id:'')
 // time, amount in the real test, adaptive, subscore, what to do
 const facts={
  select:['٥ ثوانٍ لكل كلمة','١٥–١٨ كلمة',1,'القراءة','تظهر كلمة واحدة كل مرة. قرّر هل هي كلمة إنجليزية حقيقية.'],
  blanks:['٢٠ ثانية لكل جملة','٦–٩ جمل',1,'القراءة','جملة فيها كلمة حُذف نصفها الثاني. أكملها حرفاً حرفاً.'],
  cloze:['٣ دقائق لكل نص','٣–٦ نصوص',1,'القراءة','نص حُذف النصف الثاني من بعض كلماته. أكملها كلها.'],
  dictation:['دقيقة لكل جملة','٦–٩ جمل',1,'الاستماع','اسمع الجملة حتى ٣ مرات، واكتبها كما هي مع علامات الترقيم.'],
  reading:['٧ أو ٨ دقائق لكل نص','نصّان أو ثلاثة',1,'القراءة','نص واحد وستّ مهمّات: فراغات، وجملة ناقصة، وتحديد جوابين، وفكرة، وعنوان.'],
  listening:['٧:٤٥ دقيقة لكل محادثة','محادثتان أو ثلاث',1,'الاستماع والكتابة','اسمع موقفاً وأكمل معلوماته، ثم شارك في المحادثة، ثم لخّصها خلال ٧٥ ثانية.'],
  photo:['دقيقة لكل صورة','٣ صور',0,'الكتابة','صِف الصورة كتابةً بأدق ما يمكن.'],
  writing:['٣٠ ثانية تحضير، ثم ٥ دقائق + ٣ دقائق','سؤال ومتابعة',0,'الكتابة','اكتب رأيك، ثم أجب عن سؤال متابعة عن جانب لم تذكره.'],
  talkphoto:['٢٠ ثانية تحضير، ثم ٩٠ ثانية','صورة واحدة',0,'المحادثة','صِف الصورة بصوتك لشخص لا يراها.'],
  speak:['٢٠ ثانية تحضير، ثم ٩٠ ثانية','موضوع واحد',0,'المحادثة','اقرأ البطاقة ونقاطها، ثم تكلّم عنها.'],
  talk:['٣٥ ثانية لكل جواب','٦–٨ أسئلة',1,'المحادثة','شخصية تسألك عن موضوعين، والسؤال التالي يعتمد على جوابك.'],
  wsample:['٣٠ ثانية تحضير، ثم ٥ دقائق','موضوع واحد',0,'الكتابة','اكتب نصاً أطول يُرسل إلى الجامعات مع نتيجتك.'],
  ssample:['٣٠ ثانية تحضير، ثم حتى ٣ دقائق','موضوع واحد',0,'المحادثة','تكلّم عن موضوع. يُرسل التسجيل إلى الجامعات مع نتيجتك.']
 }
 const ar=n=>n.toLocaleString('ar-EG',{useGrouping:false})
 const button=(host,to,cls)=>{const a=node('a',cls);a.href=to;host.append(a);return a}
 // The official overall score is the average of the four subscores, rounded up to the next 0 or 5.
 const round5=x=>Math.max(10,Math.min(160,Math.ceil(x/5-1e-9)*5)),overall=sub=>round5(mean(Object.values(sub)))
 const skillScore=k=>{const list=ids.filter(id=>T[id][2]===k).map(known).filter(v=>v!==null);return list.length?scale(mean(list)):null}
 // What we know about a task: its own practice first, otherwise the last practice test.
 const known=id=>stats(id).n?recent(id):plus.read().me.lastExam?.types?.[id]??null
 const start=id=>Math.max(.25,Math.min(.9,known(id)??.5))

 // ---- today's plan: a warm-up, the two weakest skills and one strategy ----
 const doneToday=x=>{
  const p=plus.read(),d=day()
  if(x==='warm')return p.me.warm?.d===d
  if(x==='mock')return p.mocks.some(m=>day(m.at)===d)
  return x.startsWith('lab:')?stats(x.slice(4)).labDay===d:stats(x).day===d
 }
 function todayPlan(){
  const p=plus.read(),known=x=>['warm','mock'].includes(x)||T[x.replace('lab:','')]
  if(p.me.plan?.d===day()&&Array.isArray(p.me.plan.list)&&p.me.plan.list.every(known))return p.me.plan.list
  const weak=ids.slice().sort((a,b)=>(known(a)??.3)-(known(b)??.3)),first=weak[0],second=weak.find(id=>T[id][2]!==T[first][2]),lesson=weak.find(id=>(stats(id).lab||0)<8)
  const list=['warm',first,...(lesson?['lab:'+lesson]:[]),second]
  if(det.trained(1)>=7&&Date.now()-(p.mocks.at(-1)?.at||0)>7*864e5)list.push('mock')
  plus.edit(p=>{p.me.plan={d:day(),list}});return list
 }
 function settlePlan(){
  const plan=plus.read().me.plan
  if(plan?.d!==day()||plan.paid||!plan.list.every(doneToday))return
  plus.edit(p=>{p.me.plan={...p.me.plan,paid:1}});plus.gain(20,'أكملت خطة اليوم')
 }
 const planRow=x=>x==='warm'?['الإحماء اليومي','٦ كلمات، ٣ جمل، وإملاءان • ٥ دقائق',link('warm')]:x==='mock'?['اختبار كامل','مرّ أسبوع على آخر اختبار',link('mock')]:x.startsWith('lab:')?['استراتيجية: '+T[x.slice(4)][1],coach.types[x.slice(4)].lab.name,link('lab',x.slice(4))]:['تدريب: '+T[x][1],facts[x][0],link(x)]

 // ---- pages ----
 // What each type holds: the noun that follows its number, and the levels that can be chosen.
 const units={select:'كلمة',blanks:'جملة',cloze:'نصاً',dictation:'جملة',reading:'نصاً',listening:'محادثة',photo:'صورة',writing:'سؤالاً',talkphoto:'صورة',speak:'موضوعاً',talk:'موضوعاً',wsample:'موضوعاً',ssample:'موضوعاً'}
 const levels=['تلقائي','سهل','متوسط','صعب'],partners=['الكل','مع طالب','مع أستاذ'],hasLevels=['select','blanks','cloze','dictation','reading'],numbered=ids.filter(id=>!['select','blanks','dictation'].includes(id))
 const plenty=id=>(id==='select'?'أكثر من '+ar(Math.floor(shelf.size(id)/500)*500):ar(shelf.size(id)))+' '+units[id]
 const testName=n=>'نموذج '+ar(n+1)
 const meter=(host,done,all)=>{const bar=node('progress');bar.max=all;bar.value=done;host.append(bar)}
 // Four tabs: what to do today, the numbered tests, practice by type, and the tools.
 const tabs=[['','اليوم'],['tests','الاختبارات'],['types','التدريب'],['tools','الأدوات']]
 function home(tab=''){
  stepper.root()
  page('الاستعداد لاختبار Duolingo','<div id="tabs"></div><div id="tab"></div><p class="note">الدرجات هنا تقدير تدريبي ولا تضمن نتيجة رسمية. Englinoza موقع مستقل غير تابع لـ Duolingo، والاسم علامة تجارية لصاحبها، وكل الأسئلة هنا من كتابتنا.</p>')
  for(const [k,name] of tabs){const b=action(name,()=>{history.replaceState(history.state,'',k?link(k):home0);home(k)},k===tab?'primary':'',$('tabs'));if(k===tab)b.setAttribute('aria-current','page')}
  ;({tests:testsTab,types:typesTab,tools:toolsTab}[tab]||todayTab)($('tab'))
 }
 const startLabel=st=>st?'تابع '+(st.form!=null?testName(st.form):'الاختبار الكامل')+' • أكملت '+ar(plans.exam.filter(x=>x.k in st.parts).length)+' من '+ar(plans.exam.length)+' جزءاً':'ابدأ '+testName(shelf.next())+' • اختبار كامل، ساعة إلى ساعة وربع'
 function todayTab(host){
  const p=plus.read(),me=p.me,best=det.best(),quick=me.quick?.at?.(-1),last=p.mocks.at(-1),pct=ready(),plan=todayPlan(),done=plan.filter(doneToday).length
  host.innerHTML='<div class="hero130"><div class="ring" style="--p:'+pct+'"><b dir="ltr">'+pct+'%</b><small>جاهزيتك</small></div><div><b class="aim">هدفك ١٣٠</b><p id="when"></p></div></div><div class="grid four" id="subs"></div><div id="acts" class="stack"></div><h3 class="levelHead">خطة اليوم • '+ar(done)+' من '+ar(plan.length)+'</h3><div id="plan"></div>'
  const when=$('when'),left=me.examDate?Math.round(Date.parse(me.examDate)/864e5)-day():null
  when.textContent=best?'أفضل تقدير في اختبار كامل: '+best:'ابدأ بالاختبار السريع لتعرف نقطة انطلاقك.'
  const date=node('label','date'),input=node('input');input.type='date';input.value=me.examDate||'';date.append(node('span','',left===null?'موعد اختبارك':left<0?'مضى الموعد':left===0?'اختبارك اليوم. بالتوفيق!':'بقي '+ar(left)+' يوماً'),input);when.after(date)
  input.onchange=()=>{plus.edit(p=>{if(input.value)p.me.examDate=input.value;else delete p.me.examDate});home()}
  for(const k in skillNames){const v=skillScore(k),m=node('div','metric');m.append(node('b','',v??'—'),skillNames[k]);$('subs').append(m)}
  action(startLabel(p.runs.exam),()=>go(link('mock')),'primary',$('acts'))
  const two=node('div','pair');$('acts').append(two)
  action(p.runs.quick?'تابع الاختبار السريع':'⚡ اختبار سريع • ١٢ دقيقة',()=>go(link('quick')),'',two)
  action('🔥 الإحماء اليومي'+(me.warm?.run&&day()-me.warm.d<2?' • '+ar(me.warm.run)+' أيام':''),()=>go(link('warm')),'',two)
  if(last||quick)$('acts').append(node('p','note',(last?'آخر اختبار كامل: '+last.score+(last.full?'':' (من غير المحادثة)'):'')+(last&&quick?' • ':'')+(quick?'آخر اختبار سريع: '+quick.score:'')))
  for(const x of plan){const [t,sub,to]=planRow(x),ok=doneToday(x),a=button($('plan'),to,'planRow'+(ok?' done':''));a.append(node('i','',ok?'✓':''),node('b','',t),node('span','',sub))}
 }
 function testsTab(host){
  const p=plus.read(),st=p.runs.exam,count=counts.tests,taken=Array.from({length:count},(_,n)=>shelf.form(n)).filter(Boolean).length
  host.innerHTML='<p>'+ar(count)+' اختباراً كاملاً بترتيب الاختبار الحقيقي وأوقاته. لكل نموذج نصوصه ومحادثاته وصوره ومواضيعه، ولا يتكرر شيء منها في نموذج آخر. أما الكلمات والجمل فتتكيّف مع مستواك.</p><div class="shelfHead"><b>أكملت '+ar(taken)+' من '+ar(count)+'</b></div><div class="forms" id="forms"></div><div id="acts" class="stack"></div>'
  meter(host.querySelector('.shelfHead'),taken,count)
  for(let n=0;n<count;n++){
   const f=shelf.form(n),now=st?.form===n,b=button($('forms'),link('mock',n+1),'form'+(now?' now':f?' ok':n===shelf.next()&&!st?' next':''))
   b.append(node('span','',testName(n)),node('b','',f?f.best:now?'▶':'—'),node('small','',now?'أكملت '+ar(plans.exam.filter(x=>x.k in st.parts).length)+' من '+ar(plans.exam.length):f?f.full?'أفضل تقدير':'من غير المحادثة':'لم تبدأ'))
  }
  action(p.runs.quick?'تابع الاختبار السريع':'⚡ اختبار سريع • ١٢ دقيقة',()=>go(link('quick')),'',$('acts'))
  if(p.me.lastExam)action('📊 تقرير آخر اختبار',()=>go(link('result')),'',$('acts'))
  if(p.mocks.length){const box=node('div','trail');for(const m of p.mocks.slice(-8))box.append(node('span',m.score>=130?'ok':m.score>=100?'mid':'no',String(m.score)));$('acts').append(node('p','note','نتائج اختباراتك الكاملة، من الأقدم إلى الأحدث'),box)}
 }
 function typesTab(host){
  host.innerHTML='<p>اختر نوعاً واحداً وتدرّب عليه. الشريط يبيّن كم أنجزت من أسئلته.</p><div id="tasks"></div>'
  for(const k in skillNames){
   const grid=node('div','grid');$('tasks').append(node('h3','levelHead',skillNames[k]),grid)
   for(const id of ids.filter(id=>T[id][2]===k)){
    const r=stats(id),m=tier(id),b=button(grid,link(id),'taskCard t'+m),en=node('b','official',T[id][0]);en.dir='ltr'
    b.append(node('i','',medal[m]),en,node('span','',T[id][1]),node('small','',(r.n?'تقديرك '+scale(recent(id))+' • ':'')+plenty(id)));if(id!=='select')meter(b,shelf.done(id),shelf.size(id))
   }
  }
 }
 function toolsTab(host){
  host.innerHTML='<div class="grid tools" id="tools"></div><h3 class="levelHead">خارطة الوصول إلى ١٣٠</h3><div id="road"></div>'
  for(const [icon,t,to] of [['📘','دليل الاختبار والدرجات','guide'],['💬','بنك العبارات','kit'],['🚦','مسموح أم ممنوع؟','rules'],['🧮','حاسبة الدرجة','calc'],['🎧','فحص الصوت والمايك','check'],['📊','تقرير آخر اختبار','result']]){if(to==='result'&&!plus.read().me.lastExam)continue;const a=button($('tools'),link(to),'taskCard');a.append(node('i','',icon),node('b','',t))}
  for(const [t,n,g,to] of roadmap()){const a=button($('road'),to,n>=g?'step done':'step');a.append(node('span','',(n>=g?'✓ ':'')+t),node('bdi','',n+' / '+g));meter(a,n,g)}
 }
 function intro(id){
  stepper.root()
  const [time,amount,adaptive,score,what]=facts[id],c=coach.types[id],r=stats(id),m=tier(id)
  page(T[id][1],'<div class="tag official" dir="ltr">'+T[id][0]+'</div><p>'+what+'</p><div class="facts"><span>⏱ '+time+'</span><span>'+amount+'</span><span>'+(adaptive?'يتكيّف مع مستواك':'غير متكيّف')+'</span><span>يؤثر على '+score+'</span></div><div id="acts"></div><h3>خطة الحل خطوة بخطوة</h3><ol class="plan"></ol><h3>أخطاء تخسّرك الدرجات</h3><ul class="rules traps"></ul><p class="note"><b>كيف يُصحَّح؟</b> '+c.graded+'</p>')
  for(const [when,text] of c.steps){const li=node('li');li.append(node('b','',when),node('span','',text));lab.querySelector('.plan').append(li)}
  for(const t of c.traps)lab.querySelector('.traps').append(node('li','',t))
  const all=shelf.size(id),done=shelf.done(id),head=node('div','shelfHead');head.append(node('b','',plenty(id)+(id==='select'?'':' • أنجزت '+ar(done))));if(id!=='select')meter(head,done,all);$('acts').append(head)
  const options=hasLevels.includes(id)?levels:id==='listening'?partners:null
  if(options){
   const row=node('div','segment'),now=plus.read().me['lv'+id]||0;row.setAttribute('role','group');row.setAttribute('aria-label',id==='listening'?'المحادثات':'المستوى')
   options.forEach((name,v)=>{const b=action(name,()=>{plus.edit(p=>{p.me['lv'+id]=v});for(const x of row.children)x.setAttribute('aria-pressed',String(x===b))},'',row);b.setAttribute('aria-pressed',String(v===now))});$('acts').append(row)
  }
  action('ابدأ التدريب',()=>practice(id),'primary',$('acts'))
  if(numbered.includes(id))action('📚 اختر برقم السؤال',()=>go(link('all',id)),'',$('acts'))
  action('🎯 تمرين الاستراتيجية: '+c.lab.name+(r.lab!=null?' • أفضل نتيجة '+ar(r.lab)+' من ١٠':''),()=>go(link('lab',id)),'',$('acts'))
  if(r.n){const box=node('div','trail');for(const v of r.recent||[])box.append(node('span',v>=.8?'ok':v>=.5?'mid':'no',String(scale(v))));$('acts').append(node('p','note',(medal[m]?medal[m]+' ':'')+medalName[m]+' • آخر تقديراتك'),box)}
  action('كل الأنواع',()=>up(link('types')),'muted')
 }
 // Every question of a type by number, so a learner can work through all of them.
 function library(id){
  stepper.root()
  page(T[id][1],'<p>اختر أي رقم. العلامة ✓ لما أنجزته، والإطار المتقطّع لما حفظناه لنموذج لم تأخذه بعد.</p><div class="shelfHead"><b>أنجزت '+ar(shelf.done(id))+' من '+ar(shelf.size(id))+'</b></div><div class="shelf" id="shelf"></div>')
  meter(lab.querySelector('.shelfHead'),shelf.done(id),shelf.size(id))
  const from=shelf.base(id),names=id==='listening'?['','','مع موظف','مع طالب','مع أستاذ']:['','A2','A2 – B1','B2','C1']
  for(let i=from;i<from+shelf.size(id);i++){
   const l=shelf.level(id,i),ok=shelf.isDone(id,i),kept=shelf.kept(shelf.pool[id],i),b=action(String(i-from+1),()=>practice(id,i),'lv'+l+(ok?' ok':'')+(kept&&!ok?' kept':''),$('shelf'))
   b.setAttribute('aria-label','رقم '+(i-from+1)+(names[l]?' • '+names[l]:'')+(ok?' • أنجزته':''));if(names[l])b.title=names[l]
  }
  const seen=[...new Set([...$('shelf').children].map(b=>+b.className.match(/lv(\d)/)[1]))].filter(l=>names[l]).sort()
  if(seen.length){const key=node('div','shelfKey');for(const l of seen)key.append(node('span','lv'+l,names[l]));$('shelf').before(key)}
  action('رجوع',()=>up(link(id)),'muted')
 }
 const trail=(host,list)=>{if(!list?.length)return;const box=node('div','trail');box.setAttribute('aria-label','مسار الأسئلة');for(const [t,ok] of list)box.append(node('span',ok?'ok':'no',(t?t+' ':'')+(ok?'✓':'✕')));host.append(box)}
 function practice(id,no){
  const lv=plus.read().me['lv'+id]||0,base=lv&&hasLevels.includes(id)?[0,.42,.62,.85][lv]:start(id)
  stepper.open('task',()=>no==null?intro(id):library(id))
  tasks[id]({at:base,id:no,...(no!=null?{}:id==='listening'?{who:['','student','professor'][lv]}:{lv}),exit:()=>no==null?intro(id):library(id),done:(p,info={})=>{
   if(p===null){intro(id);return}
   for(const b of lab.querySelectorAll(':scope>button,#drillMsg button.primary'))b.remove()
   const before=tier(id);shelf.tick(id,info.ids)
   plus.edit(q=>{const r=q.skills[id]??={};r.n=(r.n||0)+1;r.best=Math.max(r.best||0,Math.round(p*100));r.day=day();r.recent=[...(r.recent||[]),Math.round(p*100)/100].slice(-5)})
   const after=tier(id),box=node('div','verdict');lab.append(box)
   box.append(node('b','',scale(p)+' من 160'),node('span','','تقدير هذا التدريب'+(info.raw?' • '+info.raw:'')));trail(box,info.trail)
   if(after>before)box.append(node('strong','','وصلت إلى المستوى ال'+medalName[after]+' '+medal[after]))
   else if(after<4){const need=[0,[2,.65],[3,.8],[5,.86]][after];if(need)box.append(node('small','','ال'+medalName[after+1]+' '+medal[after+1]+' يحتاج '+ar(need[0])+' تدريبات على الأقل بمعدّل '+ar(scale(need[1]))))}
   const weak=p<.65&&(stats(id).lab||0)<8
   if(weak)action('🎯 تمرين الاستراتيجية أولاً',()=>go(link('lab',id)),'primary')
   const after1=no!=null&&no+1<shelf.base(id)+shelf.size(id)
   if(after1)action('التالي: رقم '+ar(no+2-shelf.base(id)),()=>practice(id,no+1),weak?'':'primary')
   action('تدريب آخر',()=>practice(id),weak||after1?'':'primary');if(no!=null)action('📚 كل الأرقام',()=>library(id));action('كل الأنواع',()=>up(link('types')),'muted')
   plus.gain(p>=.8?15:p>=.5?10:0,'تدريب مكتمل');plus.event('det');settlePlan()
   box.scrollIntoView({block:'nearest'})
  }})
 }
 function strategy(id){
  const c=coach.types[id].lab
  drill.run({title:c.name,items:shuffle(c.items),exit:stepper.back,done:(marks,items)=>{
   const right=drill.result(c.name,marks,items),ten=Math.round(right/items.length*10),old=stats(id).lab||0
   $('lead').textContent=ten>=8?'أتقنت هذه الاستراتيجية. طبّقها الآن في التدريب.':'اقرأ الملاحظات وأعد التمرين حتى تصل إلى ٨ من ١٠.'
   plus.edit(p=>{const r=p.skills[id]??={};r.lab=Math.max(r.lab||0,ten);r.labDay=day()})
   if(ten>=8&&old<8)plus.gain(10,'استراتيجية جديدة')
   settlePlan();action('طبّقها: '+T[id][1],()=>up(link(id)),'primary',$('acts'));action('إعادة التمرين',()=>strategy(id),'',$('acts'));action('كل الأنواع',()=>up(link('types')),'muted',$('acts'))
  }})
 }
 function warm(){
  const at=skill=>{const v=ids.filter(id=>T[id][2]===skill).map(known).filter(v=>v!==null);return v.length?Math.max(.3,Math.min(.85,mean(v))):.5}
  const out=stepper.back,got=[]
  tasks.select({n:6,at:at('reading'),exit:out,done:p=>{got.push(p);tasks.blanks({n:3,at:at('reading'),exit:out,done:p=>{got.push(p);tasks.dictation({n:2,at:at('listening'),exit:out,done:p=>{got.push(p);end()}})}})}})
  function end(){
   const old=plus.read().me.warm||{},first=old.d!==day(),run=first?(day()-old.d===1?old.run+1:1):old.run,score=scale(mean(got))
   plus.edit(p=>{p.me.warm={d:day(),run,best:Math.max(old.best||0,score)}})
   page('الإحماء اليومي','<div class="grade">🔥 '+ar(run)+'</div><p>'+(run>1?'أيام متتالية من الإحماء':'يومك الأول. ارجع غداً حتى تستمر السلسلة.')+'</p><div class="grid three"><div class="metric"><b>'+scale(got[0])+'</b>كلمات</div><div class="metric"><b>'+scale(got[1])+'</b>جمل</div><div class="metric"><b>'+scale(got[2])+'</b>إملاء</div></div><p class="note">تقدير اليوم '+score+' • أفضل إحماء '+Math.max(old.best||0,score)+'</p>')
   if(first)plus.gain(15,'إحماء اليوم');plus.event('det');settlePlan()
   action('المهمّة التالية في خطتك',()=>up(home0),'primary')
  }
 }

 // ---- practice tests ----
 const part=(k,t,o)=>({k,t,o}),mix=k=>[part('d'+k,'dictation',{n:2}),part('c'+k,'cloze')]
 const plans={
  // Same order and amounts as the real test: adaptive tasks first, then writing, speaking and the two samples.
  exam:[part('select','select',{n:18}),part('blanks','blanks',{n:9}),...mix(1),...mix(2),...mix(3),part('r1','reading',{kind:'n',secs:480}),part('r2','reading',{kind:'e',secs:420}),part('l1','listening',{who:'student'}),part('l2','listening',{who:'professor'}),part('p1','photo',{step:'الصورة 1 من 3'}),part('p2','photo',{step:'الصورة 2 من 3'}),part('p3','photo',{step:'الصورة 3 من 3'}),part('writing','writing'),part('talkphoto','talkphoto'),part('speak','speak'),part('talk','talk',{per:[4,3]}),part('wsample','wsample'),part('ssample','ssample')],
  quick:[part('select','select',{n:12}),part('blanks','blanks',{n:4}),part('d1','dictation',{n:2}),part('c1','cloze'),part('p1','photo'),part('speak','speak')]
 }
 const phases=[['كلمات',['select','blanks']],['إملاء ونصوص',['dictation','cloze']],['قراءة',['reading']],['محادثة',['listening']],['كتابة',['photo','writing']],['كلام',['talkphoto','speak','talk']],['عيّنات',['wsample','ssample']]],phase=t=>phases.findIndex(x=>x[1].includes(t))
 let active=null
 // The parts of a numbered test point at its own questions. Tests from before the numbers choose freely.
 function planOf(kind,st){
  const t=kind==='exam'&&st.form!=null&&bankX.tests[st.form];if(!t)return plans[kind]
  // The learner's level decides the order of the three texts, and none of them comes twice.
  const used=['c1','c2','c3'].flatMap(k=>st.log?.[k]?.[0]||[]),left=t.c.filter(i=>!used.includes(i)),texts={among:left.length?left:t.c}
  const own={r1:{id:t.n},r2:{id:t.e},l1:{id:t.s},l2:{id:t.p},c1:texts,c2:texts,c3:texts,p1:{id:t.ph[0]},p2:{id:t.ph[1]},p3:{id:t.ph[2]},talkphoto:{id:t.ph[3]},writing:{id:t.w},speak:{id:t.sp},talk:{id:t.t},wsample:{id:t.ws},ssample:{id:t.ss}}
  return plans.exam.map(x=>({...x,o:{...x.o,...own[x.k]}}))
 }
 document.addEventListener('visibilitychange',()=>{
  if(!active)return
  if(document.hidden)plus.edit(p=>{const s=p.runs[active];if(s)s.left=(s.left||0)+1})
  else plus.toast('في الاختبار الحقيقي، ترك النافذة قد يلغي نتيجتك')
 })
 // Tests that were started before the section was rebuilt continue with the parts already done.
 function migrate(){
  const old=plus.read().runs.mock;if(!old)return
  const keys=['select','blanks','c1','d1','r2','c2','l2','p1','writing','speak','talkphoto','talk']
  plus.edit(p=>{if(!p.runs.exam&&Array.isArray(old.parts)&&old.parts.length)p.runs.exam={at:old.at,parts:Object.fromEntries(old.parts.map((v,i)=>[keys[i],v]))};delete p.runs.mock})
 }
 function test(kind,no){
  migrate()
  const full=kind==='exam',st=plus.read().runs[kind],wish=full&&no>=0&&no<counts.tests?no:null
  if(st&&(wish===null||wish===st.form))return next(kind)
  const back=()=>up(full?link('tests'):home0)
  if(st){
   // Another test is still open. It is only given up when the learner says so.
   page(testName(wish),'<p>عندك اختبار غير مكتمل: '+(st.form!=null?testName(st.form):'الاختبار الكامل')+'، أكملت منه '+ar(plans.exam.filter(x=>x.k in st.parts).length)+' من '+ar(plans.exam.length)+' جزءاً. أكمله أولاً حتى تحصل على تقديره.</p>')
   action('تابع الاختبار المفتوح',()=>next(kind),'primary')
   action('احذفه وابدأ '+testName(wish),()=>{if(confirm('ستُحذف أجزاء هذا الاختبار غير المكتمل. متأكد؟')){plus.edit(p=>{delete p.runs[kind]});test(kind,wish)}});action('رجوع',back,'muted');return
  }
  const form=full?wish??shelf.next():null,old=full&&shelf.form(form),begin=()=>{plus.edit(p=>{p.runs[kind]={at:Date.now(),parts:{},...(full?{form}:{})}});next(kind)}
  page(full?testName(form):'الاختبار السريع',full?'<p>واحد وعشرون جزءاً بترتيب الاختبار الحقيقي وأوقاته: لا تلميحات، ولا تصحيح أثناء الحل، والصوت بسرعته الطبيعية. يستغرق ساعة إلى ساعة وربع، وبعده تراجع كل سؤال وجوابه.</p><div class="stages"></div><h3>قبل أن تبدأ</h3><div class="self" id="list"></div><p class="note">يُحفظ كل جزء عند إكماله. إذا أغلقت الصفحة ترجع إلى الجزء نفسه.</p>':'<p>ستة أجزاء من المهارات الأربع خلال ١٢ دقيقة تقريباً، من غير تلميحات. مناسب لقياس سريع، لكنه أقل دقة من الاختبار الكامل ولا يُحتسب للشهادة.</p>')
  if(old)$('list').previousElementSibling.before(node('p','note','أخذت هذا النموذج من قبل، وأفضل تقدير لك فيه '+old.best+'.'))
  if(full){for(const [t] of phases)lab.querySelector('.stages').append(node('span','',t));for(const t of ['أنا في مكان هادئ ومعي ساعة وربع','الصوت والمايك يعملان','أغلقت المدقّق الإملائي وبقية التطبيقات']){const l=node('label'),c=node('input');c.type='checkbox';l.append(c,' '+t);$('list').append(l)}}
  action('ابدأ الاختبار',begin,'primary');if(full){action('🎧 فحص الصوت والمايك',()=>go(link('check')));action('كل النماذج',()=>up(link('tests')))}action('رجوع',back,'muted')
 }
 function next(kind,last){
  active=null
  const st=plus.read().runs[kind];if(!st)return test(kind)
  const plan=planOf(kind,st),title=kind==='exam'?st.form!=null?testName(st.form):'الاختبار الكامل':'الاختبار السريع'
  const i=plan.findIndex(x=>!(x.k in st.parts))
  if(i<0)return score(kind,st)
  const {k,t,o}=plan[i],known=Object.values(st.parts).filter(v=>v!==null)
  const begin=()=>{
   stepper.open('task',()=>next(kind),'هذا الجزء لم يكتمل. إذا رجعت الآن ستعيده من بدايته. متأكد؟')
   active=kind
   tasks[t]({...o,mock:true,at:known.length?Math.max(.25,Math.min(.9,mean(known))):.5,done:(p,info={})=>{
    active=null;shelf.tick(t,info.ids)
    plus.edit(q=>{
     const s=q.runs[kind]??=st
     // What was asked, and which answers were right, for the review after the test.
     if(info.ids)s.log={...s.log,[k]:[info.ids,(info.trail||[]).map(x=>x[1]?1:0).join('')]}
     s.parts[k]=p===null?null:Math.round(p*1000)/1000
     if(info.summary!=null)s.parts[k+'s']=Math.round(info.summary*1000)/1000
     if(info.text)s.texts=[...(s.texts||[]).filter(x=>x.k!==k),{k,draft:(info.q+'\n\n'+info.text).slice(0,2600)}]
    })
    next(kind,t)
   }})
  }
  // Tasks of one group follow each other without a pause, as in the real test.
  if(last&&phase(last)===phase(t)&&(last===t||['dictation','cloze'].includes(t)))return begin()
  const [time,,,,what]=facts[t]
  stepper.root(true)
  page(title,'<div class="stages"></div><div class="tag official" dir="ltr">'+T[t][0]+'</div><h3>'+T[t][1]+'</h3><p>'+what+'</p><p class="note">⏱ '+time+' • الجزء '+ar(i+1)+' من '+ar(plan.length)+'</p>')
  phases.forEach(([n,types],x)=>{if(plan.some(y=>types.includes(y.t)))lab.querySelector('.stages').append(node('span',x<phase(t)?'past':x===phase(t)?'now':'',n))})
  action('ابدأ',begin,'primary').focus({preventScroll:true})
  if(T[t][2]==='speaking')action('تخطّي هذا الجزء',()=>{plus.edit(p=>{(p.runs[kind]??=st).parts[k]=null});next(kind,t)})
  action('أكمل لاحقاً',()=>up(home0),'muted')
  if(i)action('إلغاء هذا الاختبار',()=>{if(confirm('ستُحذف أجزاء هذا الاختبار غير المكتمل. متأكد؟')){plus.edit(p=>{delete p.runs[kind]});up(home0)}},'muted')
 }
 // Longer tasks say more about a skill. The official weights are not published, so these are our own.
 const weights={reading:{select:1,blanks:1,cloze:2,reading:3},listening:{dictation:2,listening:3},writing:{photo:1.2,writing:1.8,wsample:1.8,summary:.6},speaking:{talkphoto:1,speak:1,talk:1.3,ssample:1.4}}
 function score(kind,st){
  const plan=plans[kind],types={},sub={}
  for(const id of ids){const v=plan.filter(x=>x.t===id).map(x=>st.parts[x.k]).filter(v=>v!=null);if(v.length)types[id]=mean(v)}
  const sums=plan.map(x=>st.parts[x.k+'s']).filter(v=>v!=null);if(sums.length)types.summary=mean(sums)
  for(const k in weights){let a=0,b=0;for(const [id,w] of Object.entries(weights[k]))if(types[id]!=null){a+=w*types[id];b+=w}if(b)sub[k]=scale(a/b)}
  const full=plan.every(x=>st.parts[x.k]!=null),m={at:st.at,score:overall(sub),sub,full}
  const before=plus.read().mocks.at(-1)
  plus.edit(p=>{
   delete p.runs[kind]
   if(kind==='exam')p.mocks=[...p.mocks.filter(x=>x.at!==m.at),m].slice(-20);else p.me.quick=[...(Array.isArray(p.me.quick)?p.me.quick:[]),{at:m.at,score:m.score}].slice(-10)
   if(st.form!=null){const f=p.me['form'+(st.form+1)];p.me['form'+(st.form+1)]={best:Math.max(f?.best||0,m.score),last:m.score,at:m.at,full:f?.full||full?1:0}}
   p.me.lastExam={...m,kind,types,form:st.form,log:st.log||{},texts:st.texts||[],left:st.left||0,...(kind==='exam'&&before?{before:before.score}:{})}
  })
  plus.gain(kind==='exam'?50:20,kind==='exam'?'اختبار كامل مكتمل':'اختبار سريع مكتمل');plus.event('det');if(kind==='exam')awards.settle();settlePlan();players.sync()
  stepper.root(true);result()
 }
 function result(){
  const m=plus.read().me.lastExam;if(!m?.sub)return home()
  const total=m.score,low=Object.entries(m.sub).sort((a,b)=>a[1]-b[1])[0][0],two=(a,b)=>m.sub[a]&&m.sub[b]?round5((m.sub[a]+m.sub[b])/2):null
  page(m.kind==='exam'?m.form!=null?'تقرير '+testName(m.form):'تقرير الاختبار الكامل':'تقرير الاختبار السريع','<div class="grade big" dir="ltr">'+total+'</div><p>تقدير تدريبي من ١٦٠، والمدى المتوقّع '+Math.max(10,total-10)+' إلى '+Math.min(160,total+10)+(m.full||m.kind==='quick'?'':' • من غير احتساب أجزاء تخطّيتها')+'</p>'+(m.before?'<p>'+(total>m.before?'▲ أعلى بـ '+(total-m.before)+' من اختبارك السابق':total<m.before?'▼ أقل بـ '+(m.before-total)+' من اختبارك السابق':'مثل اختبارك السابق')+'</p>':'')+'<div class="grid four" id="subs"></div><div class="grid four derived" id="derived"></div><p>'+(total>=130?'وصلت إلى نطاق هدفك. ثبّته باختبار ثانٍ في يوم آخر.':'أضعف مهارة لديك الآن هي '+skillNames[low]+'، وقد رتّبنا لك الأنواع من الأضعف إلى الأقوى.')+'</p><div id="rank"></div><div id="texts"></div><p class="note">يعتمد التقدير على أسئلة محدودة وتصحيح آلي للكتابة والكلام، وقد يختلف عن النتيجة الرسمية بفارق ملحوظ. جرّب أيضاً الاختبار التدريبي الرسمي المجاني.</p>')
  for(const [k,v] of Object.entries(m.sub)){const x=node('div','metric');x.append(node('b','',v),skillNames[k]);$('subs').append(x)}
  for(const [t,v] of [['القراءة والكتابة',two('reading','writing')],['المحادثة والاستماع',two('speaking','listening')],['الفهم',two('reading','listening')],['الإنتاج',two('speaking','writing')]])if(v){const x=node('div','metric');x.append(node('b','',v),t);$('derived').append(x)}
  const rank=Object.entries(m.types).filter(([id])=>T[id]).sort((a,b)=>a[1]-b[1])
  for(const [id,v] of rank){const a=button($('rank'),link(id),'step'),bar=node('progress');bar.max=160;bar.value=scale(v);a.append(node('span','',T[id][1]),node('bdi','',scale(v)),bar)}
  if(m.left)$('texts').append(node('p','warn','تركت نافذة الاختبار '+ar(m.left)+' مرة. في الاختبار الحقيقي قد يُلغى الاختبار بسبب ذلك.'))
  if(m.texts?.length){
   $('texts').append(node('h3','','راجع إجاباتك'))
   for(const x of m.texts){
    const plan=plans[m.kind].find(y=>y.k===x.k);if(!plan)continue
    const [q,...rest]=String(x.draft).split('\n\n'),text=rest.join('\n\n'),speech=T[plan.t][2]==='speaking',d=node('details','translation'),item=itemOf(plan.t,m.log?.[x.k]?.[0]?.[0]),r=grader.rate(text,{keys:Array.isArray(item?.keys)?item.keys:undefined,target:{photo:40,listening:50,writing:190,wsample:130,talk:250,ssample:260}[plan.t]||120,speech,secs:speech?90:0})
    d.append(node('summary','',T[plan.t][1]));if(item?.photo)picture(d,item);else d.append(mark(node('p','note',q),q));d.append(mark(node('p','',text||'—'),'a'));if(r.n>=5)grader.bars(d,r.crit);if(r.tips.length){const ul=node('ul','rules');for(const t of r.tips)ul.append(node('li','',t));d.append(ul)}
    const best=item&&(item.model||item.summary||(plan.t==='writing'?item[3]:''));if(best)grader.model(d,best)
    $('texts').append(d)
   }
  }
  if(Object.keys(m.log||{}).length)action('📖 راجع الأسئلة والأجوبة الصحيحة',()=>go(link('review')))
  const weak=rank[0]?.[0]
  if(weak)action('ابدأ بالأضعف: '+T[weak][1],()=>go(link(weak)),'primary');action('خطة اليوم',()=>up(home0));action('راجع أخطاءك',()=>go('/mistakes/'),'muted')
 }

 const itemOf=(t,i)=>Number.isInteger(i)?shelf.list(t)[i]:null
 const picture=(host,p)=>{const box=node('div');box.innerHTML=tasks.shot(p);host.append(...box.childNodes)}
 // Every question of the last test with its right answer. The real test never shows this.
 function review(){
  const m=plus.read().me.lastExam;if(!m?.log)return home()
  page('مراجعة الأسئلة','<p>افتح أي جزء لترى أسئلته وأجوبتها الصحيحة. هنا تتعلم من الاختبار أكثر مما تتعلم من الدرجة.</p><div id="parts"></div>')
  // A line runs in the direction of its first text, so an English sentence and its answer read from the left.
  const row=(host,ok,first)=>{const p=mark(node('p','solved'),first);if(ok!=null)p.append(node('b',ok?'good':'bad',ok?'✓':'✕'),' ');host.append(p);return p}
  const line=(host,ok,text,sound)=>{const p=row(host,ok,text);p.append(node('span','',text));if(sound)action('🔊',()=>tasks.say(text,sound),'hear',p).setAttribute('aria-label','اسمع');return p}
  const pair=(host,ok,q,a)=>row(host,ok,q||a).append(node('span','',q),' ',mark(node('mark','',a),a))
  const show={
   blanks:(d,list,got)=>list.forEach((i,n)=>{const [t,,arabic]=detData.blanks[i]||[];if(!t)return;const [a,w,b]=t.split(/[{}]/),p=line(d,got[n]==='1',a);p.append(node('mark','',w),node('span','',b),' ',mark(node('small','',arabic),arabic))}),
   dictation:(d,list,got)=>list.forEach((i,n)=>line(d,got[n]==='1',bankX.dictation[i][0],{file:'d'+i})),
   cloze:(d,[i])=>{const [t,text]=bankX.cloze[i];d.append(mark(node('h4','',t),t));line(d,null,text)},
   reading:(d,[i],got)=>{
    const p=bankX.reading[i]
    for(const t of p.text){const el=mark(node('p','solved'),'a');for(const bit of t.split(/(\{\w+\})/)){const k=bit.match(/^\{(\w+)\}$/)?.[1];if(k)el.append(node('mark','',k==='gap'?p.missing[0]:p.gaps[k][0]));else el.append(bit)}d.append(el)}
    const rows=[['الفراغات',p.gaps.map(g=>g[0]).join(', ')],['الجملة الناقصة',p.missing[0]],[p.find[0][0],p.find[0][2]],[p.find[1][0],p.find[1][2]],['فكرة النص',p.idea[0]],['العنوان',p.titles[0]]]
    rows.forEach(([q,a],n)=>pair(d,got[n]==='1',q,a))
   },
   listening:(d,[i],got)=>{
    const c=bankX.listening[i],face=(c.who==='professor'?'p':'')+c.voice
    line(d,null,c.story,{who:'f',file:'l'+i});for(const [a,b] of c.fill)pair(d,got[0]==='1',a,b)
    c.turns.forEach(([say,best],n)=>{if(say)line(d,null,say,{who:face,file:'l'+i+'-'+n});pair(d,got[n+1]==='1','',best)})
   }
  }
  for(const x of plans[m.kind]||[]){
   const [list,got='']=m.log[x.k]||[];if(!list?.length||!show[x.t])continue
   const d=node('details','translation'),right=[...got].filter(c=>c==='1').length;d.append(node('summary','',T[x.t][1]+(got.length>1?' • '+ar(right)+' من '+ar(got.length):'')))
   // Opened parts are built on demand, so a long report opens at once.
   d.ontoggle=()=>{if(d.open&&!d.dataset.full){d.dataset.full=1;try{show[x.t](d,list,got)}catch{}}};$('parts').append(d)
  }
  action('التقرير',()=>up(link('result')),'primary');action('راجع أخطاءك',()=>go('/mistakes/'));action('كل النماذج',()=>up(link('tests')),'muted')
 }

 // ---- tools ----
 function guide(){
  page('دليل الاختبار','<p>مدة الاختبار نحو ساعة: ٥ دقائق للإعداد، ثم نحو ٤٥ دقيقة من الأسئلة المتكيّفة والكتابة والكلام، ثم عيّنتان للكتابة والكلام تُرسلان إلى الجامعات.</p><div class="stages">'+phases.map(([t])=>'<span class="past">'+t+'</span>').join('')+'</div><div class="table"><table><tr><th>النوع</th><th>العدد</th><th>الوقت</th></tr>'+ids.map(id=>'<tr><td><bdi class="official">'+T[id][0]+'</bdi><br>'+T[id][1]+'</td><td>'+facts[id][1]+'</td><td>'+facts[id][0]+'</td></tr>').join('')+'</table></div>'
  +'<h3>كيف يتكيّف الاختبار؟</h3><p>كل جواب صحيح يجلب سؤالاً أصعب، وكل خطأ يجلب أسهل. لذلك لا تقلق إذا صعبت الأسئلة، فهذه علامة جيدة. وتدريباتنا هنا تعمل بالطريقة نفسها.</p>'
  +'<h3>كيف تُحسب الدرجة؟</h3><p>لكل من القراءة والاستماع والكتابة والمحادثة درجة من ١٠ إلى ١٦٠، والدرجة الكلية متوسط الأربع مقرّباً إلى أعلى خمسة. يُصحَّح الكلام والكتابة بمعايير المحتوى والترابط والقواعد والمفردات، ويزيد الكلام بالطلاقة والنطق.</p><div class="table"><table><tr><th>الدرجة</th><th>المستوى</th><th>يقابل IELTS تقريباً</th></tr><tr><td>١٥٥–١٦٠</td><td>C2</td><td>—</td></tr><tr><td>١٤٠</td><td>C1</td><td>٧٫٥</td></tr><tr><td><b>١٣٠</b></td><td><b>بداية C1</b></td><td><b>٧</b></td></tr><tr><td>١٢٠</td><td>B2</td><td>٦٫٥</td></tr><tr><td>١٠٠</td><td>بداية B2</td><td>٥٫٥</td></tr><tr><td>٦٠</td><td>بداية B1</td><td>—</td></tr></table></div>'
  +'<h3>ماذا يعني مستوى ١٣٠؟</h3><ul class="rules"><li>أفكار مطوّرة ومرتبطة بالسؤال، مع أسباب وأمثلة محدّدة.</li><li>تسلسل واضح وروابط متنوّعة في مكانها.</li><li>تراكيب متنوّعة وأخطاء نادرة لا تعيق الفهم.</li><li>مفردات دقيقة ومتلازمات طبيعية، من غير تكلّف.</li><li>كلام مسموع بوقفات طبيعية عند نهاية العبارات.</li></ul>'
  +'<h3>خطة أسبوعية مقترحة</h3><ul class="rules"><li>كل يوم: الإحماء، وخطة اليوم، ومراجعة أخطائك.</li><li>ثلاثة أيام: جولتا مفردات وقاعدة واحدة.</li><li>يومان: كتابة تفاعلية، ثم أعد كتابة النص نفسه بعد الملاحظات.</li><li>يومان: عشر دقائق كلام بصوت مسموع، واسمع تسجيلك.</li><li>كل أسبوعين: اختبار كامل في وقت اختبارك الحقيقي نفسه.</li></ul><h3>يوم الاختبار</h3><ul class="rules" id="ready"></ul><p class="note">قد يتغيّر عدد الأسئلة وأوقاتها. راجع <a href="https://englishtest.duolingo.com/" target="_blank" rel="noopener noreferrer">الموقع الرسمي</a> قبل موعدك، وجرّب <a href="https://englishtest.duolingo.com/practice" target="_blank" rel="noopener noreferrer">الاختبار التدريبي الرسمي المجاني</a>، واطلب شروط القبول من جامعتك مباشرة.</p>')
  for(const t of coach.ready)$('ready').append(node('li','',t))
  action('🚦 اختبر معرفتك بالقوانين',()=>go(link('rules')),'primary');action('رجوع إلى القسم',()=>up(home0),'muted')
 }
 function kit(){
  page('بنك العبارات','<p>عبارات قصيرة تصلح لمواضيع كثيرة. اضغط العبارة لتسمعها، وكرّرها بصوتك، ثم غيّر نهايتها حتى تناسب موضوعك.</p><div id="kit"></div><p class="note">العبارات القصيرة مقبولة. أما حفظ موضوع كامل فيخالف قوانين الاختبار.</p>')
  coach.kit.forEach(([name,list],i)=>{const d=node('details','hint');d.open=!i;d.append(node('summary','',name));for(const [en,arabic] of list){const b=node('button','phrase');b.type='button';b.append(mark(node('b','',en),en),node('span','',arabic));b.onclick=()=>narrator.speak(en,()=>plus.toast('الصوت غير متاح على هذا الجهاز'));d.append(b)}$('kit').append(d)})
  action('طبّقها في كلام تفاعلي',()=>go(link('talk')),'primary');action('رجوع إلى القسم',()=>up(home0),'muted')
 }
 function rules(){
  drill.run({title:coach.rules.name,items:shuffle(coach.rules.items).slice(0,10),exit:stepper.back,done:(marks,items)=>{const n=drill.result(coach.rules.name,marks,items);$('lead').textContent=n===items.length?'ممتاز. لن تخسر اختبارك بسبب قانون.':'راجع القوانين، فمخالفة واحدة قد تلغي النتيجة.';action('إعادة',rules,'primary',$('acts'));action('رجوع إلى القسم',()=>go(home0),'muted',$('acts'))}})
 }
 function calc(){
  page('حاسبة الدرجة','<p>حرّك الدرجات الفرعية لترى الدرجة الكلية وما تحتاجه للوصول إلى هدفك.</p><div class="calc"></div><div class="grade big" id="sum" dir="ltr"></div><p id="need"></p><div class="grid four derived" id="derived"></div><p class="note">الدرجة الكلية متوسط الدرجات الأربع مقرّباً إلى أعلى خمسة. وتُحسب الدرجات المركّبة من كل مهارتين بالطريقة نفسها.</p>')
  const v={};for(const k in skillNames)v[k]=skillScore(k)||110
  const draw=()=>{
   const t=overall(v),low=Object.entries(v).sort((a,b)=>a[1]-b[1])[0];$('sum').textContent=t
   // The average only has to pass 125 to be rounded up to 130, so the four scores must add up to 505.
   const gap=505-Object.values(v).reduce((a,b)=>a+b,0)
   $('need').textContent=t>=130?'هذه الدرجات تكفي لهدف ١٣٠.':'ينقصك '+ar(gap)+' نقطة موزّعة على المهارات الأربع. أسرع مكان للزيادة غالباً هو '+skillNames[low[0]]+'.'
   $('derived').replaceChildren(...[['القراءة والكتابة','reading','writing'],['المحادثة والاستماع','speaking','listening'],['الفهم','reading','listening'],['الإنتاج','speaking','writing']].map(([n,a,b])=>{const x=node('div','metric');x.append(node('b','',round5((v[a]+v[b])/2)),n);return x}))
  }
  for(const k in skillNames){const l=node('label'),r=node('input'),o=node('output','',v[k]);Object.assign(r,{type:'range',min:10,max:160,step:5,value:v[k],dir:'ltr'});r.oninput=()=>{v[k]=+r.value;o.textContent=r.value;draw()};l.append(node('span','',skillNames[k]),r,o);lab.querySelector('.calc').append(l)}
  draw();action('رجوع إلى القسم',()=>up(home0),'muted')
 }
 function check(){
  page('فحص الصوت والمايك','<h3>١ • الصوت</h3><p id="soundNote">اضغط الزر. هل تسمع الجملة بوضوح؟</p><div class="pair" id="sound"></div><h3>٢ • المايك</h3><p id="micNote">اضغط الزر وقل: <bdi lang="en">My name is … and I am ready for the test.</bdi></p><div class="heard" id="heard" dir="ltr" lang="en"></div><div id="playback"></div><div id="mic"></div><h3>٣ • قائمة يوم الاختبار</h3><div class="self" id="list"></div>')
  action('🔊 شغّل الجملة',()=>tasks.say('Can you hear me clearly? Good luck with your test today.',{exam:true,fail:()=>{$('soundNote').textContent='النطق غير متاح في هذا المتصفح. جرّب Chrome أو Edge على الحاسوب.'}}),'',$('sound'))
  let rec,id;leave(()=>clearTimeout(id))
  const stop=()=>{clearTimeout(id);if(!rec?.live)return;rec.stop();mic.textContent='جرّب مرة ثانية';$('micNote').textContent=rec.manual?'التعرّف على الكلام غير متاح هنا، لذلك ستقيّم كلامك بنفسك. اسمع تسجيلك إن ظهر.':rec.text?'المايك يعمل، وهذا ما التقطناه منك.':'لم نلتقط كلاماً. تأكد من إذن المايك وقرّبه منك.'}
  const mic=action('🎤 ابدأ التسجيل',()=>{
   if(rec?.live)return stop()
   $('heard').textContent='';$('playback').replaceChildren();rec=tasks.recorder(t=>{if($('heard'))$('heard').textContent=t})
   rec.ready=url=>{const a=node('audio');a.controls=true;a.src=url;$('playback')?.replaceChildren(a)}
   rec.start();mic.textContent='أنهيت الكلام';id=setTimeout(stop,8000)
  },'',$('mic'))
  for(const t of coach.ready){const l=node('label'),c=node('input');c.type='checkbox';l.append(c,' '+t);$('list').append(l)}
  action('ابدأ الاختبار الكامل',()=>go(link('mock')),'primary');action('رجوع إلى القسم',()=>up(home0),'muted')
 }
 function open(task){
  migrate()
  const id=new URLSearchParams(location.search).get('id')
  if(T[task])return shelf.need(()=>intro(task))
  if(task==='lab'&&T[id])return strategy(id)
  if(task==='all'&&numbered.includes(id))return shelf.need(()=>library(id))
  if(tabs.some(t=>t[0]===task))return home(task)
  if(task==='result'){page('تقرير آخر اختبار','<p role="status">جارٍ التحميل…</p>');shelf.load().then(result,result);return}
  const bank={mock:()=>test('exam',id?id-1:undefined),quick:()=>test('quick'),warm,review}[task]
  if(bank)return shelf.need(bank)
  ;({guide,kit,rules,calc,check}[task]||home)()
 }
 return {open,test,plans,practice,todayPlan}
})()
