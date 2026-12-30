function setupTheme(){
 const button=$('night')
 function render(){
  const dark=document.documentElement.classList.contains('dark')
  button.setAttribute('aria-label',dark?'الوضع النهاري':'الوضع الليلي')
 }
 button.onclick=()=>{
  const dark=document.documentElement.classList.toggle('dark')
  try{localStorage.whNight=dark?'1':'0'}catch{}
  render()
 }
 render()
}
function visit(){
 $('points').textContent=s.score
 const index=codes.indexOf(params.get('level'))
 const shared=location.hash.match(/^#daily-([ABC][12])$/)
 if(shared)return location.replace('/daily/?level='+shared[1])
 switch(screenName){
 case 'home':{
  const continuing=s.started&&s.i<s.ids.length&&(s.date==null||s.date===day())
  const level=s.l>=3?codes[s.l-3]:'A1'
  $('stage').textContent=continuing?(s.review?'مراجعة الأخطاء':s.date!=null?'تحدّي اليوم • '+level:s.l<3?levels[s.l]:'المستوى '+level+' • الجولة '+(s.round+1)):'المستوى '+level
  if(continuing&&(s.i||s.choice!==null||s.l!==3||s.round||s.date!=null)){
   $('welcome').textContent='كمّل من وين وقفت'
   $('resumeText').textContent='السؤال '+(s.i+1)+' من '+s.ids.length+' • تقدّمك محفوظ على جهازك'
   $('resume').querySelector('span').textContent='متابعة الجولة'
  }else if(s.started&&s.i===s.ids.length){
   $('welcome').textContent='جاهز لجولة جديدة؟'
   $('resume').href='/levels/'
   $('resume').querySelector('span').textContent='اختَر جولة'
  }
  $('readyNow').textContent='جاهزيتك '+det.ready()+'%'
  const waiting=mistakes.due()
  if(waiting)$('dueNow').textContent=waiting+' للمراجعة اليوم'
  const review=cards.due().length
  if(review)$('cardsNow').textContent=review+' للمراجعة اليوم'
  $('homeQuests').append(plus.questBox())
  try{$('oldHome').hidden=!!localStorage.whMoved}catch{}
  break
 }
 case 'play':{
  const l=Number(params.get('l')),r=Number(params.get('r')||0)
  if(params.has('l')&&Number.isInteger(l)&&data[l]&&Number.isInteger(r)&&r>=0&&r<data[l].length/10){
    start(l,r,params.get('mode')==='daily'&&l>=3?'daily':'normal')
  }else if(!s.started)start(3)
  else draw()
  break
 }
 case 'daily':if(index>=0)dialog('تحدّي اليوم • '+codes[index],'عشر كلمات جديدة. اختبر نفسك وقارن نتيجتك مع أصدقائك.',[['ابدأ التحدّي',()=>start(index+3,0,'daily')],['اختَر مستوى آخر',()=>go('/daily/')]]);else menu(true);break
 case 'levels':if(index>=0)rounds(index+3);else menu();break
 case 'practice':classic();break
 case 'writing':penHome();break
 case 'conversation':topics();break
 case 'placement':placement();break
 case 'certificates':if(index<0&&codes.indexOf(params.get('exam'))<0)awards.home();else awards.intro(codes.indexOf(params.get('exam')));break
 case 'grammar':grammar.open(params.get('topic'));break
 case 'games':games.open(params.get('game'));break
 case 'words':kinds.open('home');break
 case 'cards':kinds.open('deck');break
 case 'det':det.open(params.get('task'));break
 case 'mistakes':mistakes.home();break
 case 'player':players.show();break
 case 'stats':statistics();break
 case 'leaderboard':starPage();break
 case 'today':ranking(index>=0?index:Math.max(0,(s.l??3)-3));break
 case 'profile':if(params.has('sync'))cloud.panel(s,log,playerName());else if(params.has('backup')){document.querySelector('.account').hidden=true;backup.show()}else if(params.has('edit')){
   document.querySelector('.account').hidden=true
   const to=['leaderboard','today'].includes(params.get('back'))?params.get('back'):'profile'
   editPlayer(()=>go('/'+to+'/'))
  }break
 }
}
cloud.listen((remote,here)=>{
 // Import completed records and inactive rounds even during background sync.
 {
  const incoming=remote.wordhop
  if(screenName==='play'){
   for(const [key,slot] of Object.entries(incoming.slots))if(key!==s.key)s.slots[key]=slot
   Object.assign(s,{best:incoming.best,record:incoming.record,pen:incoming.pen})
  }else{
   const pen=s.pen
   Object.assign(s,incoming)
   if(screenName==='writing'){
    for(const [key,slot] of Object.entries(incoming.pen.slots))if(key!==pen.last)pen.slots[key]=slot
    s.pen=pen
   }
  }
  here.wordhop=structuredClone(s)
  here.whRead1=remote.whRead1
  here.wordhopTest=remote.wordhopTest

 }
 here.whVoice=remote.whVoice??null
 s.score=here.wordhop.score=remote.wordhop.score
 here.whPlus=remote.whPlus
 $('points').textContent=s.score
 for(const k of ['days','badges','nickname','nicknameConfirmed','nameConflict','publicStars','starId','syncedStars'])log[k]=here.whLog[k]=remote.whLog[k]
 $('days').textContent=chain()
 displayProfile()
 if($('deviceName'))$('deviceName').textContent=playerName()+' • '+s.score+' ★'
 queueStars()
})
window.addEventListener('wh-synced',()=>{
 players.sync()
 if(screenName==='home'){
  $('homeQuests').replaceChildren()
  $('resume').href='/play/'
  visit()
 }
})
// Another open tab saved progress: adopt it here so this tab's next save does not undo it.
window.addEventListener('storage',e=>{
 if(!e.newValue)return
 if(e.key==='whMoved')return location.reload()
 try{
  const other=JSON.parse(e.newValue)
  if(e.key==='wordhop'){
   s.score=Math.max(s.score,other.score||0);$('points').textContent=s.score
   for(const [k,v] of Object.entries(other.record||{}))s.record[k]=Math.max(v,s.record[k]||0)
   s.best=s.best.map((v,i)=>Math.max(v,other.best?.[i]||0))
   for(const [k,v] of Object.entries(other.slots||{}))if(k!==s.key)s.slots[k]=v
   for(const [k,v] of Object.entries(other.pen?.slots||{}))if(k!==s.pen.last)s.pen.slots[k]=v
  }
  if(e.key==='whLog'&&other.id===log.id){
   for(const [d,v] of Object.entries(other.days||{})){const row=log.days[d]??={total:0,right:0};for(const k of ['total','right'])row[k]=Math.max(row[k],v[k]||0)}
   for(const [k,v] of Object.entries(other.badges||{}))if((log.badges[k]?.n||0)<v.n)log.badges[k]=v
  }
 }catch{}
})
visit()
initHeader()
queueStars()
players.sync()
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
