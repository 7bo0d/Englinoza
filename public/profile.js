function playerName(){
 return (log.nicknameConfirmed&&log.nickname)||'Fox-'+(log.starId||log.id).slice(0,8)
}
function displayProfile(){
 if($('myName'))$('myName').textContent=playerName()
 $('playerLabel').textContent=log.nameConflict?'اسمك مأخوذ، اختَر غيره':playerName()
}
async function dailyFetch(index,post){
 const slot=s.slots['daily'+(index+3)]
 let config={cache:'no-store'}
 if(post){
  log.starToken??=crypto.randomUUID()
  persistLog()
  if(JSON.parse(localStorage.whLog).starToken!==log.starToken)throw Error('storage')
  config={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:log.id,token:log.starToken,date:slot.date,answers:slot.responses})}
 }
 const res=await fetch('/.netlify/functions/board?level='+codes[index],config)
 if(!res.ok)throw Error('connection')
 const data=await res.json()
 if(post&&data.mine){
  log.starId=data.mine
  log.postedDays??={}
  log.postedDays[index]=slot.date
  persistLog();displayProfile()
 }
 return data
}
let nameQueue=Promise.resolve()
function claimName(nick,legacy=false){
 const task=async()=>{
  if(legacy&&log.nicknameConfirmed)return
  log.starToken??=crypto.randomUUID()
  localStorage.whLog=JSON.stringify(log)
  const response=await fetch('/.netlify/functions/profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:log.starToken,nick,legacy}),signal:window.AbortSignal?.timeout?.(15000)})
  if(response.status===409){
   if(legacy){log.nameConflict=true;log.nickname='';log.nicknameConfirmed=true;persistLog();displayProfile()}
   throw Error('taken')
  }
  if(response.status===400)throw Error('invalid')
  if(!response.ok)throw Error('network')
  const result=await response.json()
  log.nickname=result.nick;log.starId=result.mine;log.nicknameConfirmed=true;log.nameConflict=false
  delete log.nicknamePending
  persistLog();displayProfile()
 }
 nameQueue=nameQueue.then(task,task)
 return nameQueue
}
function migratePlayer(){
 if(log.nickname&&!log.nicknameConfirmed)claimName(log.nickname,true).catch(()=>{})
}
function editPlayer(backTo){
 page('تغيير الاسم','<form id="editNick"><label for="nickField">اسم اللاعب</label><input id="nickField" dir="auto" autocomplete="off" maxlength="20" placeholder="مثلاً صقر بغداد"><p class="note">من ٢ إلى ٢٠ خانة. كل لقب للاعب واحد. نتجاهل المسافات وحجم الحروف الإنكليزية والتشكيل العربي. تغيير الاسم يحرّر لقبك السابق. لا تستخدم معلومات شخصية.</p><button class="primary" type="submit">حجز الاسم</button></form><div id="nickMsg" role="status"></div>')
 const field=$('nickField'),form=$('editNick'),msg=$('nickMsg')
 field.value=log.nickname||''
 field.placeholder=playerName()
 if(log.nameConflict)msg.textContent='الاسم القديم محجوز للاعب آخر. اختَر اسماً جديداً.'
 const reset=action('الرجوع للاسم التلقائي',()=>{field.value='';saveNickname('')},'muted')
 action('رجوع',()=>backTo?backTo():lab.close())
 async function saveNickname(value){
  if(field.disabled)return
  form.querySelector('button').disabled=field.disabled=reset.disabled=true
  msg.textContent='جارٍ تأكيد الاسم…'
  try{
   await claimName(value)
   if($('nickMsg')!==msg)return
   if(backTo)backTo();else lab.close()
  }catch(err){
   msg.textContent=err.message==='taken'?'هذا الاسم مأخوذ. جرّب لقباً آخر أو أضف رقماً.':err.message==='invalid'?'الاسم غير صالح. اختَر لقباً مختلفاً.':'ما قدرنا نؤكّد حجز الاسم. تأكد من الإنترنت والسماح بحفظ بيانات الموقع ثم أعد المحاولة.'
  }
  finally{form.querySelector('button').disabled=field.disabled=reset.disabled=false}
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const value=field.value.normalize('NFC').trim().replace(/ +/g,' ')
  if(!/^[\p{L}\p{Nd}][\p{L}\p{M}\p{Nd} _-]{1,19}$/u.test(value)||!/[\p{L}]/u.test(value)||/^Fox-[0-9a-f]{8}$/i.test(value)){
   msg.textContent='اختَر لقباً من ٢ إلى ٢٠ خانة يبدأ بحرف أو رقم ويحتوي على حرف واحد على الأقل. لا تستخدم الرموز أو الأسماء التلقائية.'
   field.focus();return
  }
  saveNickname(value)
 }
}

displayProfile()
window.addEventListener('online',migratePlayer)
window.addEventListener('storage',e=>{
 if(e.key!=='whLog'||!e.newValue)return
 try{
  const state=JSON.parse(e.newValue)
  if(state.starToken&&(!log.starToken||state.starToken===log.starToken)){
   for(const k of ['starToken','starId','nickname','nicknameConfirmed','nameConflict'])log[k]=state[k]
   displayProfile()
  }
 }catch{}
})
migratePlayer()
