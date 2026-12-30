// The question bank is a separate file, built from the folder bank/, so the pages of the section open at once.
// Items are known by their position, so what a learner has done is kept as one bit for each item.
const bankX={photos:[],tests:[],audio:{},small:[]}
const shelf=(()=>{
 const {node}=drill,lists={reading:'reading',listening:'listening',cloze:'cloze',dictation:'dictation',photo:'photos',talkphoto:'photos',writing:'writing',speak:'speaking',talk:'talk',wsample:'samples',ssample:'samples'}
 const pool={blanks:'blanks',cloze:'cloze',dictation:'dictation',reading:'reading',listening:'listening',photo:'photo',talkphoto:'photo',writing:'writing',speak:'speak',talk:'talk',wsample:'sample',ssample:'sample'}
 const held={};let ready=false
 // Items of a numbered test that the learner has not taken yet are kept back in ordinary practice.
 const holds={n:'reading',e:'reading',p:'listening',s:'listening',c:'cloze',ph:'photo',w:'writing',sp:'speak',t:'talk',ws:'sample',ss:'sample'}
 const load=()=>det.load().then(b=>{
  if(ready)return
  Object.assign(bankX,b.bank,{tests:b.tests,audio:b.audio,small:b.small,art:b.art});ready=true
  b.tests.forEach((t,n)=>{for(const k in holds)for(const i of [t[k]].flat())(held[holds[k]]??=new Map()).set(i,n)})
 })
 function need(run){
  if(ready)return run()
  page('الاستعداد لاختبار Duolingo','<p role="status">جارٍ تحميل الأسئلة…</p>')
  load().then(run,()=>{page('الاستعداد لاختبار Duolingo','<p>لم نتمكن من تحميل الأسئلة. تأكد من الاتصال بالإنترنت ثم حاول مرة أخرى.</p>');action('إعادة المحاولة',()=>need(run),'primary');action('رجوع',()=>go('/det/'),'muted')})
 }
 const row=id=>plus.read().me['done'+id]||''
 const isDone=(id,i)=>!!(parseInt(row(id)[i>>2]||'0',16)>>(i&3)&1)
 const size=id=>counts[pool[id]||id]||0
 // The first pictures are drawings. They only appear when a photograph cannot be loaded.
 const base=id=>pool[id]==='photo'?counts.drawn:0
 const done=id=>{const all=row(id);let n=0;for(let i=base(id);i<all.length*4;i++)if(parseInt(all[i>>2],16)>>(i&3)&1)n++;return Math.min(n,size(id))}
 const tick=(id,list)=>{if(list?.length)plus.edit(p=>{const a=[...(p.me['done'+id]||'')];for(const i of list){while(a.length<=i>>2)a.push('0');a[i>>2]=(parseInt(a[i>>2],16)|1<<(i&3)).toString(16)}p.me['done'+id]=a.join('')})}
 const form=n=>plus.read().me['form'+(n+1)]
 const kept=(kind,i)=>{const n=held[kind]?.get(i);return n!=null&&!form(n)?n+1:0}
 // The next numbered test: the first one not taken yet, and later the one with the lowest score.
 const next=()=>{const all=Array.from({length:counts.tests},(_,n)=>form(n)?.best??-1),open=all.indexOf(-1);return open>=0?open:all.indexOf(Math.min(...all))}
 const list=id=>bankX[lists[id]]||[]
 const level=(id,i)=>{const x=list(id)[i];return x==null?0:id==='reading'?x.level:id==='cloze'?x[2]:id==='listening'?{professor:4,student:3,staff:2}[x.who]:0}
 return {need,load,isDone,size,base,done,tick,form,kept,next,list,level,pool,ready:()=>ready}
})()
// Recorded sentences. Each one is fetched whole, because the offline copy cannot answer requests for a part of a file.
const tape=(()=>{
 const el=new Audio(),store=new Map();let turn=0,woken=false,halt=null
 // Phones allow sound that starts later only from a player that a touch has started once.
 // It must not touch the player while a sentence that began by itself is running.
 const wake=()=>{if(woken||!el.paused)return;woken=true;el.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';el.play().catch(()=>{})}
 for(const t of ['touchend','click','keydown'])document.addEventListener(t,wake,{once:true,capture:true})
 const has=file=>!!(file&&bankX.audio[file])
 function get(file){
  if(!store.has(file)){
   const p=fetch('/audio/'+file+'.mp3?v='+bankX.audio[file]).then(r=>{if(!r.ok)throw Error('audio');return r.blob()}).then(b=>b)
   p.catch(()=>{if(store.get(file)===p)store.delete(file)});store.set(file,p)
   while(store.size>32)store.delete(store.keys().next().value)
  }
  return store.get(file)
 }
 let activeURL=null
 const release=()=>{if(activeURL){URL.revokeObjectURL(activeURL);activeURL=null}}
 const stop=()=>{turn++;el.onended=el.onerror=null;try{el.pause()}catch{}release();const cut=halt;halt=null;cut?.()}
 // end runs once when the sentence is over, fail once when it cannot be played here, cut when something stops it.
 function play(file,rate,end,fail,cut){
  stop();narrator.stop();const mine=turn,only=fn=>()=>{if(mine===turn){turn++;halt=null;clearTimeout(late);release();fn()}},bad=only(fail),late=setTimeout(bad,7000)
  halt=()=>{clearTimeout(late);cut?.()}
  get(file).then(blob=>{
   if(mine!==turn)return clearTimeout(late)
   release();activeURL=URL.createObjectURL(blob)
   el.onended=only(end);el.onerror=bad;el.src=activeURL;el.playbackRate=rate;el.preservesPitch=true
   return el.play().then(()=>{woken=true;clearTimeout(late)})
  }).catch(bad)
 }
 return {has,play,stop,warm:files=>files.filter(has).forEach(f=>get(f).catch(()=>{}))}
})()
