const cloud=(()=>{
 const fields=['wordhop','whLog','wordhopTest','whRead1','whVoice','whPlus']
 const meta='whVault1',abc='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
 const json=JSON.stringify,eq=(a,b)=>json(a)===json(b)
 const get=key=>JSON.parse(localStorage.getItem(key))
 const snapshot=()=>Object.fromEntries(fields.map(k=>[k,get(k)]))
 const enc=new TextEncoder()
 const format=value=>value.match(/.{1,4}/g).join('-')
 const make=()=>[...crypto.getRandomValues(new Uint8Array(24))].map(n=>abc[n%32]).join('')
 let active=false,busy=false,timer,again=false,live,paused=false
 const info=t=>{const el=document.getElementById('cloudInfo');if(el)el.textContent=t}
 const lock=fn=>navigator.locks?navigator.locks.request('wh-save',fn):fn()
 async function open(code){
  const hash=async label=>new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(label+code)))
  const access=Array.from(await hash('access:'),x=>x.toString(16).padStart(2,'0')).join('')
  const key=await crypto.subtle.importKey('raw',await hash('key:'),'AES-GCM',false,['encrypt','decrypt'])
  async function call(op,rev,box){
   const body=json({op,rev,box,access})
   const res=await fetch('/.netlify/functions/vault',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body,keepalive:body.length<58000,signal:AbortSignal.timeout(9000)})
   if(!res.ok)throw Error(String(res.status))
   return res.json()
  }
  async function pack(data){
   const iv=crypto.getRandomValues(new Uint8Array(12))
   const bytes=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(json(data))))
   let str=String.fromCharCode(...iv)
   for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192))
   return btoa(str)
  }
  async function read(rev){
   const result=await call('get',rev)
   if(!result.box)return null
   const bytes=Uint8Array.from(atob(result.box),c=>c.charCodeAt(0))
   const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12))
   const data=JSON.parse(new TextDecoder().decode(plain),(k,v)=>{
    if(['__proto__','constructor','prototype'].includes(k)||typeof v==='string'&&k!=='draft'&&/[<>]/.test(v))throw Error('invalid')
    return v
   })
   if(!data.state?.whLog?.starToken||!Number.isSafeInteger(data.state.wordhop?.score)||!data.ops)throw Error('invalid')
   return {...data,rev:result.rev}
  }
  return {read,call,pack}
 }
 // whPlus holds grammar, games, exam practice, certificates and the mistakes list.
 // Records keep the best number, editable maps follow whichever device changed an entry.
 const bits=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>((parseInt(a[i],16)||0)|(parseInt(b[i],16)||0)).toString(16)).join('')
 function mergePlus(base,here,there){
  if(!here)return there??null
  if(!there)return structuredClone(here)
  base??={}
  const out=structuredClone(there)
  for(const part of ['grammar','games','skills'])for(const [id,row] of Object.entries(here[part]||{})){
   const to=(out[part]??={})[id]??={},newer=(row.n||0)>=(to.n||0)
   for(const [k,v] of Object.entries(row))to[k]=typeof v==='number'?Math.max(v,to[k]||0):newer?v:to[k]??v
  }
  for(const part of ['miss','runs','me']){
   const before=base[part]||{},mine=here[part]||{},to=out[part]??={}
   for(const k of new Set([...Object.keys(before),...Object.keys(mine)])){
    if(eq(before[k],mine[k]))continue
    // done… lists hold one bit for each finished question, so both devices keep theirs.
    if(k in mine){
     if(part==='me'&&/^done/.test(k)&&typeof to[k]==='string'&&typeof mine[k]==='string')to[k]=bits(mine[k],to[k])
     else if(part==='me'&&/^form\d+$/.test(k)&&to[k]&&mine[k]){
      const old=to[k],fresh=mine[k]
      to[k]={...((fresh.at||0)>=(old.at||0)?fresh:old),best:Math.max(old.best||0,fresh.best||0),full:old.full||fresh.full?1:0}
     }else to[k]=mine[k]
    }else delete to[k]
   }
  }
  // Daily quest counters from different devices must survive one another.
  const q=here.quests||{},r=there.quests||{},before=base.quests||{}
  if(q.date>r.date||q.date&&!r.date)out.quests=structuredClone(q)
  else if(q.date&&q.date===r.date){
   const count={...r.count},paid={...r.paid,...q.paid}
   for(const [k,v] of Object.entries(q.count||{})){
    const previous=before.date===q.date?before.count?.[k]||0:0
    count[k]=(count[k]||0)+Math.max(0,v-previous)
   }
   out.quests={date:q.date,count,paid}
  }
  out.certs={...here.certs,...out.certs}
  const tests=new Map([...(out.mocks||[]),...(here.mocks||[])].map(m=>[m.at,m]))
  out.mocks=[...tests.values()].sort((a,b)=>a.at-b.at).slice(-20)
  out.mastered=(there.mastered||0)+Math.max(0,(here.mastered||0)-(base.mastered||0))
  return out
 }
 function merge(base,local,remote){
  const out=structuredClone(remote),game=out.wordhop,l=local.wordhop,b=base.wordhop
  const logs=out.whLog
  if(local.whLog.starToken!==logs.starToken||base.whLog.starToken!==logs.starToken)throw Error('identity')
  game.score+=Math.max(0,l.score-b.score)
  for(const [day,d] of Object.entries(local.whLog.days)){
   const row=logs.days[day]??={total:0,right:0}
   for(const k of ['total','right'])row[k]+=Math.max(0,d[k]-(base.whLog.days[day]?.[k]||0))
  }
  for(const [k,v] of Object.entries(local.whLog.badges))if(!logs.badges[k]||logs.badges[k].n<v.n)logs.badges[k]=v
  for(const k of ['nickname','nicknameConfirmed','nameConflict','starId','publicStars','syncedStars','postedDays'])if(!eq(base.whLog[k],local.whLog[k]))logs[k]=local.whLog[k]
  game.best=game.best.map((v,i)=>Math.max(v,l.best[i]))
  for(const [k,v] of Object.entries(l.record))game.record[k]=Math.max(v,game.record[k]||0)
  const combine=(before,here,there,progress)=>{
   for(const [k,x] of Object.entries(here)){
    if(eq(x,before[k]))continue
    const y=there[k]
    if(y&&!eq(before[k],y)&&progress(y)>progress(x))continue
    there[k]=x
   }
  }
  combine(b.slots,l.slots,game.slots,x=>(x.date||0)*100+x.i*2+Number(x.choice!=null))
  combine(b.pen.slots,l.pen.slots,game.pen.slots,x=>x.rounds*22+x.i*2+Number(x.solved))
  if(l.pen.last&&(!eq(l.pen.slots[l.pen.last],b.pen.slots[l.pen.last])||b.pen.last!==l.pen.last))game.pen.last=l.pen.last
  if(l.started&&(b.key!==l.key||!eq(l.slots[l.key],b.slots[l.key]))){
   Object.assign(game,game.slots[l.key],{started:true,run:l.run})
  }
  if(!eq(base.whVoice??null,local.whVoice))out.whVoice=local.whVoice
  out.whPlus=mergePlus(base.whPlus,local.whPlus,remote.whPlus)
  if(!eq(base.wordhopTest,local.wordhopTest))out.wordhopTest=local.wordhopTest
  if(!eq(base.whRead1,local.whRead1)){
   const prev=base.whRead1||[],here=local.whRead1||[],seen=new Set(out.whRead1||[])
   for(const k of prev)if(!here.includes(k))seen.delete(k)
   for(const k of here)if(!prev.includes(k))seen.add(k)
   out.whRead1=[...seen]
  }
  return out
 }
 function install(state,m){
  const old=fields.concat(meta).map(k=>[k,localStorage.getItem(k)])
  try{
   for(const k of fields)if(state[k]==null)k==='whPlus'?localStorage.setItem(k,'{}'):localStorage.removeItem(k);else localStorage.setItem(k,json(state[k]))
   if(m)localStorage.setItem(meta,json(m));else localStorage.removeItem(meta)
  }catch(err){
   for(const [k,v] of old)if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)
   throw err
  }
 }
 // A pending operation survives a navigation or a lost HTTP response.
 async function sync(first=false){
  if(paused)return
  const m=get(meta)
  if(!m)return
  const vault=await open(m.code)
  for(let retry=0;retry<4;retry++){
   const file=await vault.read()
   if(m.pending&&file.ops[m.device]===m.pending.id){
    m.base=m.pending.state
    delete m.pending
    localStorage.setItem(meta,json(m))
   }
   const local=snapshot()
   let merged=merge(m.base,local,file.state)
   if(!eq(merged,file.state)){
    const id=crypto.randomUUID()
    m.pending={id,state:local}
    localStorage.setItem(meta,json(m))
    const box=await vault.pack({state:merged,ops:{...file.ops,[m.device]:id}})
    try{await vault.call('put',file.rev,box)}catch(e){if(e.message==='409')continue;throw e}
   }
   const now=snapshot()
   if(!eq(now,local)){m.base=local;delete m.pending;localStorage.setItem(meta,json(m));again=true;return}
   delete m.pending
   if((first&&!started)||!live){
    m.base=merged
    install(merged,m)
   }else{
    // Keep an in-progress question intact. Other slots are pulled at the next navigation.
    live(merged,local,first)
    m.base=local
    install(local,m)
   }
   if(started)window.dispatchEvent(new Event('wh-synced'))
   if(first)try{sessionStorage.whPull=String(Date.now())}catch{}
   info('تمت المزامنة • '+new Date().toLocaleTimeString('ar-IQ',{hour:'2-digit',minute:'2-digit'}))
   return
  }
  throw Error('busy')
 }
 function fail(e){
 if(e.message==='404'){paused=true;localStorage.removeItem(meta);if(document.querySelector('.devices'))location.reload()}
 info(e.message==='404'?'النسخة غير موجودة. التقدّم محفوظ محلياً.':'تعذّرت المزامنة. تقدّمك محفوظ هنا، حاول عند عودة الاتصال.')}
 async function run(first=false){
  if(!active||paused)return
  if(busy){again=true;return}
  busy=true
  try{await lock(()=>sync(first))}catch(e){fail(e)}
  finally{busy=false;if(again){again=false;dirty()}}
 }
 function dirty(){
  keep.touch()
  if(!active||paused)return
  if(!busy&&eq(get(meta)?.base,snapshot()))return
  clearTimeout(timer);timer=setTimeout(()=>run(),950)
 }
 function watch(){
   window.addEventListener('online',()=>run())
   document.addEventListener('visibilitychange',()=>{if(!document.hidden||!eq(get(meta)?.base,snapshot()))run()})
   setInterval(()=>{if(!document.hidden)run()},35000)
   window.addEventListener('storage',e=>{if(e.key===meta&&(!e.newValue||e.oldValue&&JSON.parse(e.oldValue).code!==JSON.parse(e.newValue).code))location.reload()})
 }
 let started=false
 function boot(start){
  try{active=!!get(meta)}catch{}
  const begin=()=>{
   started=true;start()
   if(!active||paused)return
   watch()
  }
  if(active){
   // Reuse a recent successful pull while switching pages. Never hold the UI for a slow server.
   let fresh=false
   try{fresh=Date.now()-Number(sessionStorage.whPull||0)<12000}catch{}
   if(fresh){begin();dirty();return}
   Promise.race([run(true),new Promise(done=>setTimeout(done,250))]).then(begin)
  }else begin()
 }
 function panel(game,log,name){
  const host=document.querySelector('.account')
  host.replaceChildren()
  const add=(tag,t,cls='')=>{
   const el=document.createElement(tag);el.className=cls;el.textContent=t;host.append(el);return el
  }
  const button=(t,fn,cls)=>{const el=add('button',t,cls);el.onclick=async()=>{
   if(el.disabled)return
   el.disabled=true
   try{await fn()}catch(e){info(e.message==='404'?'ما لگينا نسخة لهذا الرمز. تأكّد من الحروف والأرقام.':'تعذّر إكمال العملية. تأكّد من الإنترنت ومساحة المتصفح.')}
   finally{el.disabled=false}
  };return el}
  host.classList.add('devices')
  add('h1','ربط الأجهزة')
  const label=add('b',name+' • '+game.score+' ★');label.dir='auto';label.id='deviceName'
  add('p','استخدم نفس اللاعب على الموبايل واللابتوب. الرمز يفتح ملفك بالكامل، احتفظ بيه بمكان آمن ولا تشاركه ويا أحد.','note')
  const status=add('p',active?'المزامنة مفعّلة':'','note')
  status.id='cloudInfo';status.setAttribute('role','status')
  const reveal=code=>{
   const text=add('input','')
   text.value=format(code);text.dir='ltr';text.readOnly=true;text.setAttribute('aria-label','رمز الربط السرّي')
   text.onclick=()=>text.select()
   button('نسخ الرمز',async()=>{try{await navigator.clipboard.writeText(text.value);info('تم نسخ الرمز')}catch{text.select();info('حدّد الرمز وانسخه يدوياً')}})
   add('p','بالجهاز الثاني افتح ملفي ← ربط الأجهزة ← عندي رمز. تگدر تستخدم نفس الرمز للاسترجاع لاحقاً.')
  }
  if(active){
   const show=button('إظهار رمز الربط',()=>{show.remove();reveal(get(meta).code)},'primary')
   button('مزامنة الآن',async()=>{info('جارٍ المزامنة…');await run()})
   button('حذف النسخة السحابية',async()=>{
    if(!confirm('راح ينقطع الربط بكل الأجهزة وينحذف الحفظ السحابي. يبقى التقدّم المحفوظ على كل جهاز. متأكد؟'))return
    await lock(async()=>{
     const v=await open(get(meta).code),f=await v.read()
     await v.call('erase',f.rev)
     paused=true;localStorage.removeItem(meta);try{sessionStorage.removeItem('whPull')}catch{};location.reload()
    })
   })
  }else{
   add('p','على جهازك الأصلي، فعّل الحفظ حتى تنرفع نسخة مشفّرة من تقدّمك وتتحدّث تلقائياً.','note')
   const create=button('تفعيل الحفظ وإنشاء رمز',async()=>{
    info('جارٍ حفظ التقدّم…')
    await lock(async()=>{
     if(get(meta))return location.reload()
     log.starToken??=crypto.randomUUID()
     localStorage.whLog=json(log);localStorage.wordhop=json(game)
     const code=make(),v=await open(code),state=snapshot()
     await v.call('put',null,await v.pack({state,ops:{}}))
     localStorage.setItem(meta,json({code,base:state,device:crypto.randomUUID()}))
     active=true;watch()
     create.remove();join.remove();info('تم تفعيل الحفظ. انسخ الرمز الآن.');reveal(code)
     button('تم، ارجع لملفي',()=>location.assign('/profile/'))
    })
   },'primary')
   const join=button('عندي رمز • ربط أو استرجاع',()=>{
    create.remove();join.remove()
    const input=add('input','');input.dir='ltr';input.placeholder='XXXX-XXXX-XXXX-XXXX-XXXX-XXXX';input.autocomplete='off';input.spellcheck=false
    input.setAttribute('aria-label','رمز الربط');input.focus()
    button('عرض الملف',async()=>{
     const code=input.value.toUpperCase().replace(/[-\s]/g,'')
     if(code.length!==24||![...code].every(x=>abc.includes(x)))return info('الرمز يتكوّن من ٢٤ حرف ورقم، تأكّد منه.')
     info('جارٍ البحث…')
     const v=await open(code),f=await v.read(),l=f.state.whLog
     const label=l.nicknameConfirmed&&l.nickname||'Fox-'+(l.starId||l.id).slice(0,8)
     info('')
     if(!confirm('ربط '+label+' • '+f.state.wordhop.score+' نجمة؟ راح تستبدل تقدّم هذا المتصفح ('+game.score+' نجمة) بملفك المسترجع. استخدم رمزك الشخصي فقط.'))return
     await lock(async()=>{
      if(get(meta))return location.reload()
      await keep.archive().catch(()=>{})
      install(f.state,{code,base:f.state,device:crypto.randomUUID()})
      try{sessionStorage.removeItem('whPull')}catch{}
      location.replace('/profile/')
     })
    },'primary')
   })
  }
  add('a','رجوع لملفي').href='/profile/'
 }
 return {boot,dirty,panel,mergePlus,merge,install,lock,listen:fn=>{live=fn}}
})()
