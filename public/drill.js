// One question runner for grammar, mistakes, level exams and the exam-practice section.
// An item: {kind:'choice'|'type'|'order'|'spot', q, a, opts, alts, ask, note, speak, key}
// hint is shown under the question and tail after the answer, both as content. ui marks choices that are names, not words.
const drill=(()=>{
 const canon=t=>normalizeTyped(t).replace(/\b(can't|cannot)\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/[-()]/g,' ').replace(/\s+/g,' ').trim()
 const node=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el}
 const latin=t=>!/[\u0600-\u06ff]/.test(t)
 const mark=(el,t)=>{if(latin(t)){el.dir='ltr';el.lang='en'}else el.dir='rtl';return el}
 // Words and exercises are never translated, whatever the language of the site.
 const raw=(el,t)=>{mark(el,t).translate=false;return el}
 const solution=it=>{const t=it.show||it.a;return (it.key&&!it.ui?raw:mark)(node('bdi','',t),t)}
 let press=null
 document.addEventListener('keydown',e=>{
  if(!press||e.repeat||!lab.open||$('voiceDialog').open||!document.querySelector('.drill'))return
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&e.key!=='Enter')return
  press(e)
 })
 const clock=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
 // Calls tick every second until the deadline, then end once. Leaving the page stops it.
 function countdown(until,tick,end){
  const left=()=>Math.max(0,Math.ceil((until-Date.now())/1000))
  const run=()=>{const n=left();tick(n);if(!n){clearInterval(id);end()}}
  const id=setInterval(run,250),old=stopMedia
  stopMedia=()=>{clearInterval(id);old()}
  tick(left())
  return ()=>clearInterval(id)
 }
 function speaker(text,label='اسمع'){
  const b=node('button','hear',label)
  b.type='button'
  b.onclick=()=>narrator.speak(text,()=>{b.textContent='الصوت غير متاح على هذا الجهاز'})
  return b
 }
 function run({title,items,at=0,marks=[],exam=false,until,each,answer,done,exit}){
  let i=at
  // An exercise that is the page itself gets stepper.back, and is no screen of its own.
  if(exit&&exit!==stepper.back)stepper.open('task',exit)
  const show=()=>{
   press=null
   if(i>=items.length||until&&Date.now()>=until)return done(marks,items)
   const it=items[i],own=it.key?raw:mark
   page(title,'<div class="drill"><div class="drillHead"><bdi>'+(i+1)+' / '+items.length+'</bdi><progress max="'+items.length+'" value="'+i+'"></progress><b id="drillClock" dir="ltr"></b></div><p class="ask"></p><div class="drillQ"></div><div class="drillBox"></div><div id="drillMsg" role="status"></div></div>')
   const root=lab.querySelector('.drill'),box=root.querySelector('.drillBox'),q=root.querySelector('.drillQ'),msg=$('drillMsg')
   root.querySelector('.ask').textContent=it.ask||''
   if(it.q&&it.kind!=='spot')own(q,it.q).textContent=it.q
   if(it.hint)root.insertBefore(raw(node('p','hint',it.hint),it.hint),box)
   if(it.speak){const b=speaker(it.speak,'اسمع مرّة ثانية');root.insertBefore(b,box);narrator.speak(it.speak,()=>{b.textContent='الصوت غير متاح. اضغط «تخطّي».'})}
   let over=false,stop=()=>{}
   function settle(ok,given,after){
    if(over)return
    over=true;stop();press=null
    marks[i]=ok
    if(ok!==null){
     logPlay(ok)
     if(it.key){if(ok)it.cleared=plus.hit(it.key);else plus.miss(it.key,given)}
    }
    answer?.(it,ok,given,i,marks)
    if(exam){i++;show();return}
    after?.()
    box.querySelectorAll('button,input').forEach(b=>b.disabled=true)
    msg.className=ok?'good':'bad'
    msg.append(node('b','',ok?(it.cleared?'أتقنته! خرج من قائمة أخطائك':'إجابة صحيحة'):given===undefined?'انتهى الوقت':ok===null?'تم التخطّي':'ليست صحيحة'))
    if(!ok){const p=node('p','','الجواب ');p.append(solution(it));msg.append(p)}
    if(it.tail)msg.append(raw(node('p','tail',it.tail),it.tail))
    if(it.note)msg.append(node('p','',it.note))
    const next=action(i+1===items.length?'النتيجة':'التالي',()=>{i++;show()},'primary',msg)
    next.focus({preventScroll:true})
    press=e=>{if(e.key==='Enter'&&e.target!==next){e.preventDefault();next.click()}}
   }
   if(it.kind==='choice'){
    const opts=it.fixed?it.opts:shuffle(it.opts),face=it.ui?mark:own
    box.classList.add('choices')
    opts.forEach(o=>{const b=face(node('button','',o),o);b.onclick=()=>settle(o===it.a,o,()=>[...box.children].forEach((x,k)=>{if(opts[k]===it.a)x.className='yes';else if(x===b)x.className='no'}));box.append(b)})
    press=e=>{if(/^[1-4]$/.test(e.key))box.children[e.key-1]?.click()}
   }
   if(it.kind==='type'){
    const form=node('form'),input=node('input'),ok=node('button','primary','تحقّق')
    Object.assign(input,{autocomplete:'off',autocapitalize:'off',spellcheck:false,maxLength:160,dir:'ltr',lang:'en',enterKeyHint:'done'})
    input.setAttribute('aria-label','اكتب الجواب');input.setAttribute('autocorrect','off')
    form.append(input,ok);box.append(form)
    form.onsubmit=e=>{
     e.preventDefault()
     const given=canon(input.value)
     if(!given){msg.textContent='اكتب جوابك أولاً.';return}
     msg.textContent=''
     settle([it.a,...(it.alts||[])].some(a=>canon(a)===given),input.value)
    }
    input.focus({preventScroll:true})
   }
   if(it.kind==='order'){
    const words=it.a.replace(/[.,?!]/g,'').split(' ').map((w,k)=>k||/^(I|I'm|Sara|Ali)$/.test(w)?w:w.toLowerCase())
    const line=node('div','line'),bank=node('div','bank'),picked=[]
    line.dir=bank.dir='ltr';box.append(line,bank)
    let mixed=shuffle(words);for(let k=0;k<5&&mixed.join(' ')===words.join(' ');k++)mixed=shuffle(words)
    const check=action('تحقّق',()=>{const given=picked.map(b=>b.textContent).join(' ');settle([it.a,...(it.alts||[])].some(a=>canon(a)===canon(given)),given)},'primary',box)
    check.disabled=true
    mixed.forEach(w=>{
     const b=node('button','',w);b.type='button'
     b.onclick=()=>{
      const k=picked.indexOf(b)
      if(k<0){picked.push(b);line.append(b)}else{picked.splice(k,1);bank.append(b)}
      check.disabled=picked.length!==words.length
     }
     bank.append(b)
    })
   }
   if(it.kind==='spot'){
    q.dir='ltr';q.lang='en';q.classList.add('spot')
    it.q.split(' ').forEach(w=>{
     const bare=w.replace(/[.,?!]/g,''),b=node('button','',w)
     b.onclick=()=>settle(bare===it.wrong,bare,()=>{for(const x of q.children){x.disabled=true;if(x.textContent.replace(/[.,?!]/g,'')===it.wrong)x.className='yes';else if(x===b)x.className='no'}})
     q.append(b)
    })
   }
   if(it.speak||it.skip)action('تخطّي',()=>settle(null,''),'muted',box)
   if(exit)action('خروج • تقدّمك محفوظ',exit,'muted')
   if(until||each){
    const end=each?Date.now()+each*1000:until
    stop=countdown(until?Math.min(end,until):end,n=>{const c=$('drillClock');if(c){c.textContent=clock(n);c.classList.toggle('low',n<=5)}},()=>{if(until&&Date.now()>=until){over=true;done(marks,items)}else settle(false,undefined)})
   }
  }
  show()
 }
 // Result page: score, then every missed item with its answer.
 function result(title,marks,items,lead){
  const right=marks.filter(Boolean).length
  page(title,'<div class="grade" dir="ltr">'+right+' / '+items.length+'</div><p id="lead"></p><div id="missed"></div><div id="acts"></div>')
  $('lead').textContent=lead||''
  const wrong=items.filter((it,k)=>!marks[k])
  if(wrong.length){
   const list=$('missed');list.className='penList';list.append(node('h3','','راجع هذه الإجابات'))
   for(const it of wrong){const own=it.key?raw:mark,row=node('p');row.append(own(node('bdi','',it.q||it.speak||''),it.q||it.speak||''),' ← ',Object.assign(solution(it),{className:'right'}));list.append(row)}
  }
  return right
 }
 return {run,result,solution,canon,node,mark,raw,countdown,clock,speaker,setKeys:fn=>{press=fn}}
})()
