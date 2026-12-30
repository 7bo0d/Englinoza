document.querySelectorAll('.ex').forEach(box=>{
 const b=document.createElement('button')
 b.textContent='اسمع المثال'
 b.onclick=()=>{
 const fail=()=>b.textContent='الصوت غير متاح على هذا الجهاز'
 narrator.speak(box.querySelector('[lang=en]').textContent,fail)
 };box.append(b)
})
document.querySelectorAll('.test').forEach(box=>{
 const buttons=[...box.querySelectorAll('button')]
 buttons.forEach(b=>b.onclick=()=>{
 const ok=b.dataset.correct==='1'
 buttons.forEach(x=>x.className='')
 b.className=ok?'yes':'no'
 box.querySelector('output').textContent=ok?'إجابة صحيحة! '+box.querySelector('details p').textContent:'جرّب مرّة ثانية أو افتح شرح الجواب.'
 })
})
const readKey='whRead1'
let readList=[]
try{const saved=JSON.parse(localStorage.getItem(readKey));if(Array.isArray(saved))readList=saved}catch{}
const storiesSeen=document.querySelectorAll('[data-item]')
function showReadCount(){
 if(!storiesSeen.length)return
 let n=0
 storiesSeen.forEach(card=>{
  const tag=card.querySelector('.tag'),finished=readList.includes(card.dataset.item)
  if(finished)n++
  tag.textContent=tag.textContent.replace(/ ✓$/,'')+(finished?' ✓':'')
 })
 document.getElementById('readCount').textContent='أنهيت '+n+' من '+storiesSeen.length+' قصص'
}
showReadCount()
let refreshStory=()=>{}
const story=document.querySelector('.story')
if(story){
 const id=story.dataset.key,button=document.createElement('button')
 function label(){button.textContent=readList.includes(id)?'✓ قرأتها • إلغاء علامة الإكمال':'أنهيت قراءة القصة';button.setAttribute('aria-pressed',readList.includes(id))}
 button.onclick=()=>{
 readList=readList.includes(id)?readList.filter(slug=>slug!==id):[...readList,id]
 label()
 try{localStorage.setItem(readKey,JSON.stringify(readList));cloud.dirty()}catch{button.textContent='تعذّر حفظ التقدّم في هذا المتصفح'}
 }
 refreshStory=label;label();document.getElementById('finishStory').append(button)
}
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
const $=id=>document.getElementById(id)
function refreshHeader(){try{
 const l=JSON.parse(localStorage.whLog||'{}'),days=l.days||{}
 document.documentElement.classList.toggle('dark',localStorage.whNight==='1')
 $('points').textContent=JSON.parse(localStorage.wordhop||'{}').score||0
 let d=Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Baghdad'}).format(Date.now()))/86400000,n=0
 if(!days[d])d--
 while(days[d--])n++
 $('days').textContent=n
 $('playerLabel').textContent=l.nicknameConfirmed&&l.nickname||'Fox-'+(l.starId||l.id||'').slice(0,8)
 if(!l.id&&!l.starId)$('playerLabel').textContent='ملفي'
}catch{}}
refreshHeader()
function refreshRead(){
 try{
  const next=JSON.parse(localStorage.getItem(readKey))||[]
  if(Array.isArray(next))readList=next
  showReadCount();refreshStory();refreshHeader()
 }catch{}
}
window.addEventListener('wh-synced',refreshRead)
window.addEventListener('storage',e=>{if([readKey,'wordhop','whLog'].includes(e.key))refreshRead()})
setupTheme()
navigator.serviceWorker?.register('/sw.js').catch(()=>{})
document.querySelectorAll('.story .prose[lang=en]').forEach(p=>{
 const btn=document.createElement('button')
 btn.className='hearParagraph'
 let playing=false
 const reset=()=>{playing=false;btn.textContent='اسمع الفقرة'}
 reset()
 btn.onclick=()=>{
  if(playing){narrator.stop();return}
  const lines=p.textContent.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[p.textContent]
  let i=0
  function next(){
   if(i>=lines.length)return reset()
   narrator.speak(lines[i++].trim(),()=>{reset();btn.textContent='تعذّر النطق، جرّب مرّة ثانية'},undefined,stopped=>{if(stopped)reset();else if(playing)next()})
  }
  playing=true;btn.textContent='إيقاف';next()
 }
 p.after(btn)
})

const related={introductions:'be',articles:'articles',past:'past','since-for':'perfect',conditionals:'conditions',deduction:'deduction',contrast:'linking',claims:'linking',inversion:'inversion'}[location.pathname.split('/')[2]]
if(related&&location.pathname.startsWith('/lessons/')){
 const a=document.createElement('a')
 a.className='storycard';a.href='/grammar/?topic='+related;a.textContent='عشرة تمارين تفاعلية على هذه القاعدة'
 document.querySelector('.library .bottom')?.before(a)
}
