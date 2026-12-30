const grammar=(()=>{
 const asks={c:'اختر الكلمة المناسبة',t:'اكتب الكلمة الناقصة',o:'رتّب الكلمات لتكوّن الجملة',x:'اضغط على الكلمة الخاطئة'}
 const topics=grammarText.trim().split(/\n(?=# )/).map(block=>{
  const [head,...rows]=block.trim().split('\n'),[id,level,title,tag,...rules]=head.slice(2).split('|')
  const list=rows.map(r=>r.split('|')),examples=list.filter(r=>r[0]==='e').map(r=>[r[1],r[2]])
  const items=list.filter(r=>r[0]!=='e').map(([type,q,...r],i)=>{
   const it={key:'g:'+id+':'+i,ask:asks[type],q,note:r.at(-1)}
   if(type==='c')Object.assign(it,{kind:'choice',opts:r.slice(0,4),a:r[0]})
   if(type==='t'){const [a,...alts]=r[0].split('/');Object.assign(it,{kind:'type',a,alts})}
   if(type==='o'){const [a,...alts]=r[0].split('/');Object.assign(it,{kind:'order',a,alts})}
   if(type==='x')Object.assign(it,{kind:'spot',wrong:r[0],a:r[1],show:r[0]+' ← '+r[1]})
   return it
  })
  return {id,level,title,tag,rules,examples,items}
 })
 const best=id=>plus.read().grammar[id]?.best||0
 const item=key=>{const [,id,i]=key.split(':');return topics.find(t=>t.id===id)?.items[i]}
 const done=()=>topics.filter(t=>best(t.id)>=8).length
 function home(){
  stepper.root()
  const saved=plus.read().grammar
  page('قسم القواعد','<p>٢٤ قاعدة من A1 إلى C2، في كل واحدة شرح قصير وعشرة تمارين: اختيار وكتابة وترتيب كلمات واكتشاف الخطأ. تتقن القاعدة عند ٨ من ١٠.</p><div class="course" dir="ltr"><progress max="'+topics.length+'" value="'+done()+'"></progress>'+done()+'/'+topics.length+'</div><div id="topics"></div>')
  const host=$('topics')
  for(const code of codes){
   host.append(drill.node('h3','levelHead',code))
   const box=drill.node('div','grid');host.append(box)
   for(const t of topics.filter(t=>t.level===code)){
    const n=saved[t.id]?.best
    const b=action('',()=>go('/grammar/?topic='+t.id),n>=8?'passed':'',box)
    b.append(drill.node('b','',t.tag),t.title,drill.node('span','',n===undefined?'ابدأ':'أفضل نتيجة '+n+'/10'))
    b.firstChild.dir='ltr'
   }
   action('تحدّي '+code+' المختلط • ١٥ تمريناً',()=>mixed(code),'muted',host)
  }
 }
 function open(id){
  const t=topics.find(x=>x.id===id)
  if(!t)return home()
  stepper.root()
  page(t.title,'<div class="tag" dir="ltr">'+t.level+' • '+t.tag+'</div><ul class="rules"></ul><div class="examples"></div>')
  for(const r of t.rules)lab.querySelector('.rules').append(drill.node('li','',r))
  for(const [en,ar] of t.examples){
   const box=drill.node('div','prompt');box.append(drill.mark(drill.node('div','',en),en),drill.node('p','',ar),drill.speaker(en));lab.querySelector('.examples').append(box)
  }
  action('ابدأ التمارين • ١٠',()=>practice(t),'primary')
  action('كل القواعد',()=>stepper.up('/grammar/'),'muted')
 }
 function practice(t){
  drill.run({title:t.title,items:shuffle(t.items),exit:()=>open(t.id),done:(marks,items)=>{
   const n=marks.filter(Boolean).length,old=best(t.id)
   plus.edit(p=>{const r=p.grammar[t.id]??={best:0,n:0};r.best=Math.max(r.best,n);r.n++})
   drill.result(t.title,marks,items,n>=8?'أتقنت هذه القاعدة.':'تحتاج ٨ من ١٠ لإتقانها. أخطاؤك محفوظة في قسم الأخطاء.')
   if(n>old)plus.gain((n-old)*5,'نتيجة أفضل في القواعد')
   plus.event('grammar')
   const next=topics[topics.indexOf(t)+1]
   if(n>=8&&next)action('القاعدة التالية • '+next.title,()=>go('/grammar/?topic='+next.id),'primary')
   action('أعد التمارين',()=>practice(t),n<8?'primary':'')
   action('كل القواعد',()=>stepper.up('/grammar/'),'muted')
  }})
 }
 function mixed(code){
  const items=shuffle(topics.filter(t=>t.level===code).flatMap(t=>t.items)).slice(0,15)
  drill.run({title:'تحدّي '+code+' المختلط',items,each:40,exit:home,done:(marks,list)=>{
   const n=marks.filter(Boolean).length,id='mix'+code,old=plus.read().games[id]?.best||0
   plus.edit(p=>{const r=p.games[id]??={best:0,n:0};r.best=Math.max(r.best,n);r.n++})
   drill.result('تحدّي '+code,marks,list,n>=12?'نتيجة قوية تحت ضغط الوقت.':'أعد التحدّي بعد مراجعة القواعد التي أخطأت فيها.')
   if(n>old)plus.gain((n-old)*5,'نتيجة أفضل في التحدّي')
   plus.event('grammar')
   action('تحدٍّ جديد',()=>mixed(code),'primary');action('كل القواعد',()=>stepper.up('/grammar/'),'muted')
  }})
 }
 return {home,open,topics,item,best,done}
})()
