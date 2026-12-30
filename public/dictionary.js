// Pages of the word types section (/words/) and of the cards (/cards/). Loaded only there.
const {node,raw}=drill,lists=kinds.lists()
const speakerIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.4 18.4a9 9 0 0 0 0-12.8"/></svg>'
const types={
 v:['الأفعال','تدلّ على عمل أو حالة','اختبرها: هل تستطيع أن تضع قبلها I أو to؟ مثل I create وto create.','يتغيّر شكل الفعل مع الزمن: create ثم created ثم creating.','كل الأفعال'],
 n:['الأسماء','أشخاص وأشياء وأماكن وأفكار','اختبرها: هل تستطيع أن تضع قبلها a أو the أو my؟ مثل the creation.','أغلب الأسماء لها جمع، وبعضها لا يُعدّ مثل water وadvice.','كل الأسماء'],
 a:['الصفات','تصف الاسم','اختبرها: هل تستطيع أن تضعها بعد very وقبل الاسم؟ مثل a very creative idea.','لا جمع للصفة في الإنكليزية: نقول big house وbig houses.','كل الصفات'],
 r:['الظروف','تصف الفعل أو الصفة أو الجملة','اختبرها: هل تجيب عن السؤال كيف أو متى أو أين أو كم مرّة؟','أغلبها صفة أضيف لها ly مثل slowly، وبعضها بلا ly مثل always وsoon.','كل الظروف'],
 x:['أدوات وأعداد','حروف جر وربط وأعداد','كلمات قصيرة تربط أجزاء الجملة، مثل because وwith وafter.','عددها قليل وتتكرّر في كل جملة، لذلك احفظها أولاً.','كل الأدوات والأعداد']
}
const badge={v:kinds.names.v,n:kinds.names.n,a:kinds.names.a,r:kinds.names.r,x:'أداة أو عدد'}
const topics=[
 {id:'types',icon:'🧩',title:'ما نوع الكلمة؟',text:'فعل أم اسم أم صفة أم ظرف',rules:['انظر إلى نهاية الكلمة أولاً، فكثير من النهايات خاصّ بنوع واحد.','بعض الكلمات تأتي بأكثر من نوع، لكن هذا التمرين يسأل فقط عن الكلمات الواضحة.']},
 {id:'sentences',icon:'✍️',title:'النوع المناسب في الجملة',text:'أكمل الفراغ بالفعل أو الاسم أو الصفة أو الظرف',rules:Object.values(kinds.reasons)},
 {id:'families',icon:'🌳',title:'عائلات الكلمات',text:'من create إلى creation وcreative وcreatively',rules:['تعلّم الكلمة مع عائلتها، فتحفظ أربع كلمات بجهد كلمة واحدة.','هذا مهمّ في اختبار Duolingo، لأن المعنى نفسه يتكرّر بأنواع مختلفة.']},
 {id:'irregular',icon:'⚡',title:'الأفعال الشاذّة',text:'الماضي والتصريف الثالث',rules:['الفعل العادي يأخذ ed في الماضي، أما هذه الأفعال فلها صيغ خاصة.','نستخدم الماضي مع وقت انتهى: I went yesterday.','نستخدم التصريف الثالث بعد have وhas وفي المبني للمجهول: I have gone.','القائمة مرتّبة من الأكثر استعمالاً، فابدأ من أولها.']},
 {id:'plurals',icon:'👥',title:'الجموع الخاصّة',text:'جمع لا تكفيه إضافة s',rules:Object.values({i:'أسماء شاذّة: man ثم men، وchild ثم children.',y:'حرف ساكن قبل y: city ثم cities.',f:'النهاية f أو fe: knife ثم knives.',s:'النهاية s أو x أو ch أو sh: box ثم boxes.',l:'أسماء من اللاتينية واليونانية: crisis ثم crises.'})},
 {id:'degrees',icon:'📏',title:'المقارنة والتفضيل',text:'من big إلى bigger وthe biggest',rules:['نقارن بين اثنين بـ er أو more، ثم نضع than: She is taller than me.','نفضّل واحداً على الكل بـ est أو most، وقبلها the: the tallest girl.','لا نجمع بين الطريقتين، فعبارة more taller خطأ.']},
 {id:'countable',icon:'🔢',title:'المعدود وغير المعدود',text:'متى نقول many ومتى نقول much',rules:['المعدود له مفرد وجمع: a chair ثم two chairs، ونسأل عنه بـ How many.','غير المعدود لا يُجمع ولا يأتي قبله a، ونسأل عنه بـ How much.','لنعدّ غير المعدود نضيف كلمة قبله: a piece of advice.']},
 {id:'opposites',icon:'↔️',title:'الأضداد',text:'كلمات متعاكسة من النوع نفسه',rules:['حفظ الكلمة مع عكسها أسهل من حفظ كل كلمة وحدها.','بعض الأضداد تُصنع ببادئة مثل un وin وim وil وdis.']}
]
const link=q=>'/words/'+(q?'?'+new URLSearchParams(q):'')
// Every word of the site once, with its type.
const words=codes.flatMap((c,k)=>data[k+3].map((r,i)=>({w:r[0],ar:r[1],l:k+3,i,t:kinds.type(k+3,i)})))
const byWord=new Map(words.map(x=>[x.w.toLowerCase(),x]))
const pair=(w,ar)=>{const box=node('span','pairWord');box.append(raw(node('b','',w),w),raw(node('small','',ar),ar));return box}
const tag=t=>node('span','kind k-'+t,badge[t])
function hearing(text){
 const b=node('button','hearOne');b.type='button';b.innerHTML=speakerIcon;b.setAttribute('aria-label','اسمع النطق')
 b.onclick=()=>narrator.speak(text,()=>plus.toast('الصوت غير متاح على هذا الجهاز'))
 return b
}
// Letters that people write in more than one way are searched as one.
const same={أ:1575,إ:1575,آ:1575,ى:1610,ة:1607}
const simple=t=>t.toLowerCase().replace(/[\u064b-\u0652\u0670\u0640]/g,'').replace(/[أإآىة]/g,c=>String.fromCharCode(same[c])).trim()
const bare=t=>simple(t).split(/\s+/).map(w=>w.length>4?w.replace(/^ال/,''):w).join(' ')
// Exact words first, then words that start with the text, then the rest.
function search(text,pool=words){
 const latin=/[a-z]/i.test(text),q=latin?simple(text):bare(text)
 if(!q)return []
 const rank=x=>{const t=latin?x.w.toLowerCase():bare(x.ar);return t===q?0:t.startsWith(q)?1:(' '+t).includes(' '+q)?2:latin&&q.length<3?9:t.includes(q)?3:9}
 return pool.map(x=>[rank(x),x]).filter(r=>r[0]<9).sort((a,b)=>a[0]-b[0]).map(r=>r[1])
}
function rows(host,list,size=40){
 let n=0
 const before=stepper.kept('rows')||0
 const mine=new Set(cards.list().map(c=>c.key)),box=node('div','wordRows');host.replaceChildren(box)
 if(!list.length){box.append(node('p','note','لا توجد كلمة بهذا الشكل. جرّب كتابة أقصر.'));return}
 const more=action('أظهر المزيد',()=>show(),'',host)
 function show(){
  for(const x of list.slice(n,n+size)){
   const row=node('div','wordRow'),a=node('a');a.href=link({word:x.w});a.append(pair(x.w,x.ar))
   const level=node('span','level',codes[x.l-3]);row.append(cards.star(x.l,x.i,{on:mine.has('c:'+x.l+':'+x.i)}),a,tag(x.t),level,hearing(x.w));box.append(row)
  }
  n+=size;stepper.keep('rows',n);more.hidden=n>=list.length;more.textContent='أظهر المزيد • '+Math.max(0,list.length-n)
 }
 do show();while(n<before&&n<list.length)
}
const bits=id=>plus.read().me['donek'+id]||''
const count=id=>[...bits(id)].reduce((n,c)=>n+[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4][parseInt(c,16)||0],0)
const known=(id,i)=>!!((parseInt(bits(id)[i>>2],16)||0)&1<<(i&3))
const total=id=>id==='families'?lists.families.filter(f=>kinds.targets(f).length).length:lists[id].length
const bestType=l=>plus.read().games['kinds'+l]?.best||0
const state=id=>id==='types'?[codes.filter((c,k)=>bestType(k+3)>=10).length,codes.length]:[count(id),total(id)]

