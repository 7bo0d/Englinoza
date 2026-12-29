// Independent practice for the Duolingo English Test. Scores here are training estimates.
const det=(()=>{
 const T={
  select:['Read and Select','اقرأ واختر','reading','تظهر كلمة واحدة كل مرة. قرّر خلال ٥ ثوانٍ هل هي كلمة إنجليزية حقيقية.','١٥–١٨ كلمة • ٥ ثوانٍ',['إذا لم تعرف الكلمة وشكلها غريب فالأرجح أنها مزيّفة.','انتبه إلى حرف واحد زائد أو مبدّل في كلمة مألوفة.']],
  blanks:['Fill in the Blanks','أكمل الكلمة','reading','جملة فيها كلمة ناقصة الحروف. اكتب الكلمة كاملة أو الحروف الناقصة خلال ٢٠ ثانية.','٦–٩ جمل • ٢٠ ثانية',['اقرأ الجملة كلها قبل الكتابة، فآخرها يوضّح المعنى.','تأكد من الجمع وزمن الفعل.']],
  cloze:['Read and Complete','أكمل النص','reading','نص قصير حُذف النصف الثاني من بعض كلماته. أكملها كلها خلال ٣ دقائق.','٣–٦ نصوص • ٣ دقائق',['ابدأ بالكلمات القصيرة مثل the وand، ثم ارجع إلى الصعبة.','عدد الخانات يساوي عدد الحروف الناقصة.']],
  reading:['Interactive Reading','القراءة التفاعلية','reading','نص واحد وستّ مهمّات: كلمات ناقصة، وجملة ناقصة، وتحديد الجواب، والفكرة والعنوان.','نصّان • ٧–٨ دقائق',['لا تبحث عن الكلمة نفسها، فالسؤال يعيد صياغة المعنى.','العنوان الصحيح يغطّي النص كله وليس فقرة واحدة.']],
  dictation:['Listen and Type','اسمع واكتب','listening','اسمع الجملة واكتبها كما هي. لديك ٣ مرات استماع ودقيقة لكل جملة.','٦–٩ جمل • دقيقة',['اكتب ما تسمعه في المرة الأولى، ثم صحّح النهايات في الثانية.','راجع s وed وa/the فهي أكثر ما يُنسى.']],
  listening:['Interactive Listening','المحادثة التفاعلية','listening','محادثة من خمس جولات. اختر الرد الأنسب، ثم اكتب ملخصاً خلال ٧٥ ثانية.','محادثتان • ٦ دقائق تقريباً',['الرد الصحيح يجيب عن السؤال نفسه ولا يكرّر كلماته فقط.','دوّن أثناء الاستماع: من؟ ما المشكلة؟ ما الاتفاق؟']],
  photo:['Write About the Photo','اكتب عن الصورة','writing','صِف الصورة كتابةً خلال دقيقة.','٣ صور • دقيقة',['ابدأ بمن وأين وماذا يفعل، ثم أضف استنتاجاً بـ probably أو seems.','ثلاث جمل سليمة أفضل من ست جمل فيها أخطاء.']],
  writing:['Interactive Writing','الكتابة التفاعلية','writing','اكتب ٥ دقائق عن موضوع، ثم أجب عن سؤال متابعة في ٣ دقائق.','٥ + ٣ دقائق',['خصّص ٣٠ ثانية للتخطيط: رأي، سببان، مثال، خاتمة.','استهدف ١٢٠ كلمة أو أكثر في الجزء الأول.','اترك نصف دقيقة للمراجعة.']],
  talkphoto:['Speak About the Photo','تحدّث عن الصورة','speaking','لديك ٢٠ ثانية للتحضير ثم ٩٠ ثانية للكلام عن الصورة.','صورة واحدة • ٩٠ ثانية',['اتبع ترتيباً ثابتاً: المشهد، الأشخاص، التفاصيل، ثم رأيك.','استمر بالكلام حتى لو أخطأت، فالصمت الطويل يخفض الدرجة.']],
  speak:['Read, Then Speak','اقرأ ثم تحدّث','speaking','اقرأ السؤال وحضّر ٢٠ ثانية، ثم تكلّم حتى ٩٠ ثانية.','سؤال واحد • ٩٠ ثانية',['أجب عن كل أجزاء السؤال بالترتيب.','اربط أفكارك بـ first of all وfor example وas a result.']],
  talk:['Interactive Speaking','المحادثة الشفهية','speaking','ستة أسئلة مسموعة، ولديك ٣٥ ثانية للرد على كل سؤال دون تحضير.','٦–٨ أسئلة • ٣٥ ثانية',['ابدأ بجواب مباشر ثم سبب ثم مثال.','إذا احتجت وقتاً قل: That is an interesting question.']]
 }
 const ids=Object.keys(T),skillNames={reading:'القراءة',listening:'الاستماع',writing:'الكتابة',speaking:'المحادثة'}
 const {node,mark,countdown,clock}=drill
 const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0
 const scale=p=>Math.max(10,Math.min(160,Math.round((10+150*Math.pow(p,1.2))/5)*5))
 const recent=id=>mean(plus.read().skills[id]?.recent||[])
 const trained=n=>ids.filter(id=>(plus.read().skills[id]?.n||0)>=n).length
 const pick=a=>a[Math.floor(Math.random()*a.length)]
 // Choose material the learner has not just seen.
 function fresh(kind,count){
  const last=plus.read().me['last'+kind]??-1,i=(last+1+Math.floor(Math.random()*Math.max(1,count-1)))%count
  plus.edit(p=>{p.me['last'+kind]=i});return i
 }
 const tick=n=>{const c=$('drillClock');if(c){c.textContent=clock(n);c.classList.toggle('low',n<=10)}}
 const frame=(title,html)=>{drill.setKeys(null);page(title,'<div class="drill det"><div class="drillHead"><span id="step"></span><b id="drillClock" dir="ltr"></b></div>'+html+'<div id="drillMsg" role="status"></div></div>')}
 function area(host,limit=2500){
  const t=node('textarea');Object.assign(t,{rows:6,maxLength:limit,dir:'ltr',lang:'en',spellcheck:false,autocomplete:'off'})
  t.setAttribute('autocorrect','off');t.setAttribute('aria-label','اكتب بالإنجليزية')
  t.onpaste=t.ondrop=e=>e.preventDefault()
  const c=node('p','note','0 كلمة');t.addEventListener('input',()=>{c.textContent=(t.value.match(/[A-Za-z'’-]+/g)||[]).length+' كلمة'})
  host.append(t,c);return t
 }
 // ---- automatic feedback for free writing and speech ----
 const links=['however','moreover','therefore','although','because','for example','for instance','as a result','in addition','on the other hand','while','since','finally','first','despite','in my opinion','in conclusion','whereas','so that','such as','also','but','if']
 const slips=[[/\bi\b/,'اكتب الضمير I بحرف كبير دائماً.'],[/\b(he|she|it) (go|have|do|want|like|need|make|say|think)\b/i,'مع he وshe وit يحتاج الفعل s أو es في المضارع.'],[/\bi am agree\b/i,'قل I agree بدون am.'],[/\b(informations|advices|furnitures|homeworks|equipments)\b/i,'بعض الأسماء لا تُجمع مثل information وadvice.'],[/\bmore (better|easier|bigger|faster|cheaper)\b/i,'لا تجمع more مع صيغة er.'],[/\b(can|must|should|will|would) to\b/i,'لا تضع to بعد can أو must أو should.'],[/\bpeople is\b/i,'كلمة people جمع وتأخذ are.'],[/\b(didn't|did not) (went|saw|had|was|came|made|took)\b/i,'بعد did not يرجع الفعل إلى أصله.'],[/ ,|,[A-Za-z]/,'ضع المسافة بعد الفاصلة وليس قبلها.']]
 let hard
 function rate(text,{target=100,keys,speech=false}={}){
  const words=text.toLowerCase().match(/[a-z'’]+/g)||[],set=new Set(words),n=words.length
  if(n<5)return {pct:0,n,tips:['الجواب قصير جداً ولا يمكن تقييمه.'],facts:[]}
  hard??=new Set(bank.slice(3).flat().map(r=>r[0].toLowerCase()))
  const low=' '+words.join(' ')+' ',used=links.filter(l=>low.includes(' '+l+' ')),rich=[...set].filter(w=>[w,w.replace(/s$/,''),w.replace(/d$/,''),w.replace(/ed$/,''),w.replace(/ing$/,''),w.replace(/ing$/,'e'),w.replace(/ies$/,'y')].some(x=>hard.has(x)))
  const sentences=text.split(/[.!?]+/).filter(x=>x.trim()),size=Math.min(1,n/target)
  // Expected variety falls as a text grows, so compare with the square root of its length.
  const variety=Math.min(1,set.size/Math.sqrt(n)/Math.min(7.2,.8*Math.sqrt(n)))
  const joined=Math.min(1,used.length/(target>60?5:2)),level=Math.min(1,rich.length/Math.max(2,Math.min(n,target)/14))
  const errors=speech?[]:slips.filter(([r])=>r.test(text)).map(x=>x[1])
  if(!speech){
   if(sentences.some(x=>/^[a-z]/.test(x.trim())))errors.push('ابدأ كل جملة بحرف كبير.')
   if(!/[.!?]["']?\s*$/.test(text.trim()))errors.push('اختم الجملة الأخيرة بنقطة.')
  }
  const tidy=speech?1:Math.max(0,1-errors.length*.22)
  let pct=.34*size+.18*variety+.16*joined+.16*level+.16*tidy
  const tips=[]
  let hits
  if(keys){hits=keys.filter(k=>k.split('|').some(x=>low.includes(' '+x)));const cover=Math.min(1,hits.length/Math.min(4,keys.length));pct=.7*pct+.3*cover;if(cover<.75)tips.push('اذكر تفاصيل أكثر مرتبطة بالموضوع، مثل: '+keys.filter(k=>!hits.includes(k)).slice(0,3).map(k=>k.split('|')[0]).join(', ')+'.')}
  // Repeating a few words cannot earn a length score.
  if(set.size/n<.3)pct*=.5
  if(size<.8)tips.push('زد الطول: الهدف نحو '+target+' كلمة.')
  if(joined<.8)tips.push('استخدم روابط أكثر مثل however وas a result وfor example.')
  if(level<.6)tips.push('استبدل كلمات عامة بأدق منها من مستويي B2 وC1.')
  if(!speech&&sentences.length&&n/sentences.length<8&&n>25)tips.push('نوّع الجمل: ادمج جملتين قصيرتين بـ which أو although.')
  tips.push(...errors)
  // This cannot judge meaning or most grammar, so a full raw score stops at .87, an estimate of 135.
  pct=Math.min(1,pct);if(pct>.6)pct=.6+(pct-.6)*.675
  return {pct,n,tips:tips.slice(0,5),facts:[[n,'كلمة'],[set.size,'كلمة مختلفة'],[used.length,'روابط'],[rich.length,'كلمات متقدمة']]}
 }
 function feedback(host,r,model,label='جواب نموذجي'){
  const g=node('div','grid');for(const [v,k] of r.facts){const m=node('div','metric');m.append(node('b','',v),k);g.append(m)}host.append(g)
  if(r.tips.length){const ul=node('ul','rules');for(const t of r.tips)ul.append(node('li','',t));host.append(ul)}
  if(model){const d=node('details','translation');d.append(node('summary','',label),mark(node('p','',model),model));host.append(d)}
  host.append(node('p','note','التقييم آلي يقيس الطول والتنوّع والروابط وبعض الأخطاء الشائعة ولا يفهم المعنى، لذلك أعلى تقدير يعطيه ١٣٥. اطلب رأي معلّم في كتابتك وكلامك.'))
 }
 // ---- tasks: each calls done(pct) and shows its own feedback unless it runs inside the practice test ----
 function select({n=15,title=T.select[1],exit,done}){
  const pool=[];for(const l of [5,6,7,8])data[l].forEach((r,i)=>/^[a-z]+$/.test(r[0])&&pool.push([r[0],'w:'+l+':'+i,r[1]]))
  const count=Math.round(n*(.45+Math.random()*.2)),items=shuffle([...shuffle(pool).slice(0,count),...shuffle(detData.fake).slice(0,n-count).map(w=>[w])])
  let i=0,right=0,stop;const missed=[]
  frame(title,'<div class="drillQ big" id="gWord" dir="ltr" lang="en"></div><p class="ask">هل هذه كلمة إنجليزية حقيقية؟</p><div class="choices two" id="gBtns"></div>')
  const say=v=>{
   stop();const [w,key,ar]=items[i],ok=v===!!key
   logPlay(ok);if(ok)right++;else missed.push([w,ar||'كلمة مزيّفة'])
   if(key){if(ok)plus.hit(key);else plus.miss(key,'')}
   i++;next()
  }
  action('نعم، حقيقية',()=>say(true),'yesBtn',$('gBtns'));action('لا، مزيّفة',()=>say(false),'noBtn',$('gBtns'))
  if(exit)action('خروج',exit,'muted')
  function next(){
   if(i===items.length){drill.setKeys(null);return done(right,n,missed)}
   $('gWord').textContent=items[i][0];$('step').textContent=(i+1)+' / '+n
   stop=countdown(Date.now()+5000,tick,()=>say(null))
  }
  drill.setKeys(e=>{if(e.key==='ArrowRight')say(true);if(e.key==='ArrowLeft')say(false)})
  next()
 }
 function blank(i){
  const [text,,ar]=detData.blanks[i],a=text.match(/\{(\w+)\}/)[1],cut=Math.max(1,Math.floor(a.length/2))
  return {key:'f:'+i,kind:'type',ask:'أكمل الكلمة الناقصة',q:text.replace(/\{\w+\}/,a.slice(0,cut)+' '+'_ '.repeat(a.length-cut).trim()),a,alts:[a.slice(cut)],note:a+' = '+ar}
 }
 function damage(text){
  const parts=text.match(/[^.!?]+[.!?]+\s*/g)
  return parts.flatMap((p,k)=>{
   if(!k||k===parts.length-1)return [p]
   let turn=0
   return p.split(/(\s+)/).map(tok=>{
    const m=tok.match(/^([A-Za-z]{2,})([.,!?]*)$/)
    if(!m||turn++%2===0)return tok
    const keep=Math.max(1,Math.floor(m[1].length/2));return {pre:m[1].slice(0,keep),rest:m[1].slice(keep),end:m[2]}
   })
  })
 }
 function cloze({mock,index,done,exit}){
  const [title,text]=detData.cloze[index??fresh('cloze',detData.cloze.length)]
  frame(T.cloze[1],'<p class="ask">اكتب الحروف الناقصة في كل كلمة</p><h3 dir="ltr" lang="en"></h3><div class="passage" dir="ltr" lang="en"></div>')
  lab.querySelector('h3').textContent=title
  const host=lab.querySelector('.passage'),fields=[]
  for(const t of damage(text)){
   if(typeof t==='string'){host.append(t);continue}
   const w=node('span','cw',t.pre),f=node('input')
   Object.assign(f,{maxLength:t.rest.length,autocapitalize:'off',autocomplete:'off',spellcheck:false});f.style.width=(t.rest.length+.9)+'ch'
   f.setAttribute('aria-label','تبدأ بـ '+t.pre+' وتنقصها '+t.rest.length+' حروف');f.setAttribute('autocorrect','off')
   f.oninput=()=>{if(f.value.length===t.rest.length)fields[fields.findIndex(x=>x.f===f)+1]?.f.focus()}
   f.onkeydown=e=>{if(e.key==='Backspace'&&!f.value){e.preventDefault();fields[fields.findIndex(x=>x.f===f)-1]?.f.focus()}}
   w.append(f);host.append(w,t.end);fields.push({f,w,t})
  }
  let over=false
  const stop=countdown(Date.now()+180000,tick,()=>check()),btn=action('تحقّق',()=>check(),'primary')
  if(exit)action('خروج',exit,'muted')
  function check(){
   if(over)return;over=true;stop();btn.remove()
   let right=0
   for(const {f,w,t} of fields){const ok=f.value.trim().toLowerCase()===t.rest.toLowerCase();if(ok)right++;f.disabled=true;w.className='cw '+(ok?'good':'bad');if(!ok&&!mock)w.append(node('b','',t.pre+t.rest))}
   logPlay(right/fields.length>=.8)
   if(mock)return done(right/fields.length)
   $('drillMsg').textContent='أكملت '+right+' من '+fields.length+' كلمة'
   done(right/fields.length)
  }
  $('step').textContent=fields.length+' كلمة ناقصة'
 }
 function dictation({mock,n=5,done,exit}){
  const byLevel=k=>shuffle(detData.dictation.filter(r=>r[1]===String(k))),plan=[...byLevel(1).slice(0,Math.floor(n/3)),...byLevel(2).slice(0,Math.floor(n/3)),...byLevel(3).slice(0,n-2*Math.floor(n/3))]
  let i=0;const scores=[]
  const show=()=>{
   if(i===plan.length)return done(mean(scores))
   const text=plan[i][0]
   frame(T.dictation[1],'<p class="ask">اكتب الجملة التي تسمعها</p><div class="pair" id="gBtns"></div><div id="write"></div><div id="diff" dir="ltr"></div>')
   $('step').textContent=(i+1)+' / '+plan.length
   let left=3,over=false
   const fail=()=>{$('drillMsg')&&($('drillMsg').textContent='النطق غير متاح على هذا الجهاز. يمكنك تخطّي الجملة.')}
   const play=action('',()=>{if(!left)return;left--;label();narrator.speak(text,fail)},'hear',$('gBtns'))
   const label=()=>{play.textContent=left?'🔊 اسمع • بقي '+left:'انتهت مرات الاستماع';play.disabled=!left}
   const t=area($('write'),200);t.rows=3
   const send=action('تحقّق',()=>check(),'primary'),skip=action('تخطّي',()=>{if(over)return;over=true;stop();scores.push(0);i++;show()},'muted')
   if(exit)action('خروج',exit,'muted')
   const stop=countdown(Date.now()+60000,tick,()=>check())
   function check(){
    if(over)return;over=true;stop();narrator.stop()
    const r=compareWords(text,t.value);scores.push(r.pct/100);logPlay(r.pct>=90)
    if(mock){i++;return show()}
    t.disabled=true;send.remove();skip.remove()
    $('diff').className='prompt';$('diff').innerHTML=r.html;$('drillMsg').className=r.pct>=90?'good':'bad';$('drillMsg').textContent='التطابق '+r.pct+'%'+(r.pct<100?' • الكلمات المظلّلة تحتاج مراجعة':'')
    action(i+1===plan.length?'النتيجة':'التالي',()=>{i++;show()},'primary',$('drillMsg'))
   }
   left--;label();narrator.speak(text,fail);t.focus({preventScroll:true})
  }
  show()
 }
 function reading({mock,done,exit}){
  const p=detData.reading[fresh('reading',detData.reading.length)],until=Date.now()+480000
  let step=0,right=0,over=false
  const total=p.gaps.length+1+p.find.length+2
  const full=p.text.map(t=>t.replace(/\{(\d)\}/g,(_,k)=>p.gaps[k][0]).replace('{gap}',p.missing[0]))
  const steps=['gaps','missing',...p.find.map((_,k)=>'find'+k),'idea','title']
  const end=()=>{if(over)return;over=true;done(right/total)}
  const show=()=>{
   if(step===steps.length)return end()
   const kind=steps[step]
   frame(T.reading[1],'<div class="passage" dir="ltr" lang="en"></div><p class="ask"></p><div class="choices one" id="gBtns"></div>')
   $('step').textContent='المهمّة '+(step+1)+' من '+steps.length
   countdown(until,tick,end)
   const host=lab.querySelector('.passage'),ask=t=>{const a=lab.querySelector('.ask');mark(a,t).textContent=t},para=t=>{const el=node('p','',t);host.append(el);return el}
   const next=(n,of)=>{
    right+=n;logPlay(n===of)
    if(mock){step++;return show()}
    $('drillMsg').className=n===of?'good':'bad';$('drillMsg').textContent=n===of?'صحيح':of>1?'أصبت '+n+' من '+of:'الجواب الصحيح مظلّل بالأخضر'
    action('التالي',()=>{step++;show()},'primary',$('drillMsg')).focus({preventScroll:true})
   }
   const choose=opts=>{
    let used=false
    for(const o of shuffle(opts)){const b=action(o,()=>{if(used)return;used=true;for(const x of $('gBtns').children){x.disabled=true;if(x.textContent===opts[0])x.className='yes'}if(o!==opts[0])b.className='no';next(o===opts[0]?1:0,1)},'',$('gBtns'));b.dir='ltr';b.lang='en'}
   }
   if(kind==='gaps'){
    ask('اختر الكلمة الأنسب لكل فراغ');const el=para('');const picks=[]
    p.text[0].split(/(\{\d\})/).forEach(t=>{const m=t.match(/^\{(\d)\}$/);if(!m)return el.append(t);const sel=node('select');sel.setAttribute('aria-label','الفراغ '+(+m[1]+1));sel.append(new Option('—',''));shuffle(p.gaps[m[1]]).forEach(o=>sel.append(new Option(o,o)));picks.push([sel,p.gaps[m[1]][0]]);el.append(sel)})
    const b=action('تأكيد',()=>{b.remove();let n=0;for(const [sel,a] of picks){const ok=sel.value===a;if(ok)n++;sel.disabled=true;sel.className=ok?'yes':'no';if(!ok&&!mock)sel.after(node('b','fix',' '+a+' '))}next(n,picks.length)},'primary',$('gBtns'))
   }else if(kind==='missing'){
    para(full[0]);const [a,b]=p.text[1].split('{gap}');const el=para(a);el.append(node('mark','','  ?  '),b);ask('أي جملة تناسب الفراغ؟');choose(p.missing)
   }else if(kind.startsWith('find')){
    const [q,a]=p.find[kind.slice(4)];para(full[0]);ask(q);let used=false
    for(const t of full.slice(1)){const el=para('');for(const st of t.match(/[^.!?]+[.!?]+/g)){const b=node('button','sentence',st.trim());b.onclick=()=>{if(used)return;used=true;const ok=st.trim()===a;host.querySelectorAll('.sentence').forEach(x=>{x.disabled=true;if(x.textContent===a)x.classList.add('yes')});if(!ok)b.classList.add('no');next(ok?1:0,1)};el.append(b,' ')}}
    $('gBtns').append(node('p','note','اضغط على الجملة التي تحتوي على الجواب.'))
   }else{full.forEach(para);ask(kind==='idea'?'ما الفكرة الرئيسية في النص؟':'ما العنوان الأنسب؟');choose(kind==='idea'?p.idea:p.titles)}
   if(exit)action('خروج',exit,'muted')
  }
  show()
 }
 function listening({mock,done,exit}){
  const c=detData.listening[fresh('listening',detData.listening.length)]
  let i=0,right=0
  const turn=()=>{
   if(i===c.turns.length)return recap()
   const [line,...opts]=c.turns[i]
   frame(T.listening[1],'<p class="ask"></p><div class="prompt" id="said" dir="ltr" lang="en">🔊 …</div><div class="choices one" id="gBtns"></div>')
   $('step').textContent='الجولة '+(i+1)+' من '+c.turns.length;lab.querySelector('.ask').textContent=i?'اختر أفضل رد':c.scene
   const fail=()=>{if($('said'))$('said').textContent=line+' (الصوت غير متاح)'}
   narrator.speak(line,fail)
   let used=false
   const stop=countdown(Date.now()+45000,tick,()=>choose(null))
   const choose=(o,b)=>{
    if(used)return;used=true;stop();narrator.stop()
    const ok=o===opts[0];if(ok)right++;logPlay(ok);i++
    if(mock)return turn()
    $('said').textContent=line
    for(const x of $('gBtns').children){x.disabled=true;if(x.textContent===opts[0])x.className='yes'}
    if(!ok&&b)b.className='no'
    $('drillMsg').className=ok?'good':'bad';$('drillMsg').textContent=ok?'رد مناسب':'الرد الأنسب مظلّل بالأخضر'
    action('التالي',turn,'primary',$('drillMsg')).focus({preventScroll:true})
   }
   for(const o of shuffle(opts)){const b=action(o,()=>choose(o,b),'',$('gBtns'));b.dir='ltr';b.lang='en'}
   if(!mock)action('اسمع مرّة ثانية',()=>narrator.speak(line,fail),'muted')
   if(exit)action('خروج',exit,'muted')
  }
  const recap=()=>{
   frame(T.listening[1],'<p class="ask">لخّص المحادثة بالإنجليزية: من تحدّث؟ ما الموضوع؟ وما الاتفاق؟</p><div id="write"></div>')
   $('step').textContent='الملخص';let over=false
   const t=area($('write'),900),stop=countdown(Date.now()+75000,tick,()=>send()),btn=action('إرسال',()=>send(),'primary')
   t.focus({preventScroll:true})
   function send(){
    if(over)return;over=true;stop();btn.remove();t.disabled=true
    const r=rate(t.value,{target:45,keys:c.keys}),pct=.7*right/c.turns.length+.3*r.pct
    if(!mock){$('drillMsg').textContent='ردود صحيحة '+right+' من '+c.turns.length;feedback(lab,r,c.summary,'ملخص نموذجي')}
    done(pct)
   }
  }
  turn()
 }
 function photo({mock,done,exit}){
  const p=detData.photos[fresh('photo',detData.photos.length)]
  frame(T.photo[1],scenes(p.scene)+'<p class="ask">صِف ما تراه في جملة أو أكثر</p><div id="write"></div>')
  let over=false
  const t=area($('write'),900),stop=countdown(Date.now()+60000,tick,()=>send()),btn=action('إرسال',()=>send(),'primary')
  if(exit)action('خروج',exit,'muted')
  t.focus({preventScroll:true})
  function send(){
   if(over)return;over=true;stop();btn.remove();t.disabled=true
   const r=rate(t.value,{target:40,keys:p.keys});logPlay(r.pct>=.6)
   if(!mock)feedback(lab,r,p.model)
   done(r.pct)
  }
 }
 function writing({mock,done,exit}){
  const key=mock?'draftMock':'draftFree',saved=plus.read().runs[key]
  const resume=saved&&saved.draft&&detData.writing[saved.i],i=resume?saved.i:fresh('writing',detData.writing.length),scores=[]
  const part=k=>{
   const q=detData.writing[i][k],target=k?70:120
   frame(T.writing[1],'<div class="prompt" dir="ltr" lang="en"></div><div id="write"></div>')
   lab.querySelector('.prompt').textContent=q;$('step').textContent='الجزء '+(k+1)+' من 2'
   let over=false
   const t=area($('write'),4000)
   if(!k&&resume){t.value=saved.draft;t.dispatchEvent(new Event('input'));$('drillMsg').textContent='استرجعنا مسودتك المحفوظة.'}
   if(!k)t.addEventListener('input',()=>plus.edit(p=>{p.runs[key]={i,draft:t.value}}))
   const stop=countdown(Date.now()+(k?180000:300000),tick,()=>send()),btn=action('إرسال',()=>send(),'primary')
   const out=exit&&action(k?'خروج':'خروج • المسودّة محفوظة',exit,'muted')
   t.focus({preventScroll:true})
   function send(){
    if(over)return
    over=true;stop();btn.remove();out?.remove();t.disabled=true
    if(!k)plus.edit(p=>{delete p.runs[key]})
    const r=rate(t.value,{target});scores.push(r.pct);logPlay(r.pct>=.6)
    if(mock)return k?done(scores[0]*.65+scores[1]*.35):part(1)
    $('drillMsg').textContent=''
    feedback(lab,r,i===4&&!k?detData.essay:'')
    if(k)done(scores[0]*.65+scores[1]*.35);else action('سؤال المتابعة',()=>part(1),'primary')
   }
  }
  part(0)
 }
 // Speech uses the browser's recogniser when it exists. Otherwise the learner speaks and scores themselves.
 function speech({title,prompt,voice,image,prep=20,secs=90,target=110,keys,step='',mock,done,exit,last=true}){
  frame(title,(image||'')+'<div class="prompt" id="said" dir="ltr" lang="en"></div><p class="ask"></p><div id="heard" class="heard" dir="ltr" lang="en"></div><div id="playback"></div>')
  $('step').textContent=step;$('said').textContent=prompt||'Describe the photo.'
  const Rec=window.SpeechRecognition||window.webkitSpeechRecognition,ask=lab.querySelector('.ask')
  let rec,text='',began,over=false,live=true,manual=!Rec,stream,taper
  const release=()=>{stream?.getTracks().forEach(t=>t.stop());stream=null}
  const quit=()=>{live=false;try{rec?.abort()}catch{}if(taper?.state==='recording')taper.stop();release()}
  const btn=action('ابدأ الكلام الآن',()=>begin(),'primary')
  if(exit)action('خروج',exit,'muted')
  const skip=action('تخطّي • لا أستطيع الكلام الآن',()=>{if(over)return;over=true;quit();halt();done(null)},'muted')
  let halt=()=>{}
  if(voice)narrator.speak(prompt,()=>{})
  if(prep){ask.textContent='وقت التحضير';halt=countdown(Date.now()+prep*1000,tick,()=>begin())}else ask.textContent='اسمع السؤال ثم ابدأ الرد'
  function begin(){
   if(began||over)return
   halt();narrator.stop();began=Date.now();ask.textContent='تكلّم الآن…';btn.textContent='أنهيت الكلام';btn.className='record';btn.onclick=()=>stop()
   const release0=stopMedia;stopMedia=()=>{quit();release0()}
   if(manual)tape();else listen()
   halt=countdown(began+secs*1000,tick,()=>stop())
  }
  function listen(){
   try{
    rec=new Rec();rec.lang=narrator.lang();rec.continuous=true;rec.interimResults=true
    let fixed=text
    rec.onresult=e=>{if(!live)return;let now='';fixed=text;for(const r of e.results){if(r.isFinal)fixed+=' '+r[0].transcript;else now+=' '+r[0].transcript}if($('heard'))$('heard').textContent=(fixed+now).trim()}
    rec.onerror=e=>{if(!['no-speech','aborted'].includes(e.error)&&live&&!over){manual=true;ask.textContent='التعرّف على الكلام غير متاح. أكمل الكلام وقيّم نفسك بعدها.'}}
    rec.onend=()=>{text=$('heard')?.textContent||fixed;if(live&&!over&&!manual)try{listen()}catch{manual=true}}
    rec.start()
   }catch{manual=true}
  }
  async function tape(){
   try{
    stream=await navigator.mediaDevices.getUserMedia({audio:true});if(!live||over)return release()
    taper=new MediaRecorder(stream);const bits=[]
    taper.ondataavailable=e=>e.data.size&&bits.push(e.data)
    taper.onstop=()=>{release();if(!live||!bits.length||!$('playback'))return;const a=document.createElement('audio');a.controls=true;a.src=URL.createObjectURL(new Blob(bits,{type:taper.mimeType}));$('playback').append(a)}
    taper.start()
   }catch{}
  }
  function stop(){
   if(over)return;over=true;halt();btn.remove();skip.remove()
   text=$('heard')?.textContent||text
   try{rec?.stop()}catch{}
   if(taper?.state==='recording')taper.stop()
   if(manual||!text.trim())return self()
   const r=rate(text,{target,keys,speech:true});logPlay(r.pct>=.6)
   if(!mock){ask.textContent='هذا ما التقطه المتصفح من كلامك';feedback(lab,r)}
   done(r.pct)
  }
  function self(){
   ask.textContent='قيّم أداءك بصدق: هل تكلّمت معظم الوقت بجمل مترابطة؟'
   const box=node('div','choices one');lab.append(box)
   for(const [t,v] of [['تكلّمت بطلاقة ومعظم الوقت مع أمثلة',.8],['تكلّمت مع توقّفات وأخطاء قليلة',.62],['جمل قصيرة وصمت طويل',.35]])action(t,()=>{if(box.dataset.done)return;box.dataset.done=1;box.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.textContent===t)b.className='yes'});logPlay(v>.6);done(v)},'',box)
  }
 }
 function talkphoto(o){const p=detData.photos[fresh('photo',detData.photos.length)];speech({...o,title:T.talkphoto[1],image:scenes(p.scene),keys:p.keys,done:pct=>{if(!o.mock)model(p.model);o.done(pct)}})}
 function model(text){const d=node('details','translation');d.append(node('summary','','جواب نموذجي'),mark(node('p','',text),text));lab.append(d)}
 function speak(o){speech({...o,title:T.speak[1],prompt:detData.speaking[fresh('speak',detData.speaking.length)]})}
 function talk(o){
  const qs=detData.talk[fresh('talk',detData.talk.length)],scores=[]
  const next=i=>{
   if(i===qs.length){const ok=scores.filter(x=>x!==null);return o.done(ok.length?mean(ok):null)}
   speech({...o,title:T.talk[1],prompt:qs[i],voice:true,prep:0,secs:35,target:45,step:'السؤال '+(i+1)+' من '+qs.length,mock:true,done:pct=>{scores.push(pct);if(pct===null&&i===0&&o.mock)return o.done(null);next(i+1)}})
  }
  next(0)
 }
 const run={
  select:o=>select({n:o.mock?18:15,exit:o.exit,done:(r,n,missed)=>{if(!o.mock){page(T.select[1],'<div class="grade" dir="ltr">'+r+' / '+n+'</div><div id="missed"></div>');if(missed.length){const box=$('missed');box.className='penList';for(const [w,m] of missed){const row=node('p');row.append(mark(node('bdi','',w),w),' — ',node('b','',m));box.append(row)}}}o.done(r/n)}}),
  blanks:o=>drill.run({title:T.blanks[1],items:shuffle(detData.blanks.map((_,i)=>i)).slice(0,8).sort((a,b)=>detData.blanks[a][1]-detData.blanks[b][1]).map(blank),each:20,exam:!!o.mock,exit:o.exit,done:(marks,items)=>{if(!o.mock)drill.result(T.blanks[1],marks,items);o.done(marks.filter(Boolean).length/items.length)}}),
  cloze,reading,dictation,listening,photo,writing,talkphoto,speak,talk
 }
 // ---- pages ----
 function skillScore(name){
  const list=ids.filter(id=>T[id][2]===name&&plus.read().skills[id]?.n)
  return list.length?scale(mean(list.map(recent))):null
 }
 function roadmap(){
  const p=plus.read(),good=ids.filter(id=>(p.skills[id]?.n||0)>=3&&recent(id)>=.8).length
  const vocab=[3,4,5,6,7].reduce((n,l)=>n+plus.passed(l),0),all=[3,4,5,6,7].reduce((n,l)=>n+data[l].length/10,0)
  return [
   ['المفردات من A1 إلى C1 • جولات بنتيجة ٨ فأكثر',vocab,all,'/levels/'],
   ['القواعد حتى C1 • قواعد أتقنتها',grammar.topics.filter(t=>t.level!=='C2'&&grammar.best(t.id)>=8).length,20,'/grammar/'],
   ['الألعاب • ميدالية فضّية فأعلى في كل لعبة',games.strong(),games.total,'/games/'],
   ['أنواع أسئلة الاختبار • ٣ تدريبات بمعدّل ٨٠٪',good,ids.length,'#types'],
   ['اختباران تجريبيان كاملان بتقدير ١٣٠ فأكثر',Math.min(2,p.mocks.filter(m=>m.full&&m.score>=130).length),2,'/det/?task=mock']
  ]
 }
 const ready=()=>{const r=roadmap();return Math.floor(100*mean(r.map(([,n,g])=>n/g)))}
 function home(){
  const p=plus.read(),last=p.mocks.at(-1)
  page('الاستعداد لاختبار Duolingo','<p>برنامج يغطّي أنواع الأسئلة المحتسبة في الاختبار بصيغته الحالية، مع خطة واضحة نحو درجة ١٣٠ (بداية C1).</p><div class="ready"><div class="grade" dir="ltr">'+ready()+'%</div><b>جاهزيتك وفق خطة ١٣٠</b><progress max="100" value="'+ready()+'"></progress><div id="road"></div></div><div class="grid four" id="subs"></div><div id="acts"></div><h3 class="levelHead" id="types">تدرّب على كل نوع</h3><div id="tasks"></div><p class="note">الدرجات هنا تقدير تدريبي ولا تضمن نتيجة رسمية. WordHop موقع مستقل غير تابع لـ Duolingo، والاسم علامة تجارية لصاحبها.</p>')
  for(const [t,n,g,link] of roadmap()){const a=node('a',n>=g?'step done':'step');a.href=link;const bar=node('progress');bar.max=g;bar.value=n;a.append(node('span','',(n>=g?'✓ ':'')+t),node('bdi','',n+' / '+g),bar);$('road').append(a)}
  for(const k in skillNames){const v=skillScore(k),m=node('div','metric');m.append(node('b','',v??'—'),skillNames[k]);$('subs').append(m)}
  action(p.runs.mock?'تابع الاختبار التجريبي • الجزء '+(p.runs.mock.parts.length+1):'اختبار تجريبي كامل • ٤٥ دقيقة تقريباً',mock,'primary',$('acts'))
  if(last)$('acts').append(node('p','','آخر تقدير '+last.score+(last.full?'':' (بدون المحادثة)')+' • أفضل تقدير '+Math.max(...p.mocks.map(m=>m.score))))
  action('دليل الاختبار والدرجات',guide,'',$('acts'))
  for(const k in skillNames){
   const box=node('div','grid');$('tasks').append(node('h3','',skillNames[k]),box)
   for(const id of ids.filter(id=>T[id][2]===k)){const r=p.skills[id],b=action('',()=>go('/det/?task='+id),r?.n>=3&&recent(id)>=.8?'passed':'',box);const en=node('b','',T[id][0]);en.dir='ltr';b.append(en,T[id][1],node('span','',r?.n?'معدّلك '+Math.round(recent(id)*100)+'% • '+r.n+' تدريب':T[id][4]))}
  }
 }
 function intro(id){
  if(id==='mock')return mock()
  const t=T[id];if(!t)return home()
  page(t[1],'<div class="tag" dir="ltr">'+t[0]+'</div><p>'+t[3]+'</p><p class="note">في الاختبار الحقيقي تقريباً: '+t[4]+'</p><ul class="rules">'+t[5].map(x=>'<li>'+x+'</li>').join('')+'</ul>')
  action('ابدأ التدريب',()=>practice(id),'primary');action('كل الأنواع',()=>go('/det/'),'muted')
 }
 function practice(id){
  run[id]({exit:()=>intro(id),done:pct=>{
   if(pct===null){intro(id);return}
   plus.edit(p=>{const r=p.skills[id]??={n:0,best:0,recent:[]};r.n++;r.best=Math.max(r.best,Math.round(pct*100));r.recent=[...(r.recent||[]),Math.round(pct*100)/100].slice(-5)})
   const box=node('div','verdict');box.append(node('b','','النتيجة '+Math.round(pct*100)+'%'),node('span','','تقدير هذا التدريب '+scale(pct)+' من 160'));lab.append(box)
   action('تدريب آخر',()=>practice(id),'primary');action('كل الأنواع',()=>go('/det/'),'muted')
   plus.gain(pct>=.8?15:pct>=.5?10:0,'تدريب مكتمل');plus.event('det')
   box.scrollIntoView({block:'nearest'})
  }})
 }
 const plan=['select','blanks','cloze','dictation','reading','cloze','listening','photo','writing','speak','talkphoto','talk']
 function mock(){
  const st=plus.read().runs.mock||{at:Date.now(),parts:[]},i=st.parts.length
  if(i>=plan.length)return score(st)
  const id=plan[i],t=T[id]
  page('الاختبار التجريبي','<progress max="'+plan.length+'" value="'+i+'"></progress><p>الجزء '+(i+1)+' من '+plan.length+'</p><div class="tag" dir="ltr">'+t[0]+'</div><h3>'+t[1]+'</h3><p>'+t[3]+'</p><p class="note">لا يظهر التصحيح أثناء الاختبار. تُحفظ نتيجة كل جزء عند إكماله، ويمكنك المتابعة لاحقاً من هذا الجزء.</p>')
  const store=pct=>{plus.edit(p=>{p.runs.mock={at:st.at,parts:[...st.parts,pct===null?null:Math.round(pct*1000)/1000]}});mock()}
  action('ابدأ الجزء',()=>run[id]({mock:true,done:store}),'primary')
  if(t[2]==='speaking')action('تخطّي هذا الجزء',()=>store(null))
  action('أكمل لاحقاً',()=>go('/det/'),'muted')
  if(i)action('إلغاء هذا الاختبار',()=>{if(confirm('ستُحذف أجزاء هذا الاختبار غير المكتمل. متأكد؟')){plus.edit(p=>{delete p.runs.mock});home()}},'muted')
 }
 function score(st){
  const sub={}
  for(const k in skillNames){const list=st.parts.filter((v,i)=>T[plan[i]][2]===k&&v!==null);if(list.length)sub[k]=scale(mean(list))}
  const full=st.parts.every(v=>v!==null),total=Math.round(mean(Object.values(sub))/5)*5,m={at:st.at,score:total,sub,full}
  plus.edit(p=>{delete p.runs.mock;p.mocks=[...p.mocks.filter(x=>x.at!==m.at),m].slice(-20)})
  plus.gain(50,'اختبار تجريبي مكتمل');plus.event('det');awards.settle()
  const low=Object.entries(sub).sort((a,b)=>a[1]-b[1])[0][0]
  page('نتيجة الاختبار التجريبي','<div class="grade" dir="ltr">'+Math.max(10,total-5)+' – '+Math.min(160,total+5)+'</div><p>تقدير تدريبي من ١٦٠'+(full?'':' بدون احتساب المحادثة كاملة')+'</p><div class="grid four">'+Object.entries(sub).map(([k,v])=>'<div class="metric"><b>'+v+'</b>'+skillNames[k]+'</div>').join('')+'</div><p>'+(total>=130?'وصلت إلى نطاق هدفك. ثبّته باختبار ثانٍ في يوم آخر.':'أضعف مهارة لديك الآن هي '+skillNames[low]+'. ابدأ بها هذا الأسبوع.')+'</p><p class="note">يعتمد التقدير على أسئلة محدودة وتصحيح آلي للكتابة والكلام، وقد يختلف عن النتيجة الرسمية بفارق ملحوظ. جرّب أيضاً الاختبار التدريبي الرسمي المجاني.</p>')
  action('تدرّب على '+skillNames[low],()=>go('/det/?task='+ids.find(id=>T[id][2]===low)),'primary');action('خطة ١٣٠',()=>go('/det/'));action('راجع أخطاءك',()=>go('/mistakes/'),'muted')
  players.sync()
 }
 function guide(){
  page('دليل الاختبار','<p>مدة الاختبار نحو ساعة: دقائق للإعداد، ثم نحو ٤٥ دقيقة من الأسئلة المتكيّفة مع مستواك، ثم عيّنة كتابة وعيّنة كلام.</p><div class="table"><table><tr><th>النوع</th><th>العدد والوقت التقريبي</th></tr>'+ids.map(id=>'<tr><td><bdi>'+T[id][0]+'</bdi><br>'+T[id][1]+'</td><td>'+T[id][4]+'</td></tr>').join('')+'</table></div><h3>الدرجات</h3><p>الدرجة من ١٠ إلى ١٦٠، وهي تجمع القراءة والاستماع والكتابة والمحادثة. وفق جداول المواءمة المنشورة: B1 من ٦٠، وB2 من ١٠٠، وC1 من ١٣٠، وC2 من ١٥٥.</p><h3>خطة أسبوعية مقترحة</h3><ul class="rules"><li>كل يوم: جولتا مفردات، وقاعدة واحدة، ومراجعة أخطاء اليوم.</li><li>ثلاثة أيام: نوعان من أسئلة القراءة أو الاستماع.</li><li>يومان: كتابة تفاعلية، ثم مقارنة نصك بالنموذج.</li><li>يومان: عشر دقائق كلام بصوت مسموع.</li><li>نهاية الأسبوع: لعبة تحدٍّ واختبار تجريبي كل أسبوعين.</li></ul><p class="note">قد يتغيّر عدد الأسئلة وأوقاتها. راجع <a href="https://englishtest.duolingo.com/" target="_blank" rel="noopener noreferrer">الموقع الرسمي</a> قبل موعدك، واطلب شروط القبول من جامعتك مباشرة.</p>')
  action('ابدأ التدريب',()=>go('/det/'),'primary')
 }
 return {home,intro,select,item:key=>detData.blanks[key.split(':')[1]]&&blank(+key.split(':')[1]),trained,total:ids.length,ready,rate,scale,best:()=>Math.max(0,...plus.read().mocks.map(m=>m.score))}
})()
