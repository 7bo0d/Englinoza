const games=(()=>{
 // word|synonym. Positions are saved in the mistakes list: append only.
 const pairs=`abundant|plentiful
accurate|precise
ancient|very old
annoy|irritate
assist|help
attempt|try
brave|courageous
brief|short
calm|peaceful
cease|stop
clarify|explain
commence|begin
conceal|hide
consequence|result
construct|build
courteous|polite
crucial|vital
diminish|decrease
dwelling|home
eager|enthusiastic
enormous|huge
essence|core
exhausted|very tired
famous|renowned
fertile|productive
flaw|defect
foe|enemy
fortunate|lucky
fragile|delicate
frequent|common
genuine|authentic
hazard|danger
hinder|obstruct
identical|exactly the same
imitate|copy
inquire|ask
intelligent|bright
isolated|remote
lucid|clear
mandatory|compulsory
merge|combine
mistaken|wrong
modify|change
obstinate|stubborn
obtain|acquire
occasional|infrequent
optimistic|hopeful
persuade|convince
postpone|delay
predict|foresee
prosperous|wealthy
purchase|buy
quarrel|argument
rapid|fast
reluctant|unwilling
residue|remainder
scarce|in short supply
severe|harsh
silent|quiet
sufficient|enough
summit|peak
tedious|boring
terminate|end
thrive|flourish
trivial|unimportant
vacant|empty
vanish|disappear
weary|worn out
withdraw|pull back
witty|cleverly funny`.split('\n').map(r=>r.split('|'))
 // Answers close enough in meaning that they must not appear as each other's distractors.
 const near=['stop|end','very tired|worn out','acquire|buy','quiet|peaceful','vital|core','delay|obstruct','precise|clear','productive|plentiful','danger|enemy'].map(x=>x.split('|'))
 const defs=[
  {id:'sprint',icon:'⚡',title:'سباق الدقيقة',text:'هل المعنى صحيح؟ كل خمس إجابات متتالية ترفع قيمة النقطة، والخطأ يخصم ٣ ثوانٍ.',goals:[15,28,45],levels:true,unit:'نقطة'},
  {id:'pairs',icon:'🧩',title:'توصيل الأزواج',text:'صِل كل كلمة بمعناها في أربع لوحات خلال ١٠٠ ثانية. الثواني المتبقية تُضاف إلى نقاطك.',goals:[12,24,44],levels:true,unit:'نقطة'},
  {id:'scramble',icon:'🔤',title:'حروف مبعثرة',text:'رتّب الحروف لتكوّن الكلمة من معناها. لديك ٩٠ ثانية.',goals:[4,8,12],levels:true,unit:'كلمة'},
  {id:'builder',icon:'🧱',title:'بنّاء الجمل',text:'رتّب كلمات ثماني جمل بثلاث محاولات خاطئة كحد أقصى.',goals:[4,6,8],levels:true,unit:'جمل'},
  {id:'ear',icon:'🎧',title:'أذن حادّة',text:'اسمع الكلمة واختر كتابتها بين كلمات متشابهة. ١٥ جولة وثلاث أرواح.',goals:[8,12,15],levels:true,unit:'كلمة'},
  {id:'survival',icon:'🔥',title:'تحدّي البقاء',text:'تبدأ من A1 وتصعد مستوى كل ست إجابات، والوقت ينقص معك. ثلاث أرواح فقط.',goals:[12,24,40],unit:'إجابة'},
  {id:'fake',icon:'🕵️',title:'صيّاد الكلمات المزيّفة',text:'عشرون كلمة، بعضها لا وجود له في الإنجليزية. خمس ثوانٍ لكل كلمة، كما في اختبار Duolingo.',goals:[13,16,19],unit:'من ٢٠'},
  {id:'synonym',icon:'🪞',title:'مرايا المعنى',text:'اختر المرادف الأقرب. ١٥ سؤالاً، ثماني ثوانٍ لكل سؤال.',goals:[8,11,14],unit:'من ١٥'}
 ]
 const medals=['','🥉','🥈','🥇'],medalNames=['بلا ميدالية','برونزية','فضّية','ذهبية']
 const rank=(g,n)=>g.goals.filter(x=>n>=x).length
 const keyOf=(g,l)=>g.levels?g.id+l:g.id
 const bestOf=(g,l)=>plus.read().games[keyOf(g,l)]?.best||0
 const top=g=>{const all=plus.read().games;return Math.max(0,...(g.levels?[3,4,5,6,7,8]:[0]).map(l=>rank(g,all[keyOf(g,l)]?.best||0)))}
 function tally(){
  const out=[0,0,0],all=plus.read().games
  for(const g of defs)for(const l of g.levels?[3,4,5,6,7,8]:[0]){const m=rank(g,all[keyOf(g,l)]?.best||0);if(m)out[m-1]++}
  return out
 }
 function home(){
  stepper.root()
  const [b,sv,gd]=tally()
  page('ألعاب التحدّي','<p>لكل لعبة ثلاث ميداليات. الميدالية الجديدة تعطيك ١٥ نجمة، والأخطاء تنتقل تلقائياً إلى قسم الأخطاء.</p><p class="tally">🥇 '+gd+' &nbsp; 🥈 '+sv+' &nbsp; 🥉 '+b+'</p><div class="grid games"></div>')
  const box=lab.querySelector('.games')
  for(const g of defs){
   const el=action('',()=>go('/games/?game='+g.id),'',box)
   el.append(drill.node('i','',g.icon),drill.node('b','',g.title),drill.node('span','',top(g)?medals[top(g)]+' '+medalNames[top(g)]:'العب الآن'))
  }
  lab.append(plus.questBox())
 }
 function open(id){
  const g=defs.find(x=>x.id===id)
  if(!g)return home()
  stepper.root()
  page(g.icon+' '+g.title,'<p>'+g.text+'</p><div class="medalRow">'+g.goals.map((n,i)=>'<span>'+medals[i+1]+' '+n+'</span>').join('')+'</div>')
  if(g.levels){
   const box=drill.node('div','grid three');lab.append(box)
   codes.forEach((c,i)=>{const n=bestOf(g,i+3),b=action('',()=>play(g,i+3),i+3===Math.max(3,s.l??3)?'primary':'',box);b.append(drill.node('b','',c),drill.node('span','',n?medals[rank(g,n)]+' أفضل '+n:'ابدأ'))})
  }else{
   const n=bestOf(g)
   if(n)lab.append(drill.node('p','','أفضل نتيجة '+n+' '+medals[rank(g,n)]))
   action('ابدأ',()=>play(g,0),'primary')
  }
  action('كل الألعاب',()=>stepper.up('/games/'),'muted')
 }
 // Counts the games of this visit, so a delayed end never closes the game that was started after it.
 let turn=0
 const play=(g,l)=>{turn++;stepper.open('task',()=>open(g.id));({sprint,pairs:match,scramble,builder,ear,survival,fake,synonym})[g.id](g,l)}
 // Shared frame: score, lives, clock and one message line.
 function stage(g,l,html){
  drill.setKeys(null)
  page(g.icon+' '+g.title+(g.levels?' • '+codes[l-3]:''),'<div class="drill game"><div class="drillHead"><b id="gScore">0</b><span id="gLives"></span><b id="drillClock" dir="ltr"></b></div>'+html+'<div id="drillMsg" role="status"></div></div>')
 }
 const tick=n=>{const c=$('drillClock');if(c){c.textContent=drill.clock(n);c.classList.toggle('low',n<=5)}}
 const lives=n=>{$('gLives').textContent='❤️'.repeat(n)+'🖤'.repeat(3-n)}
 const flash=(ok,text)=>{const m=$('drillMsg');if(m){m.className=ok?'good':'bad';m.textContent=text}}
 function answer(ok,key,given){logPlay(ok);if(key){if(ok)plus.hit(key);else plus.miss(key,given)}}
 function finish(g,l,score,missed=[]){
  drill.setKeys(null)
  const k=keyOf(g,l),before=bestOf(g,l),was=rank(g,before),now=rank(g,score)
  plus.edit(p=>{const r=p.games[k]??={best:0,n:0};r.best=Math.max(r.best,score);r.n++})
  const next=g.goals[now]
  page(g.icon+' '+g.title,'<div class="medal">'+(medals[now]||'🎯')+'</div><div class="grade">'+score+' '+g.unit+'</div><p>'+(score>before&&before?'رقم قياسي جديد! السابق '+before+'. ':'أفضل نتيجة '+Math.max(before,score)+'. ')+(next?'الميدالية '+medalNames[now+1]+' من '+next+'.':'وصلت إلى الذهبية.')+'</p><div id="missed"></div>')
  if(missed.length){
   const box=$('missed');box.className='penList'
   for(const [a,b] of missed.slice(0,8)){const row=drill.node('p');row.append(drill.raw(drill.node('bdi','',a),a),' — ',drill.raw(drill.node('b','',b),b));box.append(row)}
  }
  if(now>was)plus.gain((now-was)*15,'ميدالية '+medalNames[now]);else if(score>=g.goals[0])plus.gain(5)
  plus.event('game')
  action('العب مرّة ثانية',()=>play(g,l),'primary')
  if(g.levels&&now>=2&&l<8)action('جرّب '+codes[l-2],()=>play(g,l+1))
  action('كل الألعاب',()=>stepper.up('/games/'),'muted')
  players.sync()
 }
 const deck=l=>shuffle(data[l].map((_,i)=>i))
 function sprint(g,l){
  let score=0,run=0,until=Date.now()+60000,stop,lock=false,cards=deck(l),at=0
  const missed=[]
  stage(g,l,'<div class="drillQ" id="gWord" dir="ltr" lang="en"></div><p class="gMean" id="gMean"></p><div class="choices two" id="gBtns"></div>')
  const yes=action('صح ✓',()=>pick(true),'yesBtn',$('gBtns')),no=action('خطأ ✗',()=>pick(false),'noBtn',$('gBtns'))
  let id,truth
  const show=()=>{
   if(at===cards.length){cards=deck(l);at=0}
   id=cards[at++];truth=Math.random()<.5
   $('gWord').textContent=data[l][id][0]
   $('gMean').textContent=data[l][id][truth?1:2+Math.floor(Math.random()*3)]
  }
  const timer=()=>{stop?.();stop=drill.countdown(until,tick,()=>finish(g,l,score,missed))}
  function pick(v){
   if(lock)return
   const ok=v===truth;answer(ok,'w:'+l+':'+id,ok?'':$('gMean').textContent)
   if(ok){run++;const add=1+Math.min(2,Math.floor(run/5));score+=add;flash(true,run>=5?'سلسلة '+run+' • ×'+add:'+1')}
   else{run=0;missed.push(data[l][id].slice(0,2));until-=3000;timer();flash(false,data[l][id][0]+' = '+data[l][id][1]);if(until<=Date.now())return}
   $('gScore').textContent=score
   if(ok)show();else{lock=true;yes.disabled=no.disabled=true;setTimeout(()=>{if(!yes.isConnected)return;lock=false;yes.disabled=no.disabled=false;show()},700)}
  }
  drill.setKeys(e=>{if(e.key==='ArrowRight')pick(true);if(e.key==='ArrowLeft')pick(false)})
  show();timer()
 }
 function match(g,l){
  let score=0,board=0
  const until=Date.now()+100000,cards=deck(l),missed=[]
  stage(g,l,'<div class="board"><div id="gLeft" dir="ltr" lang="en"></div><div id="gRight"></div></div>')
  const stop=drill.countdown(until,tick,()=>finish(g,l,score,missed))
  function lay(){
   // Same meaning twice on one board would be unfair, so pick distinct translations.
   const ids=[],seen=new Set()
   while(ids.length<6){const i=cards.pop();if(!seen.has(data[l][i][1])){seen.add(data[l][i][1]);ids.push(i)}}
   let a=null,b=null,left=6
   $('gLeft').replaceChildren();$('gRight').replaceChildren()
   const make=(host,i,side)=>{
    const el=action(data[l][i][side],()=>{
     const old=side?b:a;old?.el.classList.remove('on')
     const now=old?.el===el?null:{el,i};if(side)b=now;else a=now
     now?.el.classList.add('on')
     if(!a||!b)return
     const [x,y]=[a,b];a=b=null;x.el.classList.remove('on');y.el.classList.remove('on')
     const ok=x.i===y.i;answer(ok,'w:'+l+':'+x.i,ok?'':y.el.textContent)
     if(ok){x.el.disabled=y.el.disabled=true;x.el.className=y.el.className='yes';score++;$('gScore').textContent=score;flash(true,'صحيح')
      if(!--left){if(++board===4){stop();score+=Math.max(0,Math.round((until-Date.now())/1000));finish(g,l,score,missed)}else setTimeout(()=>{if($('gLeft'))lay()},350)}
     }else{missed.push(data[l][x.i].slice(0,2));flash(false,'حاول مرة ثانية');for(const z of [x.el,y.el]){z.classList.add('no');setTimeout(()=>z.classList.remove('no'),450)}}
    },'',host)
   }
   for(const i of shuffle(ids))make($('gLeft'),i,0)
   for(const i of shuffle(ids))make($('gRight'),i,1)
  }
  lay()
 }
 function scramble(g,l){
  let score=0
  const until=Date.now()+90000,cards=deck(l).filter(i=>/^[a-z]{4,11}$/.test(data[l][i][0])),missed=[]
  stage(g,l,'<p class="gMean" id="gMean"></p><div class="line" id="gLine" dir="ltr"></div><div class="bank" id="gBank" dir="ltr"></div><div class="pair" id="gBtns"></div>')
  drill.countdown(until,tick,()=>finish(g,l,score,missed))
  let word,id,picked,helped
  const place=b=>{
   const k=picked.indexOf(b)
   if(k<0){picked.push(b);$('gLine').append(b)}else{picked.splice(k,1);$('gBank').append(b)}
   if(picked.length!==word.length)return
   if(picked.map(x=>x.textContent).join('')===word){answer(!helped,'w:'+l+':'+id,'');if(!helped)score++;$('gScore').textContent=score;flash(true,word+' ✓');show()}
   else flash(false,'الترتيب غير صحيح. اضغط على حرف لإرجاعه.')
  }
  const show=()=>{
   id=cards.pop();if(id===undefined)return finish(g,l,score,missed)
   word=data[l][id][0];picked=[];helped=false
   $('gMean').textContent=data[l][id][1];$('gLine').replaceChildren();$('gBank').replaceChildren()
   let mix=shuffle([...word]);for(let k=0;k<6&&mix.join('')===word;k++)mix=shuffle([...word])
   mix.forEach(c=>{const b=action(c,()=>place(b),'',$('gBank'))})
  }
  action('أول حرفين',()=>{for(const b of [...picked])place(b);for(const c of word.slice(0,2))place([...$('gBank').children].find(b=>b.textContent===c));flash(true,'تبدأ بـ '+word.slice(0,2))},'',$('gBtns'))
  action('تخطّي',()=>{missed.push(data[l][id].slice(0,2));answer(false,'w:'+l+':'+id,'');flash(false,word+' = '+data[l][id][1]);show()},'muted',$('gBtns'))
  drill.setKeys(e=>{
   if(e.key==='Backspace'&&picked.length)return place(picked.at(-1))
   const b=[...$('gBank').children].find(b=>b.textContent===e.key.toLowerCase());if(b)place(b)
  })
  show()
 }
 function builder(g,l){
  const own=phrases.slice((l-3)*10,(l-3)*10+10).map(([a,q])=>({kind:'order',ask:'رتّب الكلمات لتكوّن الجملة',q,a,alts:[]}))
  const items=shuffle([...own,...grammar.topics.filter(t=>t.level===codes[l-3]).flatMap(t=>t.items).filter(i=>i.kind==='order')]).slice(0,8)
  const mine=turn
  let wrong=0,score=0
  drill.setKeys(null)
  const end=(marks,list)=>finish(g,l,score,list.filter((_,k)=>marks[k]===false).map(i=>[i.q,i.a]))
  drill.run({title:g.icon+' '+g.title+' • '+codes[l-3],items,each:45,exit:()=>open(g.id),
   answer:(it,ok,given,i,marks)=>{if(ok)score++;else if(++wrong===3){const seen=items.slice(0,i+1);setTimeout(()=>{if(mine===turn&&document.querySelector('.drill'))end(marks,seen)},1800)}},
   done:end})
 }
 function ear(g,l){
  let score=0,left=3,n=0,stop
  const cards=deck(l),missed=[]
  stage(g,l,'<div class="drillQ" id="gHear"></div><div class="choices" id="gBtns"></div>');lives(3)
  // Spelling neighbours: same first letter and similar length, then fall back to any word.
  const close=w=>{const list=shuffle(data[l].map(r=>r[0]).filter(x=>x!==w));const near=list.filter(x=>x[0].toLowerCase()===w[0].toLowerCase()&&Math.abs(x.length-w.length)<4);return [...new Set([...near,...list])].slice(0,3)}
  const show=()=>{
   if(!left||n===15)return finish(g,l,score,missed)
   n++
   const id=cards.pop(),word=data[l][id][0],box=$('gBtns');box.replaceChildren();$('gHear').replaceChildren()
   const fail=()=>{stop?.();if($('gHear'))$('gHear').textContent='النطق غير متاح على هذا الجهاز. هذه اللعبة تحتاج صوتاً إنجليزياً.'}
   const say=()=>narrator.speak(word,fail)
   action('🔊 اسمع مرّة ثانية',say,'hear',$('gHear'))
   let over=false
   const pick=(w,b)=>{
    if(over)return;over=true;stop()
    const ok=w===word;answer(ok,'w:'+l+':'+id,w||'')
    for(const x of box.children){x.disabled=true;if(x.textContent===word)x.className='yes'}
    if(ok){score++;$('gScore').textContent=score;flash(true,word+' = '+data[l][id][1])}
    else{b&&(b.className='no');left--;lives(left);missed.push(data[l][id].slice(0,2));flash(false,word+' = '+data[l][id][1])}
    setTimeout(()=>{if(box.isConnected)show()},ok?900:1900)
   }
   for(const w of shuffle([word,...close(word)])){const b=action(w,()=>pick(w,b),'',box);b.dir='ltr'}
   stop=drill.countdown(Date.now()+10000,tick,()=>pick(null))
   drill.setKeys(e=>{if(/^[1-4]$/.test(e.key))box.children[e.key-1]?.click();if(e.key===' '){e.preventDefault();say()}})
   say()
  }
  show()
 }
 function survival(g){
  let score=0,left=3,stop
  const decks={},missed=[]
  stage(g,0,'<div class="tag" id="gLevel" dir="ltr"></div><div class="drillQ" id="gWord"></div><div class="choices" id="gBtns"></div>');lives(3)
  const show=()=>{
   if(!left)return finish(g,0,score,missed)
   const step=Math.floor(score/6),l=3+Math.min(5,step),secs=Math.max(4,10-step)
   if(!decks[l]?.length)decks[l]=deck(l)
   const it=mistakes.word(l,decks[l].pop(),Math.random()<.65?0:1),box=$('gBtns');box.replaceChildren()
   $('gLevel').textContent=codes[l-3]+' • '+secs+'s'
   drill.raw($('gWord'),it.q).textContent=it.q
   let over=false
   const pick=(o,b)=>{
    if(over)return;over=true;stop()
    const ok=o===it.a;answer(ok,it.key,o||'')
    for(const x of box.children){x.disabled=true;if(x.textContent===it.a)x.className='yes'}
    if(ok){score++;$('gScore').textContent=score;flash(true,score%6?'صحيح':'صعدت مستوى!')}
    else{b&&(b.className='no');left--;lives(left);missed.push([it.q,it.a]);flash(false,it.q+' = '+it.a)}
    setTimeout(()=>{if(box.isConnected)show()},ok?350:1700)
   }
   for(const o of shuffle(it.opts)){const b=action(o,()=>pick(o,b),'',box);drill.raw(b,o)}
   stop=drill.countdown(Date.now()+secs*1000,tick,()=>pick(null))
   drill.setKeys(e=>{if(/^[1-4]$/.test(e.key))box.children[e.key-1]?.click()})
  }
  show()
 }
 function fake(g){det.select({n:20,title:g.icon+' '+g.title,exit:()=>open(g.id),done:(right,n,missed)=>finish(g,0,right,missed)})}
 function question(i){
  const [w,a]=pairs[i],others=shuffle(pairs.filter((p,k)=>k!==i&&!near.some(g=>g.includes(a)&&g.includes(p[1])))).slice(0,3).map(p=>p[1])
  return {key:'y:'+i,kind:'choice',ask:'ما أقرب مرادف؟',q:w,opts:[a,...others],a}
 }
 function synonym(g){
  drill.run({title:g.icon+' '+g.title,items:shuffle(pairs.map((_,i)=>i)).slice(0,15).map(question),each:8,exit:()=>open(g.id),
   done:(marks,items)=>finish(g,0,marks.filter(Boolean).length,items.filter((_,k)=>!marks[k]).map(i=>[i.q,i.a]))})
 }
 return {home,open,item:key=>pairs[key.split(':')[1]]&&question(+key.split(':')[1]),tally,golds:()=>defs.filter(g=>top(g)===3).length,strong:()=>defs.filter(g=>top(g)>=2).length,total:defs.length,synonyms:pairs}
})()