function home(){
 stepper.root()
 if(params.has('word'))return word(params.get('word'))
 if(params.has('type'))return browse(params.get('type'))
 if(params.has('topic'))return topic(params.get('topic'))
 page('أنواع الكلمات','<p>كل كلمات الموقع مرتّبة حسب نوعها، مع تصريف الأفعال والجموع والأضداد وعائلات الكلمات. ابحث عن أي كلمة أو اختر قسماً.</p><input id="find" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40"><div id="found" aria-live="polite"></div><div id="shelves"><div class="grid types"></div><h3 class="levelHead">جداول وتمارين</h3><div class="grid topicCards"></div><div id="acts"></div></div>')
 const input=$('find');input.placeholder='ابحث بالإنكليزي أو بالعربي';input.setAttribute('aria-label','ابحث بالإنكليزي أو بالعربي');input.dir='auto'
 const run=()=>{
  const q=input.value.trim();$('shelves').hidden=!!q
  if(q)rows($('found'),search(q),20);else $('found').replaceChildren()
  history.replaceState(history.state,'',q?link({q}):link())
 }
 input.oninput=run
 for(const [t,[title,text]] of Object.entries(types)){
  const a=node('a','typeCard k-'+t);a.href=link({type:t});a.append(node('b','',title),node('span','',text),node('small','',words.filter(x=>x.t===t).length+' كلمة'));lab.querySelector('.types').append(a)
 }
 for(const t of topics){
  const [n,all]=state(t.id),a=node('a',n>=all?'passed':''),bar=node('progress');a.href=link({topic:t.id})
  bar.max=all;bar.value=n;bar.setAttribute('aria-label',t.title)
  a.append(node('b','',t.icon+' '+t.title),node('span','',t.text),bar,node('small','',n+' / '+all));lab.querySelector('.topicCards').append(a)
 }
 const due=cards.due().length
 action(due?'🃏 بطاقات الحفظ • '+due:'🃏 بطاقات الحفظ',()=>go('/cards/'),'primary',$('acts'))
 if(params.get('q')){input.value=params.get('q');run()}
}

