// Core of the exam section: progress, estimates and the word task. Other pages use it (home, games,
// certificates, profile), so it stays small. The tasks and lessons are in the exam bundle on /det/.
const det=(()=>{
 // id: official name, Arabic name, skill. The order follows the real test.
 const T={
  select:['Read and Select','اقرأ واختر','reading'],
  blanks:['Fill in the Blanks','أكمل الكلمة','reading'],
  cloze:['Read and Complete','أكمل النص','reading'],
  dictation:['Listen and Type','اسمع واكتب','listening'],
  reading:['Interactive Reading','القراءة التفاعلية','reading'],
  listening:['Interactive Listening','الاستماع التفاعلي','listening'],
  photo:['Write About the Photo','اكتب عن الصورة','writing'],
  writing:['Interactive Writing','الكتابة التفاعلية','writing'],
  talkphoto:['Speak About the Photo','تكلّم عن الصورة','speaking'],
  speak:['Read, Then Speak','اقرأ ثم تكلّم','speaking'],
  talk:['Interactive Speaking','المحادثة الشفهية','speaking'],
  wsample:['Writing Sample','عيّنة الكتابة','writing'],
  ssample:['Speaking Sample','عيّنة الكلام','speaking']
 }
 const ids=Object.keys(T),{countdown,clock}=drill
 const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0
 // Ability 0–1 to the 10–160 scale: .65 is about 100, .8 about 125 and .84 about 130.
 const scale=p=>Math.max(10,Math.min(160,Math.round((10+150*Math.pow(p,1.2))/5)*5))
 // Expected ability from marks of [difficulty, score 0–1, weight, chance of guessing]. Like the real test,
 // a right answer to a hard question says more than one to an easy question.
 function estimate(marks,start=.55){
  let best=-Infinity
  const grid=Array.from({length:50},(_,i)=>{
   const a=(i+1)/50
   let v=-((a-start)**2)/.18
   for(const [b,ok,w=1,g=0] of marks){const p=Math.min(.999,g+(1-g)/(1+Math.exp(-9*(a-b))));v+=w*(ok*Math.log(p)+(1-ok)*Math.log(1-p))}
   best=Math.max(best,v);return [a,v]
  })
  let top=0,sum=0
  for(const [a,v] of grid){const w=Math.exp(v-best);top+=a*w;sum+=w}
  return top/sum
 }
 const stats=id=>plus.read().skills[id]||{}
 const recent=id=>mean(stats(id).recent||[])
 const trained=n=>ids.filter(id=>(stats(id).n||0)>=n).length
 // 0 new, 1 bronze, 2 silver, 3 gold, 4 diamond
 function tier(id){
  const n=stats(id).n||0,p=recent(id)
  return !n?0:n>=5&&p>=.86?4:n>=3&&p>=.8?3:n>=2&&p>=.65?2:1
 }
 const tick=n=>{const c=$('drillClock');if(c){c.textContent=clock(n);c.classList.toggle('low',n<=10)}}
 const wordHard=[.28,.4,.54,.68,.82,.94]
 const real=l=>data[l+3].flatMap((r,i)=>/^[a-z]+$/.test(r[0])?[[r[0],'w:'+(l+3)+':'+i,r[1]]]:[])
 // Real word or not. With adapt, each answer sets the level of the next word.
 function select({n=15,title=T.select[1],exit,done,adapt,quiet,start=.5}){
  if(exit&&exit!==stepper.back)stepper.open('task',exit)
  const used=new Set(),marks=[],trail=[],missed=[]
  let i=0,right=0,combo=0,stop,now,row=0,last
  const take=pool=>{const list=pool.filter(x=>!used.has(x[0]));const x=list[Math.floor(Math.random()*list.length)];used.add(x[0]);return x}
  const fixed=adapt?null:(()=>{const pool=[2,3,4,5].flatMap(real),c=Math.round(n*(.45+Math.random()*.2));return shuffle([...shuffle(pool).slice(0,c),...shuffle(detData.fake).slice(0,n-c).map(w=>[w])])})()
  function choose(){
   if(fixed)return fixed[i]
   const at=marks.length?estimate(marks,start):start
   let isReal=Math.random()<.56
   if(row>=3)isReal=!last
   row=isReal===last?row+1:1;last=isReal
   if(isReal){const l=wordHard.reduce((a,b,k)=>Math.abs(b-at)<Math.abs(wordHard[a]-at)?k:a,0);return [...take(real(l)),wordHard[l],codes[l]]}
   const [list,b]=at<.45?[detData.easyFake,.38]:at<.72?[detData.fake,.62]:[detData.hardFake,.85]
   return [...take(list.map(w=>[w,undefined,undefined])),b,'مزيّفة']
  }
  page(title,'<div class="drill det"><div class="drillHead"><span id="step"></span><b id="combo"></b><b id="drillClock" dir="ltr"></b></div><div class="drillQ big" id="gWord" dir="ltr" lang="en"></div><p class="ask">هل هذه كلمة إنجليزية حقيقية؟</p><div class="choices two" id="gBtns"></div></div>')
  const say=v=>{
   stop();const [w,key,ar,b=.6,level]=now,ok=v===!!key
   logPlay(ok);marks.push([b,ok?1:0,1,.35]);trail.push([level||'',ok])
   if(ok){right++;combo++}else{combo=0;missed.push([w,ar||'كلمة مزيّفة'])}
   if(key){if(ok)plus.hit(key);else plus.miss(key,'')}
   if(!quiet){$('combo').textContent=combo>2?'🔥 '+combo:'';const q=$('gWord');q.classList.remove('hitOk','hitNo');void q.offsetWidth;q.classList.add(ok?'hitOk':'hitNo')}
   i++;next()
  }
  action('نعم، حقيقية',()=>say(true),'yesBtn',$('gBtns'));action('لا، مزيّفة',()=>say(false),'noBtn',$('gBtns'))
  if(exit)action('خروج',exit,'muted')
  function next(){
   if(i===n){drill.setKeys(null);return done(right,n,missed,{p:estimate(marks,start),trail})}
   now=choose();$('gWord').textContent=now[0];$('step').textContent=(i+1)+' من '+n
   stop=countdown(Date.now()+5000,tick,()=>say(null))
  }
  drill.setKeys(e=>{if(e.key==='ArrowRight')say(true);if(e.key==='ArrowLeft')say(false)})
  next()
 }
 // Fill the blank, as an ordinary question for the mistakes page.
 function item(key){
  const i=key.split(':')[1];if(!detData.blanks[i])return
  const [text,,ar]=detData.blanks[i],a=text.match(/\{(\w+)\}/)[1],cut=Math.max(1,Math.floor(a.length/2))
  return {key:'f:'+i,kind:'type',ask:'أكمل الكلمة الناقصة',q:text.replace(/\{\w+\}/,a.slice(0,cut)+' '+'_ '.repeat(a.length-cut).trim()),a,alts:[a.slice(cut)],note:a+' = '+ar}
 }
 function roadmap(){
  const p=plus.read(),good=ids.filter(id=>tier(id)>=3).length
  const vocab=[3,4,5,6,7].reduce((n,l)=>n+plus.passed(l),0),all=[3,4,5,6,7].reduce((n,l)=>n+data[l].length/10,0)
  return [
   ['المفردات من A1 إلى C1 • جولات بنتيجة ٨ فأكثر',vocab,all,'/levels/'],
   ['القواعد حتى C1 • قواعد أتقنتها',grammar.topics.filter(t=>t.level!=='C2'&&grammar.best(t.id)>=8).length,20,'/grammar/'],
   ['الألعاب • ميدالية فضّية فأعلى في كل لعبة',games.strong(),games.total,'/games/'],
   ['أنواع أسئلة الاختبار • ميدالية ذهبية في كل نوع',good,ids.length,'/det/?task=types'],
   ['اختباران كاملان بتقدير ١٣٠ فأكثر',Math.min(2,p.mocks.filter(m=>m.full&&m.score>=130).length),2,'/det/?task=mock']
  ]
 }
 const ready=()=>{const r=roadmap();return Math.floor(100*mean(r.map(([,n,g])=>n/g)))}
 // The larger question bank. Its sentences and invented words continue the short lists of this file, so the
 // positions in saved mistakes stay the same.
 let bankFile
 const load=()=>bankFile??=fetch('/bank.json').then(r=>{if(!r.ok)throw Error('bank');return r.json()}).then(b=>{
  detData.blanks.push(...b.blanks);detData.easyFake.push(...b.fakes.easy);detData.fake.push(...b.fakes.middle);detData.hardFake.push(...b.fakes.hard);return b
 }).catch(err=>{bankFile=null;throw err})
 const lacks=keys=>keys.some(k=>k.startsWith('f:')&&+k.slice(2)>=detData.blanks.length)
 function open(task){
  if(!window.whExam){
   page('الاستعداد لاختبار Duolingo','<p>لم يكتمل تحميل هذا القسم. تأكد من الاتصال بالإنترنت ثم حاول مرة أخرى.</p>')
   action('إعادة المحاولة',()=>location.reload(),'primary');return
  }
  window.whExam({$,lab,page,action,narrator,plus,drill,data,bank,codes,det,detData,logPlay,go,day,shuffle,players,awards,stepper,
   leave:fn=>{const old=stopMedia;stopMedia=()=>{fn();old()}}}).open(task)
 }
 return {T,ids,open,load,lacks,select,item,trained,total:ids.length,ready,roadmap,scale,mean,estimate,recent,stats,tier,tick,best:()=>Math.max(0,...plus.read().mocks.map(m=>m.score))}
})()
