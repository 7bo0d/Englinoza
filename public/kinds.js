// Word types and word forms: verbs, nouns, adjectives and adverbs. This part builds the questions, so the
// mistakes page can ask them again. The pages are in dictionary.js, and the lists come from kinds/ as kinds.json.
const kinds=(()=>{
 const names={v:'فعل',n:'اسم',a:'صفة',r:'ظرف'}
 // Why a type fits a sentence. The codes are used in kinds/sentences.txt.
 const reasons={
  n1:'بعد a وan وthe يأتي اسم، حتى لو سبقته صفة.',
  n2:'بعد my وyour وhis وher وأمثالها يأتي اسم.',
  n3:'بعد حرف الجر مثل of وto وwith يأتي اسم.',
  n4:'الكلمة هنا هي التي نتحدّث عنها في الجملة، أي الفاعل، والفاعل اسم.',
  n5:'الكلمة هنا هي الشيء الذي وقع عليه الفعل، أي المفعول به، فهي اسم.',
  n6:'بعد no وany وsome يأتي اسم.',
  a1:'الصفة تأتي قبل الاسم مباشرة وتصفه.',
  a2:'بعد is وare وwas وbe تأتي صفة تصف الفاعل.',
  a5:'الصفة المنتهية بـ ing تصف الشيء الذي يسبّب الشعور.',
  a6:'الصفة المنتهية بـ ed تصف شعور الشخص نفسه.',
  v1:'بعد to يأتي الفعل بصيغته الأصلية.',
  v2:'بعد can وwill وmust وshould يأتي الفعل بصيغته الأصلية.',
  v3:'الجملة تحتاج فعلاً بعد الفاعل.',
  v4:'بعد do وdoes وdid يأتي الفعل بصيغته الأصلية.',
  v5:'جملة الأمر تبدأ بالفعل بصيغته الأصلية.',
  r1:'الظرف يصف الفعل، ويجيب عن السؤال: كيف حدث؟',
  r2:'الظرف يأتي قبل الصفة ويبيّن درجتها.',
  r3:'الظرف في أول الجملة يصف الجملة كلها.'
 }
 const many={
  i:'هذا جمع شاذّ، ويُحفظ كما هو.',
  y:'إذا انتهى الاسم بحرف y وقبله حرف ساكن، تصبح النهاية ies.',
  f:'تتحوّل النهاية f أو fe إلى ves.',
  o:'بعض الأسماء المنتهية بحرف o تأخذ es.',
  s:'بعد s وx وch وsh نضيف es.',
  u:'لا يتغيّر هذا الاسم في الجمع.',
  l:'أصل الكلمة لاتيني أو يوناني، لذلك جمعها مختلف.',
  r:'هذا الاسم يأخذ s فقط، ولا يتبع التغييرات الأخرى.'
 }
 const degree={
  e:'الصفة القصيرة تأخذ er للمقارنة وest للتفضيل.',
  r:'الصفة المنتهية بحرف e تأخذ r وst فقط.',
  d:'نكرّر الحرف الأخير إذا سبقه حرف علّة واحد قصير.',
  y:'تتحوّل y إلى i ثم نضيف er أو est.',
  m:'الصفة الطويلة لا تتغيّر، ونضع قبلها more أو most.',
  i:'هذه صفة شاذّة، وصيغها تُحفظ كما هي.'
 }
 const pick={v:'اختر الفعل من هذه العائلة',n:'اختر الاسم من هذه العائلة',a:'اختر الصفة من هذه العائلة',r:'اختر الظرف من هذه العائلة'}
 let lists=null,file=null
 const load=()=>file??=fetch('/kinds.json').then(r=>{if(!r.ok)throw Error('kinds');return r.json()}).then(d=>lists=d).catch(e=>{file=null;throw e})
 const lacks=keys=>!lists&&keys.some(k=>k.startsWith('k:'))
 const parts=t=>t.split('/')
 // The type of a word by its list and position, and whether it is always of that type.
 const starts=l=>{let n=0;for(let k=3;k<l;k++)n+=data[k].length;return n}
 const type=(l,i)=>lists.types[starts(l)+i].toLowerCase()
 const sure=(l,i)=>/[A-Z]/.test(lists.types[starts(l)+i])
 const plural=w=>{const row=lists.plurals.find(r=>r[0]===w);return row?row[1]:inflect.plural(w)}
 // The members of a family that can be asked for: only words that differ from all the others.
 const targets=f=>{const first=f.map(c=>c[0]?.[0]);return new Set(first.filter(Boolean)).size<3?[]:[0,1,2,3].filter(k=>first[k]&&first.filter(w=>w===first[k]).length===1)}
 const make={
  irregular([w,past,part,ar],v){
   const right=v%2?part:past,forms=parts(right),tail=[w,past,part].join(' → ').replaceAll('/',' / ')
   const it={hint:ar,q:w,a:forms[0],show:forms.join(' / '),tail}
   if(v<2||w==='be')return {...it,kind:'type',ask:v%2?'اكتب التصريف الثالث لهذا الفعل':'اكتب الماضي من هذا الفعل',alts:[...forms.slice(1),right]}
   const wrong=[...new Set([v%2?past:part,inflect.past(w),inflect.ing(w),inflect.third(w)].flatMap(parts))].filter(x=>!forms.includes(x)).slice(0,3)
   return {...it,kind:'choice',ask:v%2?'اختر التصريف الثالث لهذا الفعل':'اختر الماضي من هذا الفعل',opts:[forms[0],...wrong]}
  },
  plurals([w,all,rule,ar]){
   const [a,...alts]=parts(all)
   return {kind:'type',ask:'اكتب جمع هذا الاسم',q:w,hint:ar,a,alts,note:many[rule],tail:'one '+w+' → two '+a}
  },
  degrees([w,more,most,rule,ar],v){
   const [a,...alts]=parts(v?most:more),long=/^(friendly|simple|quiet|gentle|wealthy|cloudy)$/.test(w)?[(v?'most ':'more ')+w]:w==='polite'?[v?'politest':'politer']:[]
   const all=[a,...alts,...long]
   return {kind:'type',ask:v?'اكتب صيغة التفضيل من هذه الصفة، أي الأكثر':'اكتب صيغة المقارنة بين اثنين من هذه الصفة',q:w,hint:ar,a,alts:[...all,...all.map(x=>v?'the '+x:x+' than')],note:degree[rule],tail:[w,more,'the '+most].join(' → ')}
  },
  countable([w,how,ar]){
   return {kind:'choice',ui:true,fixed:true,ask:'هل هذا الاسم معدود؟',q:w,hint:ar,opts:['معدود','غير معدود'],a:how?'غير معدود':'معدود',
    note:how?'لا نجمعه ولا نضع قبله a، ونحدّد كميته بكلمة أخرى.':'له جمع، ويأتي قبله a أو an.',tail:how||'one '+w+' → two '+plural(w)}
  },
  opposites([kind,a,aAr,b,bAr,groups],v){
   const near=new Set(groups.split(' ').filter(Boolean)),q=v?b:a,right=v?a:b
   const others=shuffle(lists.opposites.filter(r=>r[0]===kind&&r[1]!==a&&!r[5].split(' ').some(g=>near.has(g)))).slice(0,3).map((r,k)=>r[k%2?1:3])
   return {kind:'choice',ask:'ما عكس هذه الكلمة؟',q,hint:v?bAr:aAr,a:right,opts:[right,...others],tail:a+' '+aAr+' ↔ '+b+' '+bAr}
  },
  families(f,v){
   const [a,ar]=f[v][0],from=[0,1,2,3].filter(k=>k!==v&&f[k].length&&f[k][0][0]!==a),src=from.includes(1)&&v!==1?1:from[0]
   return {kind:'choice',ask:pick['vnar'[v]],q:f[src][0][0],hint:f[src][0][1],a,opts:[...new Set(f.flatMap(c=>c.length?[c[0][0]]:[]))],tail:a+' '+ar}
  },
  sentences([,text,a,wrong,why]){
   return {kind:'choice',ask:'اختر النوع المناسب للفراغ',q:text,a,opts:[a,...wrong],note:reasons[why],tail:text.replace('___',a)}
  }
 }
 function item(id){
  const [,set,a,b]=id.split(':')
  if(!lists)return
  if(set==='types'){
   const row=data[a]?.[b]
   return row&&names[type(+a,+b)]?{key:id,kind:'choice',ui:true,fixed:true,ask:'ما نوع هذه الكلمة؟',q:row[0],opts:Object.values(names),a:names[type(+a,+b)],tail:row[0]+' '+row[1]}:undefined
  }
  const row=lists[set]?.[a]
  if(!row||!make[set]||set==='families'&&!targets(row).includes(+b))return
  return {key:id,...make[set](row,+b||0)}
 }
 function open(view){
  if(window.whWords)page('أنواع الكلمات','<p role="status">جارٍ تحميل الكلمات…</p>')
  const failed=()=>{page('أنواع الكلمات','<p>لم يكتمل تحميل هذا القسم. تأكد من الاتصال بالإنترنت ثم حاول مرة أخرى.</p>');action('إعادة المحاولة',()=>location.reload(),'primary')}
  if(!window.whWords)return failed()
  load().then(()=>window.whWords({$,lab,page,action,narrator,plus,drill,data,bank,codes,cards,kinds,mistakes,games,inflect,examplesFor,originalSizes,go,day,shuffle,params,stepper})[view]()).catch(e=>{failed();console.error(e)})
 }
 return {names,reasons,load,lacks,item,open,type,sure,plural,targets,lists:()=>lists}
})()