function browse(t){
 stepper.root()
 if(!types[t])return stepper.swap(link())
 const [title,,test,rule]=types[t]
 page(title,'<ul class="rules"></ul><div id="kinds"></div><input id="find" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40"><div id="acts"></div><div id="found"></div>')
 for(const r of [test,rule])lab.querySelector('.rules').append(node('li','',r))
 const input=$('find');input.placeholder='ابحث في هذه القائمة';input.setAttribute('aria-label','ابحث في هذه القائمة');input.dir='auto';input.value=stepper.kept('find')||''
 const mine=words.filter(x=>x.t===t)
 let level=codes.indexOf(params.get('level'))
 const now=()=>{const list=mine.filter(x=>level<0||x.l===level+3);return input.value.trim()?search(input.value,list):list}
 function show(){
  $('kinds').replaceChildren()
  const pick=(name,k)=>{const n=mine.filter(x=>k<0||x.l===k+3).length;if(n)action(name+' '+n,()=>{level=k;show()},level===k?'primary':'',$('kinds')).setAttribute('aria-pressed',String(level===k))}
  pick('الكل',-1);codes.forEach((c,k)=>pick(c,k))
  history.replaceState(history.state,'',link(level<0?{type:t}:{type:t,level:codes[level]}))
  rows($('found'),now())
 }
 input.oninput=()=>{stepper.keep('find',input.value);rows($('found'),now())}
 // Meanings are practised with the same keys as the word rounds, so mistakes land in the same list.
 action('تدرّب على معاني هذه القائمة • ١٠',()=>{
  const list=now(),pool=list.length?list:mine
  meanings(title,shuffle(pool).slice(0,10),()=>browse(t))
 },'primary',$('acts'))
 action('كل الأنواع',()=>stepper.up(link()),'muted')
 show()
}
function meanings(title,list,back){
 drill.run({title,items:list.map((x,k)=>mistakes.word(x.l,x.i,k%3===2?1:0)),exit:back,done:(marks,items)=>{
  drill.result(title,marks,items,'أخطاؤك محفوظة في قسم الأخطاء.');plus.event('kinds')
  action('القائمة',back,'primary')
 }})
}

