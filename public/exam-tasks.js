// The task types of the test. Each one calls done(p, info) once: p is 0–1, or null when it was skipped.
// With mock set, a task behaves as in the real test: no hints, no corrections and normal speaking speed.
const tasks=(()=>{
 const {node,mark,countdown,clock}=drill,{T,mean,estimate,tick}=det
 const {rate,dictate,showDiff,feedback,bars,model,has,same,wordsOf}=grader
 const hard=[.4,.4,.6,.8,.93],names=['A2','A2','B1','B2','C1']
 // Choose material close to the learner's level that was not seen lately. A number in id asks for one item.
 function fresh(kind,list,{at,level,ok,id}={}){
  const key='seen'+kind,seen=[plus.read().me[key]].flat().filter(Number.isInteger)
  let best=-1,low=Infinity
  if(list[id])best=id
  else list.forEach((x,i)=>{
   if(ok&&!ok(x,i))return
   const k=seen.indexOf(i),cost=(at==null?0:Math.abs(hard[level(x)]-at))+(k<0?0:.3+k/list.length)+(shelf.kept(kind,i)?.25:0)+Math.random()*(at==null?.2:.06)
   if(cost<low){low=cost;best=i}
  })
  if(best<0)return best
  plus.edit(p=>{p.me[key]=[...seen.filter(x=>x!==best),best].slice(-Math.ceil(list.length*.7))})
  return best
 }
 // lv: 0 follows the learner, 1 easy (up to B1), 2 medium (B2), 3 hard (C1).
 const within=(lv,l)=>!lv||(lv===1?l<=2:l===lv+1)
 const hush=()=>{tape.stop();narrator.stop()}
 function frame(title,html,{id,mock}={}){
  drill.setKeys(null)
  page(title,'<div class="drill det"><div class="drillHead"><span id="step"></span><b id="drillClock" dir="ltr"></b></div><progress id="left" max="1" value="1"></progress>'+html+'<div id="drillMsg" role="status"></div></div>')
  if(id&&!mock){
   const d=node('details','hint');d.append(node('summary','','خطة الحل'))
   for(const [when,what] of coach.types[id].steps){const p=node('p');p.append(node('b','',when),' '+what);d.append(p)}
   $('left').after(d)
  }
 }
 const timer=(until,secs,end)=>{const bar=$('left');return countdown(until,n=>{tick(n);if(bar)bar.value=Math.min(1,n/secs)},end)}
 const leaveButton=exit=>exit&&action('خروج',exit,'muted')
 const note=(ok,text)=>{const m=$('drillMsg');m.className=ok?'good':'bad';m.append(node('b','',text))}
 // Speak a line: the recording if there is one, otherwise the voice of the device. end runs when the audio
 // is over, and also when there is no audio at all.
 function say(text,{who='',exam,slow,end,fail,file}={}){
  const p={...narrator.prefs()},kind=who.at(-1),faces=lab.querySelectorAll('.portrait.on')
  if(exam)p.rate=1;if(slow)p.rate=.6
  if(kind&&p.kind!==kind){p.kind=kind;p.name=''}
  let over=false
  const close=()=>{over=true;clearTimeout(guard);faces.forEach(f=>f.classList.remove('talking'))}
  // Some devices never report the end of speech.
  const guard=setTimeout(()=>{if(!over){close();end?.()}},(text.split(' ').length*.7/p.rate+6)*1000)
  leave(()=>{close();tape.stop()});faces.forEach(f=>f.classList.add('talking'))
  const device=()=>{if(over)return;tape.stop();narrator.speak(text,()=>{if(over)return;close();fail?.();end?.()},p,cut=>{if(over)return;close();if(!cut)end?.()})}
  if(tape.has(file))tape.play(file,slow?.7:exam?1:Math.min(1.25,p.rate+.1),()=>{if(over)return;close();end?.()},device,()=>{if(!over)close()})
  else device()
 }
 function box(pre,len,label){
  const w=node('span','cw',pre),f=node('input')
  Object.assign(f,{maxLength:len,autocapitalize:'off',autocomplete:'off',spellcheck:false,enterKeyHint:'next'});f.style.setProperty('--n',len)
  f.setAttribute('aria-label',label||'تبدأ بـ '+pre+' وتنقصها '+len+' حروف');f.setAttribute('autocorrect','off')
  w.append(f);return {w,f}
 }
 // ---- Fill in the Blanks ----
 function blanks({mock,n=8,at=.5,lv,done,exit}){
  const pool=detData.blanks.map(([text,l,ar,flag],i)=>({i,text,l:+l,ar,flag,a:text.match(/\{(\w+)\}/)[1]})),used=new Set(),marks=[],trail=[]
  let i=0,right=0
  const show=()=>{
   if(i===n)return done(estimate(marks,at),{raw:right+' من '+n,trail,ids:[...used]})
   const now=marks.length?estimate(marks,at):at,want=i===Math.min(2,n-2)?'s':i===Math.min(4,n-1)?'c':''
   // Every set has at least one clue word item and one fixed word pair.
   const get=want=>fresh('blanks',pool,{at:now,level:q=>q.l,ok:q=>!used.has(q.i)&&within(lv,q.l)&&(!want||q.flag===want)}),first=get(want),x=pool[first<0?get(''):first]
   used.add(x.i)
   const cut=Math.max(1,Math.floor(x.a.length/2)),[before,after]=x.text.split(/\{\w+\}/),{w,f}=box(x.a.slice(0,cut),x.a.length-cut)
   frame(T.blanks[1],'<p class="ask">أكمل الكلمة الناقصة</p><div class="passage one" dir="ltr" lang="en"></div>',{id:'blanks',mock})
   $('step').textContent=(i+1)+' من '+n;lab.querySelector('.passage').append(before,w,after)
   let over=false
   const stop=timer(Date.now()+20000,20,()=>check()),send=action(mock?'التالي':'تحقّق',()=>check(),'primary');leaveButton(exit)
   f.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check()}};f.focus({preventScroll:true})
   function check(){
    if(over)return;over=true;stop()
    const given=f.value.trim().toLowerCase(),ok=!!given&&same(x.a,x.a.slice(0,cut)+given)
    marks.push([hard[x.l],ok?1:0,1.2,0]);trail.push([names[x.l],ok]);if(ok)right++
    logPlay(ok);if(ok)plus.hit('f:'+x.i);else plus.miss('f:'+x.i,x.a.slice(0,cut)+given)
    i++;if(mock)return show()
    send.remove();f.disabled=true;w.classList.add(ok?'good':'bad');if(!ok)w.append(node('b','',x.a))
    note(ok,ok?'إجابة صحيحة':'الجواب: '+x.a);$('drillMsg').append(node('p','',x.a+' = '+x.ar+({s:' • الدليل كلمة مرادفة أو معاكسة في الجملة',c:' • متلازمة ثابتة، احفظها كوحدة واحدة'}[x.flag]||'')))
    action(i===n?'النتيجة':'التالي',show,'primary',$('drillMsg')).focus({preventScroll:true})
   }
  }
  show()
 }
 // ---- Read and Complete ----
 // Every second word loses its second half, except in the first and last sentences. Names stay whole.
 function damage(text){
  const parts=text.match(/[^.!?]+[.!?]+\s*/g)
  return parts.flatMap((p,k)=>{
   if(!k||k===parts.length-1)return [p]
   let turn=0
   return p.split(/(\s+)/).map((tok,j)=>{
    const m=tok.match(/^([A-Za-z]{2,})([.,!?;:]*)$/)
    if(!m||j>0&&/^[A-Z]/.test(m[1])||/^[A-Z]{2,}$/.test(m[1])||turn++%2===0)return tok
    const keep=Math.max(1,Math.floor(m[1].length/2));return {pre:m[1].slice(0,keep),rest:m[1].slice(keep),end:m[2]}
   })
  })
 }
 function cloze({mock,at=.5,lv,id,among,done,exit}){
  const no=fresh('cloze',bankX.cloze,{at,id,level:x=>x[2],ok:(x,i)=>among?among.includes(i):within(lv,x[2])}),[title,text,level]=bankX.cloze[no]
  frame(T.cloze[1],'<p class="ask">اكتب الحروف الناقصة في كل كلمة</p><h3 dir="ltr" lang="en"></h3><div class="passage" dir="ltr" lang="en"></div>',{id:'cloze',mock})
  lab.querySelector('h3').textContent=title
  const host=lab.querySelector('.passage'),fields=[]
  const move=(f,k)=>fields[fields.findIndex(x=>x.f===f)+k]?.f.focus()
  const count=()=>{$('step').textContent=fields.filter(x=>x.f.value.length===x.t.rest.length).length+' من '+fields.length}
  for(const t of damage(text)){
   if(typeof t==='string'){host.append(t);continue}
   const {w,f}=box(t.pre,t.rest.length)
   f.oninput=()=>{count();if(f.value.length===t.rest.length)move(f,1)}
   f.onkeydown=e=>{if(e.key==='Backspace'&&!f.value){e.preventDefault();move(f,-1)}else if(e.key==='Enter'){e.preventDefault();move(f,1)}}
   host.append(w,t.end);fields.push({f,w,t})
  }
  count()
  let over=false
  const stop=timer(Date.now()+180000,180,()=>check()),btn=action(mock?'التالي':'تحقّق',()=>check(),'primary')
  leaveButton(exit);fields[0].f.focus({preventScroll:true})
  function check(){
   if(over)return;over=true;stop();btn.remove()
   let right=0
   for(const {f,w,t} of fields){const ok=same(t.pre+t.rest.toLowerCase(),t.pre+f.value.trim().toLowerCase());if(ok)right++;f.disabled=true;w.classList.add(ok?'good':'bad');if(!ok&&!mock)w.append(node('b','',t.pre+t.rest))}
   const share=right/fields.length;logPlay(share>=.8)
   // At the right level a learner completes about three words in four, so aim slightly below the text.
   done(estimate([[hard[level]-.1,share,6,0]],at),{raw:right+' من '+fields.length+' كلمة',trail:[[names[level],share>=.75]],ids:[no]})
  }
 }
 // ---- Listen and Type ----
 function dictation({mock,n=5,at=.5,lv,done,exit}){
  const marks=[],trail=[],scores=[],ids=[];let i=0
  const show=()=>{
   if(i===n)return done(estimate(marks,at),{raw:Math.round(mean(scores)*100)+'% تطابق',trail,ids})
   const no=fresh('dictation',bankX.dictation,{at:marks.length?estimate(marks,at):at,level:x=>+x[1],ok:(x,i)=>!ids.includes(i)&&within(lv,+x[1])}),[text,l]=bankX.dictation[no],file='d'+no
   ids.push(no)
   frame(T.dictation[1],'<p class="ask">اكتب الجملة التي تسمعها، مع علامات الترقيم</p><div class="pair" id="gBtns"></div><div id="write"></div><div id="diff"></div>',{id:'dictation',mock})
   $('step').textContent=(i+1)+' من '+n
   let left=3,over=false
   const fail=()=>{if($('drillMsg'))$('drillMsg').textContent='النطق غير متاح على هذا الجهاز. يمكنك تخطّي الجملة.'}
   const hear=slow=>{if(!left)return;left--;label();say(text,{exam:mock,slow,fail,file})}
   const play=action('',()=>hear(),'hear',$('gBtns')),calm=mock?null:action('🐢 أبطأ',()=>hear(true),'hear',$('gBtns'))
   const label=()=>{play.textContent=left?'🔊 اسمع • بقي '+left:'انتهت مرات الاستماع';play.disabled=!left;if(calm)calm.disabled=!left}
   const t=area($('write'),240);t.rows=3
   t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check()}}
   const send=action(mock?'التالي':'تحقّق',()=>check(),'primary'),skip=mock?null:action('تخطّي',()=>check(true),'muted')
   leaveButton(exit)
   const stop=timer(Date.now()+60000,60,()=>check())
   function check(skipped){
    if(over)return;over=true;stop();hush()
    const r=dictate(text,skipped?'':t.value)
    // Missing one word in ten still shows weak listening, so closeness is squared.
    marks.push([hard[l]-.05,r.p>=.97?1:r.p**2,1.6,0]);trail.push([names[l],r.p>=.85]);scores.push(r.p);logPlay(r.p>=.9)
    i++;if(mock)return show()
    t.disabled=true;send.remove();skip.remove()
    showDiff($('diff'),r.ops);note(r.p>=.9,'التطابق '+Math.round(r.p*100)+'%');for(const x of r.tips)$('drillMsg').append(node('p','',x))
    action('🔊 اسمعها وأنت تقرأ',()=>say(text,{file}),'hear',$('drillMsg'))
    action(i===n?'النتيجة':'التالي',show,'primary',$('drillMsg')).focus({preventScroll:true})
   }
   hear();t.focus({preventScroll:true})
  }
  show()
 }
 // ---- Interactive Reading ----
 // Mark words by dragging, by tapping the first and last word, or with the arrow keys and Shift.
 function marker(host,paragraphs,change){
  const spans=[];let from=-1,to=-1,anchor=-1,drag=false,open=false,cursor=0,touch=false
  for(const t of paragraphs){const p=node('p');for(const w of t.split(' ')){const s=node('span','w',w+' ');s.dataset.i=spans.length;spans.push(s);p.append(s)}host.append(p)}
  const at=el=>{const s=el?.closest?.('.w');return s&&host.contains(s)?+s.dataset.i:-1}
  const text=()=>from<0?'':spans.slice(from,to+1).map(s=>s.textContent).join('').trim()
  function set(a,b){from=Math.min(a,b);to=Math.max(a,b);cursor=b;spans.forEach((s,i)=>s.classList.toggle('on',i>=from&&i<=to));change(text())}
  host.classList.add('pick');host.tabIndex=0
  host.setAttribute('aria-label','النص. استخدم الأسهم للتنقّل بين الكلمات وShift مع الأسهم للتحديد')
  host.onpointerdown=e=>{
   touch=e.pointerType==='touch';const i=at(e.target);if(i<0||touch||e.button)return
   drag=true;if(e.shiftKey&&anchor>=0)set(anchor,i);else{anchor=i;set(i,i)}
   e.preventDefault();host.focus({preventScroll:true})
  }
  host.onpointermove=e=>{if(!drag)return;const i=at(document.elementFromPoint(e.clientX,e.clientY));if(i>=0)set(anchor,i)}
  const up=()=>{drag=false};window.addEventListener('pointerup',up);leave(()=>window.removeEventListener('pointerup',up))
  host.onclick=e=>{const i=at(e.target);if(!touch||i<0)return;if(open)set(anchor,i);else{anchor=i;set(i,i)}open=!open}
  host.onkeydown=e=>{
   const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:8,ArrowUp:-8}[e.key];if(!step)return
   e.preventDefault();const next=Math.max(0,Math.min(spans.length-1,from<0?0:cursor+step))
   if(e.shiftKey&&anchor>=0)set(anchor,next);else{anchor=next;set(next,next)}
   spans[next].scrollIntoView({block:'nearest'})
  }
  const find=phrase=>{const all=spans.map(s=>wordsOf(s.textContent).join('')),want=phrase.split(' ').map(w=>wordsOf(w).join(''));for(let i=0;i+want.length<=all.length;i++)if(want.every((w,k)=>all[i+k]===w))return [i,i+want.length-1];return [0,-1]}
  const overlap=([a,b])=>{const both=Math.max(0,Math.min(to,b)-Math.max(from,a)+1);return both?2*both/((to-from+1)+(b-a+1)):0}
  // Full marks for anything between the shortest complete answer and its sentence, partial marks by closeness.
  function grade(sentence,core){
   if(from<0)return 0
   const s=find(sentence),c=find(core)
   return from<=c[0]&&to>=c[1]&&from>=s[0]&&to<=s[1]?1:Math.max(overlap(c),overlap(s)*.9)
  }
  return {grade,lock(core){host.onpointerdown=host.onclick=host.onkeydown=null;const [a,b]=find(core);spans.forEach((s,i)=>{if(i>=a&&i<=b)s.classList.add('right')})}}
 }
 function reading({mock,at=.5,kind,secs,lv,id,done,exit}){
  const no=fresh('reading',bankX.reading,{at,id,level:x=>x.level,ok:x=>(!kind||x.kind===kind)&&within(lv,x.level)}),p=bankX.reading[no]
  secs||=p.kind==='n'?480:420
  const until=Date.now()+secs*1000,steps=['gaps','missing','find0','find1','idea','title'],marks=[],trail=[],b=hard[p.level]
  const asks={gaps:'أكمل الجمل: اختر الكلمة الأنسب لكل فراغ',missing:'أكمل النص: أي جملة تناسب الفراغ؟',idea:'ما الفكرة التي يعبّر عنها النص؟',title:'ما أفضل عنوان للنص؟'}
  const full=p.text.map(t=>t.replace(/\{(\d)\}/g,(_,k)=>p.gaps[k][0]).replace('{gap}',p.missing[0]))
  let step=0,over=false,points=0
  const end=()=>{
   if(over)return;over=true;hush()
   while(marks.length<6){const k=marks.length;marks.push([b,0,k?1.2:2.4,0])}
   done(estimate(marks,at),{raw:(Math.round(points*10)/10)+' من 6 مهمّات',trail,ids:[no]})
  }
  const show=()=>{
   if(step===6)return end()
   const now=steps[step]
   frame(T.reading[1],'<p class="ask"></p><div class="split"><div class="passage" dir="ltr" lang="en"></div><div class="choices one" id="gBtns"></div></div>',{id:'reading',mock})
   $('step').textContent='المهمّة '+(step+1)+' من 6';timer(until,secs,end)
   const host=lab.querySelector('.passage'),ask=t=>{mark(lab.querySelector('.ask'),t).textContent=t},para=t=>{const el=node('p','',t);host.append(el);return el}
   const ok=action('تأكيد',null,'primary');ok.disabled=true;leaveButton(exit)
   // Record the mark, then show the correction in practice.
   const settle=(score,weight,guess,say)=>{
    marks.push([b,score,weight,guess]);trail.push([['فراغات','جملة','تحديد','تحديد','فكرة','عنوان'][step],score>=.75]);points+=score;logPlay(score>=.75);step++
    if(mock)return show()
    ok.remove();note(score>=.75,say||(score===1?'إجابة صحيحة':'الجواب الصحيح مظلّل بالأخضر'))
    action(step===6?'النتيجة':'المهمّة التالية',show,'primary',$('drillMsg')).focus({preventScroll:true})
   }
   const choose=(opts,preview)=>{
    let got
    for(const o of shuffle(opts)){
     const x=action(o,()=>{got=o;ok.disabled=false;for(const y of $('gBtns').children){y.classList.toggle('picked',y===x);y.setAttribute('aria-pressed',String(y===x))}if(preview)preview.textContent=' '+o+' '},'',$('gBtns'))
     x.dir='ltr';x.lang='en';x.setAttribute('aria-pressed','false')
    }
    ok.onclick=()=>{for(const y of $('gBtns').children){y.disabled=true;if(y.textContent===opts[0])y.className='yes';else if(y.textContent===got)y.className='no'}settle(got===opts[0]?1:0,1.2,.22)}
   }
   if(now==='gaps'){
    ask(asks.gaps);const el=para(''),picks=[]
    p.text[0].split(/(\{\d\})/).forEach(t=>{const m=t.match(/^\{(\d)\}$/);if(!m)return el.append(t);const s=node('select');s.setAttribute('aria-label','الفراغ '+(+m[1]+1));s.append(new Option('…',''));shuffle(p.gaps[m[1]]).forEach(o=>s.append(new Option(o,o)));s.onchange=()=>{ok.disabled=picks.some(([x])=>!x.value)};picks.push([s,p.gaps[m[1]][0]]);el.append(s)})
    ok.onclick=()=>{let n=0;for(const [s,a] of picks){const good=s.value===a;if(good)n++;s.disabled=true;s.className=good?'yes':'no';if(!good&&!mock)s.after(node('b','fix',' '+a+' '))}settle(n/picks.length,2.4,.2,'أصبت '+n+' من '+picks.length)}
   }else if(now==='missing'){
    para(full[0]);const [x,y]=p.text[1].split('{gap}'),el=para(x),hole=node('mark','hole','  …  ');el.append(hole,y);ask(asks.missing);choose(p.missing,hole)
   }else if(now.startsWith('find')){
    const [q,sentence,core]=p.find[now.at(-1)];ask(q)
    const shown=node('div','picked','لم تحدّد شيئاً بعد')
    const m=marker(host,full,t=>{shown.textContent=t;shown.dir='ltr';shown.classList.add('full');ok.disabled=!t})
    $('gBtns').append(node('p','note',matchMedia('(pointer:coarse)').matches?'المس أول كلمة من الجواب ثم آخر كلمة.':'اسحب المؤشر على الجواب داخل النص.'),shown)
    ok.onclick=()=>{const s=Math.round(m.grade(sentence,core)*100)/100;if(!mock)m.lock(core);settle(s,1.2,0,s===1?'تحديد دقيق':s>=.5?'تحديد قريب: '+Math.round(s*100)+'% من الدرجة':'الجواب المطلوب مظلّل بالأخضر')}
   }else{full.forEach(para);ask(asks[now]);choose(now==='idea'?p.idea:p.titles)}
  }
  show()
 }
 // ---- Interactive Listening: complete the scenario, respond, then summarize ----
 const flaws={r:'هذا الرد لا يجيب عن الكلام.',s:'هذا الرد يخالف الموقف.',p:'الضمير هنا يعود لشخص آخر.',f:'الأسلوب لا يناسب هذا الشخص.',x:'هذا الرد يضيف معلومة غير صحيحة.'}
 function listening({mock,at=.5,who,id,done,exit}){
  const no=fresh('listening',bankX.listening,{id,ok:x=>!who||x.who===who}),c=bankX.listening[no]
  tape.warm(['l'+no,...c.turns.map((_,k)=>'l'+no+'-'+k)])
  const face=(c.who==='professor'?'p':'')+c.voice,secs=390,until=Date.now()+secs*1000,b={professor:.74,student:.64,staff:.58}[c.who]
  const marks=[],trail=[],log=[];let i=0,right=0,filled=0,late=false
  const scenario=()=>say(c.story,{who:'f',exam:mock,file:'l'+no,fail:()=>{const el=$('story');if(el){el.hidden=false;el.textContent=c.story}}})
  const head='<div class="caller">'+scenes.portrait(face)+'</div>'
  function complete(){
   frame(T.listening[1],head+'<p class="ask">اسمع الموقف ثم أكمل الجمل. تُقبل كلماتك الخاصة.</p><div id="gBtns"></div><p class="prompt" id="story" dir="ltr" lang="en" hidden></p><div class="fills" dir="ltr" lang="en"></div>',{id:'listening',mock})
   $('step').textContent='١ • أكمل الموقف'
   action('🔊 اسمع الموقف',scenario,'hear',$('gBtns'))
   const fields=c.fill.map(([start,answer,ideas])=>{const row=node('label'),f=node('input');Object.assign(f,{autocomplete:'off',spellcheck:false,maxLength:90,placeholder:'…'});f.setAttribute('autocorrect','off');row.append(node('span','',start),f);lab.querySelector('.fills').append(row);return {row,f,answer,ideas}})
   let over=false
   const stop=timer(until,secs,()=>{late=true;send()}),btn=action(mock?'التالي':'تحقّق',()=>send(),'primary');leaveButton(exit)
   scenario()
   function send(){
    if(over)return;over=true;stop();btn.remove();hush()
    for(const {row,f,answer,ideas} of fields){
     const words=wordsOf(f.value),s=words.length?ideas.filter(k=>has(k,words)).length/ideas.length:0
     filled+=s/fields.length;marks.push([b-.08,s,.8,0]);f.disabled=true
     if(!mock){row.className=s===1?'good':s?'':'bad';row.append(node('small','',(s===1?'✓ ':'')+answer))}
    }
    trail.push(['الموقف',filled>=.7])
    if(late)return recap()
    if(mock)return talk()
    note(filled>=.7,'فهمت '+Math.round(filled*100)+'% من الموقف');$('story').hidden=false;$('story').textContent=c.story
    action('ابدأ المحادثة',talk,'primary',$('drillMsg')).focus({preventScroll:true})
   }
  }
  function talk(){
   frame(T.listening[1],head+'<details class="hint" id="again"><summary>الموقف</summary><p class="note">'+c.scene+'</p></details><div class="chat" dir="ltr" lang="en"></div><p class="ask"></p><div class="choices one" id="gBtns"></div>',{id:'listening',mock})
   action('🔊 اسمع الموقف',()=>{if(!busy)scenario()},'hear',$('again'))
   const chat=lab.querySelector('.chat'),bubble=(cls,t)=>{const el=node('div','bubble '+cls,t);chat.append(el);el.scrollIntoView({block:'nearest'});return el}
   let busy=false,stop
   const next=()=>{
    if(i===c.turns.length){
     $('gBtns').replaceChildren();lab.querySelector('.ask').textContent='راجع المحادثة الآن، فهي تختفي عند كتابة الملخص.'
     action('اكتب الملخص',()=>{stop();recap()},'primary',$('gBtns')).focus({preventScroll:true});return
    }
    const [line,answer,...wrong]=c.turns[i];let used=false
    $('step').textContent='٢ • الرد '+(i+1)+' من '+c.turns.length;$('gBtns').replaceChildren()
    lab.querySelector('.ask').textContent=line?'اختر أفضل رد':'أنت تبدأ المحادثة. اختر الجملة الأنسب.'
    const said=line&&bubble('them','🔊 …')
    if(line){busy=true;lab.querySelector('.portrait').classList.add('on');say(line,{who:face,exam:mock,file:'l'+no+'-'+i,end:()=>{busy=false},fail:()=>{said.textContent=line}})}
    const options=shuffle([[answer,''],...wrong.map(w=>/^[rspfx]\|/.test(w)?[w.slice(2),w[0]]:[w,'r'])])
    for(const [o,code] of options){
     const x=action(o,()=>{
      if(used)return;used=true;hush();busy=false
      const ok=o===answer;if(ok)right++;logPlay(ok);marks.push([b,ok?1:0,1,1/options.length]);trail.push(['رد '+(i+1),ok])
      if(said)said.textContent=line
      const mine=bubble('me '+(ok?'ok':'fixed'),(ok?'✓ ':'')+answer)
      if(!ok){const del=node('del','','✕ '+o);mine.prepend(del);if(!mock){const why=node('small','',flaws[code]);why.dir='rtl';mine.append(why)}}
      i++;$('gBtns').replaceChildren();setTimeout(()=>{if(chat.isConnected&&!late)next()},ok?700:mock?1500:2600)
     },'',$('gBtns'));x.dir='ltr';x.lang='en'
    }
   }
   leaveButton(exit)
   stop=timer(until,secs,()=>{late=true;while(i<c.turns.length){marks.push([b,0,1,0]);trail.push(['رد '+(i+1),false]);i++}recap()})
   next()
  }
  function recap(){
   compose({id:'listening',title:T.listening[1],step:'٣ • الملخص',ask:'لخّص المحادثة بجمل كاملة: من؟ ولماذا؟ وماذا اتفقا؟',secs:75,target:50,keys:c.keys,mock,limit:900,answer:c.summary,label:'ملخص نموذجي',chips:[['من ولماذا','I spoke to '],['المشكلة','The main issue was that '],['الاقتراح','It was suggested that '],['الاتفاق','In the end, we agreed to ']],q:'Summarize the conversation.',
    done:(s,info)=>done(.85*estimate(marks,at)+.15*s,{...info,raw:'ردود صحيحة '+right+' من '+c.turns.length,trail,summary:s,ids:[no]})})
  }
  complete()
 }
 // ---- writing ----
 function area(host,limit=2500,meter){
  const t=node('textarea');Object.assign(t,{rows:meter?9:6,maxLength:limit,dir:'ltr',lang:'en',spellcheck:false,autocomplete:'off'})
  t.setAttribute('autocorrect','off');t.setAttribute('aria-label','اكتب بالإنجليزية')
  t.onpaste=t.ondrop=e=>e.preventDefault()
  const c=node('div','meter'),count=node('span','','0 كلمة');c.append(count)
  // In practice, small lights show which parts of a strong answer are already there.
  const lights=meter?[['رابط',/\b(however|moreover|therefore|as a result|in addition|although|whereas|while|on the other hand|in the background|next to|behind)\b/i],['سبب',/\b(because|since|reason|due to|so that|as they|as she|as he)\b/i],['مثال أو تخمين',/\b(for example|for instance|such as|when i|my (friend|brother|sister|family|teacher|cousin)|might|may|seems?|probably|appears?)\b/i],['جملة مركّبة',/\b(which|who|that|if|where)\b/i]].map(([n,r])=>{const el=node('i','',n);c.append(el);return [el,r]}):[]
  const update=()=>{const n=wordsOf(t.value).length;count.textContent=n+(meter?' / '+meter:'')+' كلمة';count.className=meter&&n>=meter?'on':'';for(const [el,r] of lights)el.className=r.test(t.value)?'on':''}
  t.addEventListener('input',update);host.append(t,c);return t
 }
 function insert(t,text){
  if(t.disabled)return
  const before=t.value.slice(0,t.selectionStart),gap=before&&!/\s$/.test(before)?' ':''
  t.setRangeText(gap+text,t.selectionStart,t.selectionEnd,'end');t.dispatchEvent(new Event('input'));t.focus()
 }
 const opinion=[['رأيك','In my view, '],['السبب','The main reason is that '],['مثال','For instance, '],['الرأي الآخر','Admittedly, '],['النتيجة','As a result, '],['الخاتمة','For these reasons, ']]
 function compose({id,title,step='',prompt,image='',ask,secs,prep=0,target,keys,topic,mock,draft,chips=opinion,answer,label,q=prompt,limit=4000,exit,done}){
  frame(title,image+(prompt?'<div class="prompt" dir="ltr" lang="en"></div>':'')+'<p class="ask"></p><div id="write"></div>',{id,mock})
  if(prompt)lab.querySelector('.prompt').textContent=prompt
  $('step').textContent=step
  const line=lab.querySelector('.ask'),t=area($('write'),limit,mock?0:target)
  if(!mock){const row=node('div','chips');for(const [name,text] of chips){const x=action(name,()=>insert(t,text),'chip',row);x.type='button';x.title=text}$('write').prepend(row)}
  let over=false,halt
  if(draft?.saved){t.value=draft.saved;t.dispatchEvent(new Event('input'));$('drillMsg').textContent='استرجعنا مسودتك المحفوظة.'}
  if(draft)t.addEventListener('input',()=>draft.store(t.value))
  const btn=action('إرسال',()=>send(),'primary'),out=exit&&action(draft?'خروج • المسودّة محفوظة':'خروج',exit,'muted')
  const begin=()=>{halt?.();t.disabled=false;line.textContent=ask||'اكتب جوابك';btn.textContent='إرسال';btn.onclick=()=>send();halt=timer(Date.now()+secs*1000,secs,()=>send());t.focus({preventScroll:true})}
  if(prep&&!draft?.saved){t.disabled=true;line.textContent='وقت التخطيط: اقرأ السؤال ورتّب أفكارك.';btn.textContent='ابدأ الكتابة الآن';btn.onclick=begin;halt=timer(Date.now()+prep*1000,prep,begin)}else begin()
  function send(){
   if(over)return
   over=true;halt();btn.remove();out?.remove();t.disabled=true;draft?.clear();$('drillMsg').textContent=''
   const r=rate(t.value,{target,keys,topic});logPlay(r.pct>=.6)
   if(!mock){lab.querySelector('.chips')?.remove();feedback(lab,r,{answer,label});improve(lab,t.value,r,{target,keys,topic})}
   done(r.pct,{text:t.value,q,raw:r.n+' كلمة'})
  }
 }
 // Rewriting the same text is the fastest way to use the feedback, so measure the difference.
 function improve(host,text,first,o){
  const wrap=node('div','improve');host.append(wrap)
  const open=action('حسّن نصك وقِس الفرق',()=>{
   open.remove();const t=area(wrap,4000,o.target);t.value=text;t.dispatchEvent(new Event('input'))
   const out=node('div');out.setAttribute('role','status');let paid=false
   action('قِس من جديد',()=>{
    const r=rate(t.value,o),a=det.scale(first.pct),b=det.scale(r.pct);out.replaceChildren(node('b',b>a?'good':'',b>a?'ارتفع تقديرك من '+a+' إلى '+b:b===a?'التقدير ما زال '+a:'انخفض التقدير من '+a+' إلى '+b))
    const ul=node('ul','rules');for(const x of r.tips.slice(0,3))ul.append(node('li','',x));out.append(ul)
    if(b>a&&!paid){paid=true;plus.gain(5,'نص أفضل')}
   },'primary',wrap);wrap.append(out);t.focus()
  },'',wrap)
 }
 const photoChips=[['عام','This picture shows '],['في المقدّمة','In the foreground, '],['في الخلفية','In the background, '],['تفصيل','who is wearing '],['تخمين','They seem to be ']]
 // Real photographs, as in the test. When one cannot be loaded, a drawing takes its place.
 function picture(title,id,run){
  const all=bankX.photos,drawn=()=>{const no=fresh('photo',all,{ok:x=>x.scene});run(all[no],no,scenes.draw(all[no].scene))}
  const no=fresh('photo',all,{id,ok:x=>x.photo}),p=all[no]
  if(!p?.photo)return p?run(p,no,scenes.draw(p.scene)):drawn()
  page(title,'<p role="status">جارٍ تحميل الصورة…</p>')
  const img=new Image();let over=false
  const settle=ok=>{if(over)return;over=true;clearTimeout(late);ok?run(p,no,shot(p)):drawn()},late=setTimeout(()=>settle(false),12000)
  leave(()=>{over=true;clearTimeout(late)});img.onload=()=>settle(true);img.onerror=()=>settle(false);img.src=source(p)
 }
 const source=p=>'/photos/'+p.photo+'.webp?v='+bankX.art,shot=p=>p.photo?'<img class="scene shot" src="'+source(p)+'" alt="صورة لتصفها">':scenes.draw(p.scene)
 function photo({mock,step,id,done,exit}){
  picture(T.photo[1],id,(p,no,image)=>compose({id:'photo',title:T.photo[1],step,image,ask:'صِف الصورة بجملة كاملة أو أكثر',secs:60,target:40,keys:p.keys,mock,limit:900,chips:photoChips,answer:p.model,q:'Photo: '+(p.photo||p.scene),exit,done:(s,info)=>done(s,{...info,ids:[no]})}))
 }
 // Drafts survive closing the page, so a long text is never lost.
 function draft(key,i){
  const old=plus.read().runs[key]
  return {saved:old?.i===i?old.draft:'',store:text=>plus.edit(p=>{p.runs[key]={i,draft:text}}),clear:()=>plus.edit(p=>{delete p.runs[key]})}
 }
 const resumed=(key,list)=>{const old=plus.read().runs[key];return old?.draft&&list[old.i]?old.i:-1}
 // An unfinished text is offered again, unless one question was asked for. That one gets a draft of its own.
 function begun(key,kind,list,id,ok){
  const old=resumed(key,list)
  if(list[id]){fresh(kind,list,{id});return [id,old<0||old===id?key:key+id]}
  return [old<0?fresh(kind,list,{ok}):old,key]
 }
 function writing({mock,id,done,exit}){
  const [i,key]=begun(mock?'draftMock':'draftFree','writing',bankX.writing,id),[prompt,other,themes,best]=bankX.writing[i],topic=grader.topic([prompt,...themes.map(t=>t[0])])
  compose({id:'writing',title:T.writing[1],step:'الجزء 1 من 2',prompt,ask:'اكتب جوابك. الهدف نحو ١٢٠ كلمة',prep:30,secs:300,target:120,topic,mock,draft:draft(key,i),answer:i===4?bankX.essay:best||'',exit,done:(first,a)=>{
   // The second question is about a side of the topic that the first answer left out.
   const said=wordsOf(a.text),gaps=themes.map(([w,q])=>[w.split('|').filter(k=>has(k,said)).length,q]).sort((x,y)=>x[0]-y[0]),follow=a.text.trim()?gaps[0][1]:other
   const second=()=>{
    compose({id:'writing',title:T.writing[1],step:'الجزء 2 من 2',prompt:follow,ask:'سؤال متابعة عن جانب لم تذكره. الهدف نحو ٧٠ كلمة بأفكار جديدة',secs:180,target:70,topic,mock,exit,done:(p,b)=>done(.62*first+.38*p,{ids:[i],text:a.text+'\n\n'+b.text,q:prompt+' / '+follow,raw:a.raw+' + '+b.raw})})
    if(a.text.trim()){const d=node('details','hint');d.append(node('summary','','جوابك الأول'),mark(node('p','',a.text),'a'));lab.querySelector('.ask').before(d)}
   }
   if(mock)second();else{action('سؤال المتابعة',second,'primary');lab.lastElementChild.scrollIntoView({block:'nearest'})}
  }})
 }
 function wsample({mock,id,done,exit}){
  const [i,key]=begun(mock?'draftSampleMock':'draftSample','sample',bankX.samples,id)
  compose({id:'wsample',title:T.wsample[1],prompt:bankX.samples[i],ask:'اكتب عن الموضوع. الهدف ١٢٠ إلى ١٥٠ كلمة',prep:30,secs:300,target:130,topic:grader.topic([bankX.samples[i]]),mock,draft:draft(key,i),exit,done:(p,info)=>done(p,{...info,ids:[i]})})
 }
 // ---- speaking ----
 // Speech goes to the browser's recogniser when it has one. Otherwise only a private recording is made.
 function recorder(show){
  const Rec=window.SpeechRecognition||window.webkitSpeechRecognition,r={text:'',gaps:0,manual:!Rec,live:false,began:0}
  let rec,stream,taper,last=0
  const free=()=>{stream?.getTracks().forEach(t=>t.stop());stream=null}
  function listen(){
   rec=new Rec();rec.lang=narrator.lang();rec.continuous=true;rec.interimResults=true
   const before=r.text
   rec.onresult=e=>{
    if(!r.live)return
    const t=Date.now();if(last&&t-last>2500)r.gaps++;last=t
    let fixed=before,now='';for(const x of e.results){if(x.isFinal)fixed+=' '+x[0].transcript;else now+=' '+x[0].transcript}
    r.text=(fixed+now).replace(/\s+/g,' ').trim();show?.(r.text)
   }
   rec.onerror=e=>{if(!['no-speech','aborted'].includes(e.error)&&r.live){r.manual=true;r.lost?.()}}
   rec.onend=()=>{if(r.live&&!r.manual)try{listen()}catch{r.manual=true}}
   rec.start()
  }
  async function tape(){
   try{
    stream=await navigator.mediaDevices.getUserMedia({audio:true});if(!r.live)return free()
    taper=new MediaRecorder(stream);const bits=[]
    taper.ondataavailable=e=>e.data.size&&bits.push(e.data)
    taper.onstop=()=>{free();if(bits.length)r.ready?.(URL.createObjectURL(new Blob(bits,{type:taper.mimeType})))}
    taper.start()
   }catch{}
  }
  r.start=()=>{
   r.live=true;r.began=Date.now()
   if(!r.manual)try{listen()}catch{r.manual=true}
   // Phones allow only one use of the microphone at a time, so record alongside only on a computer.
   if(r.manual||window.chrome&&matchMedia('(pointer:fine)').matches)tape()
  }
  r.stop=()=>{if(!r.live)return;r.live=false;r.secs=(Date.now()-r.began)/1000;try{rec?.stop()}catch{}if(taper?.state==='recording')taper.stop();else free()}
  leave(()=>{r.ready=null;r.live=false;try{rec?.abort()}catch{}if(taper?.state==='recording')taper.stop();free()})
  return r
 }
 // Without a transcript the learner marks the answer against the criteria.
 function self(done,extra=[]){
  const wrap=node('div','self'),list=['تكلّمت معظم الوقت المتاح','أجبت عن كل أجزاء السؤال','أعطيت سبباً ومثالاً محدّداً','ربطت الجمل بروابط متنوّعة','لم أتوقّف أكثر من ثانيتين إلا نادراً',...extra]
  wrap.append(node('b','','قيّم نفسك بصدق: ما الذي فعلته؟'))
  const boxes=list.map(t=>{const l=node('label'),c=node('input');c.type='checkbox';l.append(c,' '+t);wrap.append(l);return c})
  lab.append(wrap)
  const btn=action('احسب التقدير',()=>{btn.remove();boxes.forEach(c=>{c.disabled=true});const p=.32+.52*boxes.filter(c=>c.checked).length/boxes.length;logPlay(p>=.6);done(p)},'primary',wrap)
 }
 const listenBack=url=>{const host=$('playback');if(!host)return;const a=document.createElement('audio');a.controls=true;a.src=url;host.append(node('p','note','اسمع تسجيلك. يبقى داخل هذه الصفحة فقط ولا يُحفظ.'),a)}
 const skipLabel='تخطّي • لا أستطيع الكلام الآن'
 function speech({id,title,prompt,points,image='',prep=20,secs=90,target=130,keys,topic,map,mock,answer,no,q=prompt,done,exit}){
  frame(title,image+(prompt?'<div class="prompt card" dir="ltr" lang="en"></div>':'')+(mock?'':'<div class="map"></div>')+'<p class="ask"></p><div id="heard" class="heard" dir="ltr" lang="en"></div><div id="playback"></div>',{id,mock})
  if(prompt){const card=lab.querySelector('.card');card.append(node('b','',prompt));if(points){const ul=node('ul');for(const x of points)ul.append(node('li','',x));card.append(ul)}}
  // In practice, a map of the answer lights up as time passes.
  const stages=mock?[]:map.map(([name,to])=>{const el=node('span','',name);lab.querySelector('.map').append(el);return [el,to]})
  const line=lab.querySelector('.ask'),rec=recorder(t=>{if($('heard'))$('heard').textContent=t})
  let over=false,halt
  const btn=action('سجّل الآن',()=>begin(),'primary')
  leaveButton(exit)
  const skip=action(skipLabel,()=>{if(over)return;over=true;halt();done(null)},'muted')
  line.textContent='وقت التحضير: رتّب أفكارك، ولا تتكلّم بعد.';halt=timer(Date.now()+prep*1000,prep,()=>begin())
  rec.lost=()=>{line.textContent='التعرّف على الكلام غير متاح. أكمل الكلام، وقيّم نفسك بعدها.'}
  rec.ready=listenBack
  function begin(){
   if(rec.began||over)return
   halt();hush();line.textContent='● تكلّم الآن…';btn.textContent='أنهيت الكلام';btn.className='record';btn.onclick=()=>stop()
   rec.start();const from=Date.now(),bar=$('left')
   halt=countdown(from+secs*1000,n=>{tick(n);bar.value=n/secs;const gone=secs-n;let on=true;for(const [el,to] of stages){el.className=gone>=to?'past':on?'now':'';if(gone<to)on=false}},()=>stop())
  }
  function stop(){
   if(over)return;over=true;halt();rec.stop();btn.remove();skip.remove()
   const finish=p=>{if(answer&&!mock)model(lab,answer);done(p,{text:rec.text,q,ids:[no],raw:rec.manual?'تقييم ذاتي':wordsOf(rec.text).length+' كلمة'})}
   if(rec.manual||!rec.text.trim()){line.textContent=rec.manual?'انتهى التسجيل.':'لم يلتقط المتصفح كلاماً واضحاً.';return self(finish)}
   const r=rate(rec.text,{target,keys,topic,speech:true,secs:Math.max(rec.secs,secs*.5),gaps:rec.gaps});logPlay(r.pct>=.6)
   if(!mock){line.textContent='هذا ما التقطه المتصفح من كلامك';feedback(lab,r,{speech:true})}
   finish(r.pct)
  }
 }
 function talkphoto(o){
  picture(T.talkphoto[1],o.id,(p,no,image)=>speech({...o,no,id:'talkphoto',title:T.talkphoto[1],image,keys:p.keys,target:120,map:[['مشهد عام',15],['الأشخاص',45],['المكان والخلفية',70],['تخمين وختام',90]],answer:p.model,q:'Photo: '+(p.photo||p.scene)}))
 }
 function speak(o){
  const no=fresh('speak',bankX.speaking,{id:o.id}),c=bankX.speaking[no]
  speech({...o,no,id:'speak',title:T.speak[1],prompt:c.q,points:c.points,topic:grader.topic([c.q,...c.points]),answer:c.model,map:[['افتتاح',10],...c.points.map((_,k)=>['النقطة '+(k+1),Math.round(10+(k+1)*70/c.points.length)]),['ختام',90]]})
 }
 function ssample(o){
  const no=fresh('sample',bankX.samples,{id:o.id}),q=bankX.samples[no]
  speech({...o,no,id:'ssample',title:T.ssample[1],prompt:q,topic:grader.topic([q]),prep:30,secs:180,target:260,map:[['مقدّمة',25],['الفكرة الأولى + مثال',85],['الفكرة الثانية + مثال',145],['خلاصة',180]]})
 }
 // A spoken interview: two topics, and each question depends on how the last answer went.
 // The real test asks three or four questions about each topic.
 function talk({mock,per=[3,3],id,at=.5,done,exit}){
  const who='f',got=[],used=[],plan=per.flatMap((n,t)=>Array.from({length:n},(_,k)=>[t,k])),total=plan.length
  let topic,no,n=0,last=at
  function ask(){
   if(n===total)return finish()
   const [t,k]=plan[n];if(!k){no=fresh('talk',bankX.talk,{id:[id].flat()[t],ok:(x,i)=>!used.includes(i)});used.push(no);topic=bankX.talk[no]}
   const up=last>=.55?1:0,q=k?topic.next[k-1][up]:topic.open,file='t'+no+'-'+(k?k+'eh'[up]:n?'b':'a')
   if(k<per[t]-1)tape.warm(['t'+no+'-'+(k+1)+'e','t'+no+'-'+(k+1)+'h'])
   const lead=k?bankX.small[(no+k-1)%bankX.small.length]:n?'Thank you. Now I would like to talk about '+topic.name+'.':'Hello! Let us talk about '+topic.name+'.'
   frame(T.talk[1],'<div class="caller big">'+scenes.portrait(who)+'</div><p class="ask">اسمع السؤال. يُقال مرة واحدة.</p><div class="prompt" id="said" dir="ltr" lang="en" hidden></div><div id="heard" class="heard" dir="ltr" lang="en"></div>',{id:'talk',mock})
   lab.querySelector('.portrait').classList.add('on');$('step').textContent='السؤال '+(n+1)+' من '+total;$('said').textContent=q
   const line=lab.querySelector('.ask'),rec=recorder(t=>{if($('heard'))$('heard').textContent=t}),show=()=>{if($('said'))$('said').hidden=false}
   let over=false,halt=()=>{}
   const btn=action('سجّل الآن',()=>{
    if(!rec.began){rec.start();line.textContent='● تكلّم الآن…';btn.textContent='أنهيت الجواب';btn.className='record'}else stop()
   },'primary pulse');btn.disabled=true
   if(!mock)action('أظهر السؤال مكتوباً',show,'')
   leaveButton(exit)
   if(!n)action(skipLabel,()=>{if(over)return;over=true;halt();done(null)},'muted')
   // As in the real test, the clock starts when the question ends, whether or not you pressed record.
   say(lead+' '+q,{who,exam:mock,file,fail:show,end:()=>{if(over||!btn.isConnected)return;btn.disabled=false;line.textContent='اضغط «سجّل الآن» وابدأ جوابك فوراً.';halt=timer(Date.now()+35000,35,stop)}})
   function stop(){
    if(over)return;over=true;halt();rec.stop()
    const r=rec.began&&!rec.manual?rate(rec.text,{target:50,speech:true,secs:30,gaps:rec.gaps}):{pct:0,crit:{},tips:[],facts:[]}
    got.push({q,text:rec.text,r,manual:rec.began&&rec.manual,silent:!rec.began});last=rec.manual?at:r.pct;n++;ask()
   }
  }
  function finish(){
   const spoken=got.filter(x=>!x.silent),info={ids:used,q:got.map(x=>x.q).join(' / '),text:got.map(x=>x.text).filter(Boolean).join('\n\n'),raw:spoken.length+' من '+total+' أجوبة'}
   const share=spoken.length/total
   frame(T.talk[1],'<p class="ask">انتهت المحادثة</p><div class="penList talked" id="list" dir="ltr"></div>',{mock})
   $('left').remove()
   if(!mock)for(const x of got){const row=node('p');row.append(mark(node('b','',x.q),x.q),node('br'),mark(node('span','',x.text||'—'),'a'),node('small','',x.silent?' لم تضغط زر التسجيل':x.manual?'':' • '+det.scale(x.r.pct)));$('list').append(row)}
   else $('list').remove()
   if(spoken.some(x=>x.manual))return self(p=>done(p*share,{...info,raw:'تقييم ذاتي'}))
   const p=mean(got.map(x=>x.r.pct));logPlay(p>=.6)
   if(!mock&&spoken.length){
    const best=spoken.map(x=>x.r).filter(r=>r.n>=5),crit={};for(const k of ['content','coherence','grammar','lexis','fluency'])crit[k]=mean(best.map(r=>r.crit[k]))
    if(best.length)bars(lab,crit);const tips=[...new Set(best.flatMap(r=>r.tips))].slice(0,3);if(tips.length){const ul=node('ul','rules');for(const t of tips)ul.append(node('li','',t));lab.append(ul)}
   }
   done(p,info)
  }
  ask()
 }
 const select=({mock,n=mock?18:15,at,exit,done})=>det.select({n,exit,adapt:true,quiet:mock,start:at,done:(r,of,missed,{p,trail})=>{
  if(!mock){page(T.select[1],'<div id="missed"></div>');if(missed.length){const host=$('missed');host.className='penList';host.append(node('h3','','راجع هذه الكلمات'));for(const [w,m] of missed){const row=node('p');row.append(mark(node('bdi','',w),w),' — ',drill.raw(node('b','',m),m));host.append(row)}}}
  done(p,{raw:r+' من '+of,trail})
 }})
 return {select,blanks,cloze,dictation,reading,listening,photo,writing,talkphoto,speak,talk,wsample,ssample,recorder,say,fresh,timer,frame,damage,shot}
})()