// A word that links to its own page, when it has one.
function toWord(v,ar,here){
 if(!byWord.has(v.toLowerCase())||v===here)return pair(v,ar)
 const a=node('a');a.href=link({word:v});a.append(pair(v,ar));return a
}
function relatives(family,host,here){
 family.forEach((c,k)=>c.forEach(([w,ar])=>{const cell=node('div','cell k-'+'vnar'[k]);cell.append(node('small','',badge['vnar'[k]]),toWord(w,ar,here));host.append(cell)}))
 return host
}
// Shows a long list in parts, so a phone never has to draw all of it at once.
function steps(host,list,draw,size=20){
 let n=0
 const before=stepper.kept('rows')||0,box=node('div');host.append(box)
 const more=action('أظهر المزيد',()=>show(),'',host)
 function show(){for(const x of list.slice(n,n+size))box.append(draw(x));n+=size;stepper.keep('rows',n);more.hidden=n>=list.length;more.textContent='أظهر المزيد • '+Math.max(0,list.length-n)}
 do show();while(n<before&&n<list.length)
}

// One word: its forms, family, opposite and an example.
function word(text){
 const x=byWord.get(text.toLowerCase())
 if(!x){page('بطاقة الكلمة','<p>هذه الكلمة ليست في قاموس الموقع.</p>');action('كل الأنواع',()=>stepper.up(link()),'primary');return}
 page('بطاقة الكلمة','<div class="wordHead"></div><div class="wordParts"></div><div id="acts"></div>')
 const head=lab.querySelector('.wordHead'),box=lab.querySelector('.wordParts'),w=x.w,low=w.toLowerCase()
 const line=node('p','wordTags');line.append(tag(x.t),node('span','level',codes[x.l-3]))
 const tools=node('div','wordTools');tools.append(drill.speaker(w),cards.star(x.l,x.i,{label:true}))
 head.append(raw(node('h2','',w),w),raw(node('p','meaning',x.ar),x.ar),line,tools)
 const part=(title,cls='')=>{const d=node('section','part '+cls);d.append(node('h3','',title));box.append(d);return d}
 const cells=(host,list)=>{const g=node('div','cells');for(const [k,v] of list){const c=node('div','cell');c.append(node('small','',k),v instanceof Node?v:raw(node('b','',v),v));g.append(c)}host.append(g)}
 const go1=(v,ar)=>toWord(v,ar,low)
 if(x.t==='v'&&low!=='can'){
  const odd=lists.irregular.find(r=>r[0]===low&&r[3]===x.ar)||lists.irregular.find(r=>r[0]===low&&low!=='lie'),past=odd?odd[1]:inflect.past(low),done=odd?odd[2]:past
  const d=part(odd?'تصريف الفعل • فعل شاذّ':'تصريف الفعل');cells(d,[['مع he وshe وit',inflect.third(low)],['الماضي',past.replace('/',' / ')],['التصريف الثالث',done.replace('/',' / ')],['صيغة ing',inflect.ing(low)]])
 }
 if(x.t==='n'){
  const odd=lists.plurals.find(r=>r[0]===low),count=lists.countable.find(r=>r[0]===low)
  if(count?.[1])cells(part('الجمع'),[['غير معدود',count[1]]])
  else if(odd||count||x.l<6&&!lists.single.includes(w))cells(part('الجمع'),[['واحد',w],['أكثر من واحد',(odd?odd[1]:inflect.plural(w)).replace('/',' / ')]])
 }
 const grade=(x.t==='a'||x.t==='x')&&lists.degrees.find(r=>r[0]===low)
 if(grade)cells(part('المقارنة والتفضيل'),[['بين اثنين',grade[1].replace('/',' / ')+' than'],['الأكثر','the '+grade[2].replace('/',' / ')]])
 const family=lists.families.find(f=>f['vnar'.indexOf(x.t)]?.some(m=>m[0]===low))
 if(family){
  part('عائلة الكلمة').append(relatives(family,node('div','cells'),low))
 }
 const against=lists.opposites.filter(r=>r[0]===x.t&&(r[1]===low&&r[2]===x.ar||r[3]===low&&r[4]===x.ar)).map(r=>r[1]===low?[r[3],r[4]]:[r[1],r[2]])
 const near=games.synonyms.flatMap(([a,b])=>a===low?[b]:b===low?[a]:[])
 if(against.length||near.length){
  const d=part('عكسها وما يشبهها'),g=node('div','cells')
  for(const [title,list] of [['العكس',against],['قريبة في المعنى',near.slice(0,2).map(v=>[v,byWord.get(v)?.ar||''])]])for(const [v,ar] of list){const c=node('div','cell');c.append(node('small','',title),go1(v,ar));g.append(c)}
  d.append(g)
 }
 example(x).then(found=>{
  if(!found||!box.isConnected)return
  const [en,ar]=found,d=part('مثال','sample'),i=en.toLowerCase().search(new RegExp('\\b'+low+'\\b')),p=raw(node('p',''),en),m=node('mark','',en.slice(i,i+w.length))
  p.append(en.slice(0,i),m,en.slice(i+w.length));const t=node('p','',ar);t.dir='rtl';t.dataset.translation='';d.append(p,t,drill.speaker(en))
 }).catch(()=>{})
 action(types[x.t][4],()=>go(link({type:x.t})),'',$('acts'))
 action('ابحث عن كلمة أخرى',()=>go(link()),'muted',$('acts'))
}
// Words of the first release have no sentence of their own, so another word's sentence that uses them is shown.
async function example(x){
 const k=x.l-3,first=originalSizes[k]
 if(x.i>=first)return (await examplesFor(k))[x.i-first]
 const at=lists.seen[k][x.i]
 if(!at)return
 const [from,row]=at.split(':');return (await examplesFor(+from))[row]
}

function topic(id){
 stepper.root()
 const t=topics.find(t=>t.id===id)
 if(!t)return stepper.swap(link())
 page(t.icon+' '+t.title,'<div class="course" dir="ltr"></div><ul class="rules"></ul><div id="acts"></div><div id="table"></div>')
 const [n,all]=state(id),bar=node('progress');bar.max=all;bar.value=n;bar.setAttribute('aria-label',t.title);lab.querySelector('.course').append(bar,n+' / '+all)
 for(const r of t.rules)lab.querySelector('.rules').append(node('li','',r))
 const host=$('table'),table=(heads,list)=>{
  const wrap=node('div','tableWrap'),el=node('table'),h=node('tr');for(const x of heads)h.append(node('th','',x));el.append(h)
  for(const cells of list){const r=node('tr');for(const c of cells){const d=node('td');if(c instanceof Node)d.append(c);else d.append(raw(node('span','',c),c));r.append(d)}el.append(r)}
  wrap.append(el);host.append(wrap)
 }
 if(id==='types'){
  codes.forEach((c,k)=>{const b=action(c,()=>sorting(k+3),bestType(k+3)>=10?'passed':'',$('acts'));if(bestType(k+3))b.append(node('small','',' '+bestType(k+3)+'/12'))})
  $('acts').classList.add('levels')
  host.append(node('h3','','نهايات تكشف نوع الكلمة'))
  table(['النهاية','النوع','أمثلة'],lists.endings.map(([k,end,list])=>{const g=node('div','samples');for(const [w,ar] of list)g.append(pair(w,ar));return [end,tag(k),g]}))
 }else action('ابدأ التمرين • ١٠',()=>practice(id),'primary',$('acts'))
 // This one has a long list of rules, so the button comes before them.
 if(id==='sentences')host.append(lab.querySelector('.rules'))
 const slash=w=>w.replaceAll('/',' / '),tick=(i,w,ar)=>{const s=pair(w,ar);if(known(id,i))s.classList.add('kept');return s}
 if(id==='irregular')table(['الفعل','الماضي','التصريف الثالث',''],lists.irregular.map(([w,a,b,ar],i)=>[tick(i,w,ar),slash(a),slash(b),hearing([w,a,b].map(v=>v.replace('/',' or ')).join(', '))]))
 if(id==='plurals')table(['المفرد','الجمع',''],lists.plurals.map(([w,m,,ar],i)=>[tick(i,w,ar),slash(m),hearing(w+', '+m.replace('/',' or '))]))
 if(id==='degrees')table(['الصفة','بين اثنين','الأكثر'],lists.degrees.map(([w,a,b,,ar],i)=>[tick(i,w,ar),slash(a),slash(b)]))
 if(id==='countable')for(const [title,test] of [['غير معدود',r=>r[1]],['معدود',r=>!r[1]]]){host.append(node('h3','',title));table(['الاسم',test([0,1])?'كيف نعدّه':'الجمع'],lists.countable.flatMap((r,i)=>test(r)?[[tick(i,r[0],r[2]),r[1]||kinds.plural(r[0])]]:[]))}
 if(id==='opposites')for(const k of ['a','v','n']){host.append(node('h3','',types[k][0]));table(['الكلمة','العكس'],lists.opposites.flatMap(([t,a,aAr,b,bAr],i)=>t===k?[[pair(a,aAr),pair(b,bAr)]]:[]))}
 if(id==='families')steps(host,lists.families,f=>relatives(f,node('div','cells family')))
 action('كل الأقسام',()=>stepper.up(link()),'muted')
}
// Rounds go through the list from its start: first what was never answered right, then the rest.
function practice(id){
 const t=topics.find(t=>t.id===id),all=lists[id].flatMap((r,i)=>id!=='families'||kinds.targets(r).length?[i]:[])
 const fresh=all.filter(i=>!known(id,i)),chosen=shuffle(fresh.slice(0,20)).slice(0,10)
 chosen.push(...shuffle(all.filter(i=>known(id,i))).slice(0,10-chosen.length))
 const items=shuffle(chosen).map((i,n)=>{
  const v=id==='families'?shuffle(kinds.targets(lists.families[i]))[0]:id==='irregular'?n%4:id==='degrees'||id==='opposites'?n%2:0
  return kinds.item('k:'+id+':'+i+':'+v)
 })
 let won=0
 drill.run({title:t.icon+' '+t.title,items,exit:()=>topic(id),
  answer:(it,ok)=>{
   const i=+it.key.split(':')[2]
   if(!ok||known(id,i))return
   won++;plus.edit(p=>{const a=[...(p.me['donek'+id]||'')];while(a.length<=i>>2)a.push('0');a[i>>2]=((parseInt(a[i>>2],16)||0)|1<<(i&3)).toString(16);p.me['donek'+id]=a.join('')})
  },
  done:(marks,list)=>{
   const [n,sum]=state(id)
   drill.result(t.icon+' '+t.title,marks,list,n>=sum?'أكملت هذا القسم كله. أعده بعد أيام حتى يثبت.':'أتقنت '+n+' من '+sum+'. الجولة القادمة تكمل من حيث وصلت.')
   if(won)plus.gain(won*2,'كلمات جديدة أتقنتها');plus.event('kinds')
   action('جولة جديدة',()=>practice(id),'primary');action('الجدول والشرح',()=>topic(id));action('كل الأقسام',()=>stepper.up(link()),'muted')
  }})
}
function sorting(l){
 const pool=data[l].map((r,i)=>i).filter(i=>kinds.sure(l,i)),of=t=>shuffle(pool.filter(i=>kinds.type(l,i)===t))
 const items=shuffle(['v','n','a','r'].flatMap(t=>of(t).slice(0,3))).map(i=>kinds.item('k:types:'+l+':'+i)),title='🧩 '+codes[l-3]
 drill.run({title,items,exit:()=>topic('types'),done:(marks,list)=>{
  const n=marks.filter(Boolean).length,old=bestType(l)
  plus.edit(p=>{const r=p.games['kinds'+l]??={best:0,n:0};r.best=Math.max(r.best,n);r.n++})
  drill.result(title,marks,list,n>=10?'أتقنت هذا المستوى.':'تحتاج ١٠ من ١٢ لإتقان المستوى. راجع جدول النهايات ثم أعد المحاولة.')
  if(n>old)plus.gain((n-old)*3,'نتيجة أفضل');plus.event('kinds')
  if(n>=10&&l<8)action('المستوى التالي • '+codes[l-2],()=>sorting(l+1),'primary')
  action('أعد التمرين',()=>sorting(l),n<10?'primary':'');action('الجدول والشرح',()=>topic('types'),'muted')
 }})
}

// The cards that the player keeps, reviewed at growing intervals.
const row=c=>data[c.l][c.i]
let flip=false
function deck(){
 stepper.root()
 const all=cards.list(),due=cards.due()
 page('بطاقات الحفظ','<div class="grid three"><div class="metric"><b>'+all.length+'</b>بطاقاتي</div><div class="metric"><b>'+due.length+'</b>للمراجعة اليوم</div><div class="metric"><b>'+all.filter(c=>c.step>=cards.done).length+'</b>ثبتت في الذاكرة</div></div><p>احفظ أي كلمة بالنجمة ☆، ثم راجعها هنا. كل مرّة تتذكّرها تعود إليك بعد مدّة أطول: يوم، ثم ٣ أيام، ثم أسبوع، ثم أسبوعان، حتى تثبت في ذاكرتك.</p><div id="acts"></div><h3 class="levelHead">أضف كلمات</h3><div id="kinds"></div><div id="found"></div>')
 if(due.length){
  action('راجع الآن • '+Math.min(20,due.length),()=>review(due),'primary',$('acts'))
  const side=action('',()=>{flip=!flip;label()},'',$('acts')),label=()=>{side.textContent=flip?'الوجه: عربي':'الوجه: إنكليزي'};label()
 }else if(all.length){
  const next=Math.min(...all.map(c=>c.due))-day()
  $('acts').append(node('p','note',next===1?'أنهيت مراجعة اليوم. المراجعة القادمة غداً.':'أنهيت مراجعة اليوم. المراجعة القادمة بعد '+next+' أيام.'))
 }
 const put=(list,text)=>{const n=cards.add(list);plus.toast(n?'أضيفت '+n+' بطاقات':text);deck()}
 const mine=new Set(all.map(c=>c.key))
 codes.forEach((c,k)=>action('١٠ من '+c,()=>put(data[k+3].map((r,i)=>[k+3,i]).filter(([l,i])=>!mine.has('c:'+l+':'+i)).slice(0,10),'أضفت كل كلمات هذا المستوى'),'',$('kinds')))
 const wrong=Object.keys(plus.read().miss).map(k=>/^w:([3-8]):(\d+)$/.exec(k)).filter(Boolean).map(m=>[+m[1],+m[2]]).filter(([l,i])=>data[l]?.[i]&&!mine.has('c:'+l+':'+i))
 if(wrong.length)action('كلمات أخطائي '+wrong.length,()=>put(wrong,'وصلت إلى الحدّ الأعلى للبطاقات'),'',$('kinds'))
 action('اختر من القاموس',()=>go(link()),'',$('kinds'))
 if(all.length)rows($('found'),all.sort((a,b)=>a.due-b.due).map(c=>words.find(x=>x.l===c.l&&x.i===c.i)),30)
}
function review(due){
 stepper.open('task',deck)
 const queue=shuffle(due).sort((a,b)=>a.due-b.due).slice(0,20),all=queue.length,seen=new Set()
 let right=0,first=0
 const show=()=>{
  if(!queue.length){
   drill.setKeys(null);page('بطاقات الحفظ','<div class="grade" dir="ltr">'+first+' / '+all+'</div><p></p><div id="acts"></div>')
   lab.querySelector('p').textContent=first===all?'تذكّرت كل البطاقات من أول مرّة.':'البطاقات التي نسيتها رجعت إلى البداية، وستراها غداً.'
   const left=cards.due().length
   if(left)action('كمّل المراجعة • '+Math.min(20,left),()=>review(cards.due()),'primary',$('acts'))
   action('بطاقاتي',deck,left?'':'primary',$('acts'));return
  }
  const card=queue[0],[en,ar]=row(card)
  page('بطاقات الحفظ','<div class="drill"><div class="drillHead"><bdi>'+right+' / '+all+'</bdi><progress max="'+all+'" value="'+right+'"></progress></div><button class="flash" id="flash"></button><div class="choices two" id="cardBtns"></div></div>')
  const f=$('flash'),front=flip?ar:en;f.append(raw(node('b','',front),front),node('span','note','اضغط لترى المعنى'))
  const turn=()=>{
   if(f.classList.contains('open'))return
   const back=flip?en:ar;f.classList.add('open');f.lastChild.remove();f.append(raw(node('b','back',back),back),tag(kinds.type(card.l,card.i)));narrator.speak(en,()=>{})
   action('نسيتها',()=>say(false),'noBtn',$('cardBtns'));action('تذكّرتها',()=>say(true),'yesBtn',$('cardBtns'))
   example(words.find(x=>x.l===card.l&&x.i===card.i)).then(found=>{if(found&&f.isConnected)f.append(raw(node('small','',found[0]),found[0]))}).catch(()=>{})
  }
  const say=ok=>{
   queue.shift()
   const again=seen.has(card.key),next=ok&&again?cards.mark({...card,step:0},true):cards.mark(card,ok)
   if(ok){right++;if(!again)first++;plus.event('cards')}else{seen.add(card.key);queue.splice(Math.min(3,queue.length),0,next)}
   show()
  }
  f.onclick=turn
  drill.setKeys(e=>{if(e.key===' '||e.key==='Enter'){if(!f.classList.contains('open')){e.preventDefault();turn()}}else if(f.classList.contains('open')){if(e.key==='1')say(false);if(e.key==='2')say(true)}})
  if(!flip)narrator.speak(en,()=>{})
  action('خروج • تقدّمك محفوظ',()=>{drill.setKeys(null);deck()},'muted')
 }
 show()
}
return {home,deck}
