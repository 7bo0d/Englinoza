const $=x=>document.getElementById(x)
const screenName=document.body.dataset.screen
const params=new URLSearchParams(location.search)
const go=path=>location.assign(path)
const levels=['كلمات يومية','جمل ومواقف','قواعد'],data=[
`Apple|تفاحة|برتقالة|موزة|فراولة
Window|نافذة|باب|سقف|جدار
Coffee|قهوة|حليب|شاي|عصير
School|مدرسة|مستشفى|متجر|مصنع
Happy|سعيد|متعب|حزين|غاضب
Brother|أخ|أب|ابن|عم
Morning|صباح|مساء|ليل|ظهر
Travel|يسافر|ينام|يقرأ|يكتب
Cold|بارد|حار|دافئ|معتدل
Book|كتاب|قلم|حقيبة|مسطرة`,
`How much is it?|كم سعره؟|أين هو؟|ما اسمه؟|كم عمرك؟
I'm hungry.|أنا جائع|أنا متعب|أنا عطشان|أنا مشغول
See you tomorrow.|أراك غداً|أراك الليلة|أراك الآن|أراك بعد ساعة
Can you help me?|هل يمكنك مساعدتي؟|هل أنت بخير؟|هل تعرفني؟|هل أساعدك؟
I missed the bus.|فاتتني الحافلة|ركبت الحافلة|توقفت الحافلة|وصلت الحافلة
Take your time.|خذ وقتك|أسرع|كم الساعة؟|حان الوقت
Where do you live?|أين تسكن؟|أين تعمل؟|من أين أنت؟|إلى أين تذهب؟
I'm looking for my keys.|أبحث عن مفاتيحي|وجدت مفاتيحي|أبحث عن حقيبتي|نسيت مفاتيحي
It's raining outside.|تمطر في الخارج|الجو مشمس|الجو حار|توقف المطر
Could you say that again?|هل يمكنك إعادة كلامك؟|هل يمكنك الانتظار؟|متى ستعود؟|هل فهمت كلامي؟`,
`She ___ a doctor.|is|am|are|be|نستخدم is مع She في المضارع.
They ___ football every day.|play|plays|playing|are play|مع They نستخدم الفعل بصيغته الأساسية للمضارع البسيط.
I ___ home yesterday.|went|go|goes|going|كلمة yesterday تدل على الماضي، وماضي go هو went.
He has ___ orange.|an|a|some|many|نستخدم an قبل الاسم المفرد الذي يبدأ بصوت علّة.
We ___ studying now.|are|is|am|be|المضارع المستمر مع We يحتاج are ثم فعل ينتهي بـ ing.
My bag is bigger ___ yours.|than|then|to|as|نستخدم than عند المقارنة بين شيئين.
___ she like coffee?|Does|Do|Is|Has|نبدأ سؤال المضارع البسيط مع she بالفعل المساعد Does.
I have lived here ___ 2020.|since|for|at|on|نستخدم since مع نقطة بداية محددة وfor مع مدة زمنية.
You should ___ more water.|drink|drinks|drinking|drank|بعد should نستخدم الفعل بصيغته الأساسية.
If it rains, we ___ stay home.|will|would have|are|did|في الشرط الأول نستخدم will مع الفعل للتعبير عن نتيجة مستقبلية محتملة.`].map(x=>x.split('\n').map(y=>y.split('|')))
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a}
let s
try{s=JSON.parse(localStorage.wordhop)}catch{}
s??={score:0,run:0,best:[0,0,0]}
const codes=['A1','A2','B1','B2','C1','C2'],titles=['مبتدئ','أساسي','متوسط','فوق المتوسط','متقدّم','إتقان']
for(const group of bank)data.push(Array.isArray(group)?group.map(([en,ar],i)=>[en,ar,...[3,6,8].map(offset=>group[i-i%10+(i+offset)%10][1])]):group)
const day=(time=Date.now())=>Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Baghdad'}).format(time))/86400000
s.record??={}
s.slots??={}
s.round??=0
s.key??='classic'+s.l
let storageOK=true
const save=()=>{
if(s.started){
s.slots[s.key]={}
for(let k of ['key','l','round','ids','i','errors','choice','hint','options','review','date','responses'])s.slots[s.key][k]=s[k]
}
try{localStorage.wordhop=JSON.stringify(s);storageOK=true;cloud.dirty()}catch{storageOK=false;keep.alarm()}
}
function dailyIds(l,d){
let count=data[l].length,offset=(d*10)%count
return Array.from({length:10},(_,i)=>((offset+i)*37+13)%count)
}
const roundKey=(l,r)=>l+'-'+r
function start(l,r=0,mode='normal',restart=false){
if(screenName!=='play')return go('/play/?l='+l+'&r='+r+'&mode='+mode)
const daily=mode==='daily',review=mode==='review',date=daily?day():null
const key=daily?'daily'+l:review?'review':l<3?'classic'+l:roundKey(l,r)
const old=s.slots[key]
$('popup').close()
if(!review&&!restart&&old&&(!daily||old.date===date)&&(daily||old.i<old.ids.length)){
Object.assign(s,old);draw();return
}
const ids=review?shuffle(s.errors):daily?dailyIds(l,date):shuffle(Array.from({length:10},(_,i)=>r*10+i))
if(!s.started&&l===3)ids.sort((a,b)=>Number(b===0)-Number(a===0))
Object.assign(s,{key,l,round:r,review,date,ids,responses:[],i:0,errors:[],started:true})
fresh()
}
function expired(){
if(s.date!=null&&s.date!==day()){start(s.l,0,'daily');return true}
return false
}
function fresh(){s.choice=null;s.hint=false;s.options=shuffle([1,2,3,4]);draw()}
const q=()=>data[s.l][s.ids[s.i]]
function draw(){
$('quiz').hidden=false
if(expired())return
history.replaceState(history.state,'','/play/')
save()
$('points').textContent=s.score
if(s.i===s.ids.length)return end()
let row=q(),done=s.choice!==null,g=s.l===2
$('level').innerHTML=(s.review?'مراجعة الأخطاء':s.l<3?levels[s.l]:(s.date!=null?'تحدّي اليوم':'جولة '+(s.round+1))+' • '+codes[s.l-3])+' ⌄'
$('count').textContent='السؤال '+(s.i+1)+' من '+s.ids.length
document.querySelector('.track').innerHTML=s.ids.map((id,i)=>'<i class="'+(i>s.i?'':i===s.i&&!done?'active':s.errors.includes(id)?'bad':'good')+'"></i>').join('')
$('ask').textContent=['ما معنى هذه الكلمة؟','ما معنى هذه الجملة؟','اختر الكلمة المناسبة'][s.l]||'ما معنى هذه الكلمة؟'
$('term').textContent=g&&done?row[0].replace('___',row[1]):row[0]
$('term').parentElement.classList.toggle('long',row[0].length>11)
sample(s.l-3,s.ids[s.i],$('answers'),done)
$('answers').innerHTML=''
s.options.forEach((v,i)=>{
let b=document.createElement('button')
const number=document.createElement('small'),answer=document.createElement('bdi')
number.textContent=i+1;answer.textContent=row[v];b.append(number,answer)
if(s.hint&&v>2)b.style.visibility='hidden'
b.disabled=done||s.hint&&v>2
if(done)b.className=v===1?'yes':v===s.choice?'no':''
b.onclick=()=>{if(expired()||s.choice!==null)return;s.choice=v;(s.responses??=[])[s.i]=v;logPlay(v===1);const key='w:'+s.l+':'+s.ids[s.i];if(v===1){s.score+=s.hint?5:10;s.run++;plus.hit(key)}else{s.errors.push(s.ids[s.i]);s.run=0;plus.miss(key,row[v])}draw();queueStars()}
$('answers').append(b)
})
$('msg').textContent=done?((s.choice===1?'أحسنت! +'+(s.hint?5:10)+' نجوم':'الجواب الصحيح هو '+row[1])+(g?' • '+row[5]:'')):s.hint?'بقى خيارين، جرّب هسه!':''
$('msg').dataset.feedback=done&&s.choice!==1?'wrong':'right'
document.querySelector('#quiz .star')?.remove()
if(done&&s.l>2)$('next').before(cards.star(s.l,s.ids[s.i],{label:true}))
$('hint').style.display=done||s.hint?'none':'flex'
$('next').style.display=done?'flex':'none'
$('next').textContent=s.i+1===s.ids.length?'النتيجة':'التالي'
}
if(screenName==='play'){
$('hint').onclick=()=>{s.hint=true;draw()}
$('next').onclick=()=>{if(s.choice!==null&&s.i<s.ids.length){s.i++;fresh();if(s.i===s.ids.length&&!s.review){plus.event(s.date!=null?'daily':'round');players.sync()}}}
$('listen').onclick=()=>{
let fail=()=>$('listen').title=$('msg').textContent='النطق غير متاح حالياً. تأكد من توفر صوت إنكليزي على جهازك.'
narrator.speak($('term').textContent.replace('___',', blank,'),fail)}
}
const pop=$('popup')
function dialog(title,info,actions){
pop.scrollTop=0;pop.innerHTML='<h2>'+title+'</h2><p>'+info+'</p>'
actions.forEach(([label,fn],i)=>{let b=document.createElement('button');b.textContent=label;b.onclick=fn;if(!i)b.className='primary';pop.append(b)})
if($('quiz'))$('quiz').hidden=true
if(!pop.open)pop.show()
window.scrollTo(0,stepper.y())
}
const stories=[{"title": "لمن هذه الحقيبة؟", "link": "/reading/blue-bag/", "words": ["bag", "star", "flower", "inside", "apple", "door", "book", "school", "friend"], "level": "A1"}, {"title": "انعطافة قبل الجسر", "link": "/reading/wrong-turn/", "words": ["bridge", "garden", "library", "coat", "map", "early", "building", "road"], "level": "A2"}, {"title": "ماذا لو هطلت الأمطار؟", "link": "/reading/rain-plan/", "words": ["meeting", "solution", "local", "group", "opportunity", "agree", "prepare", "warn"], "level": "B1"}, {"title": "لغز الاستوديو الفارغ", "link": "/reading/empty-studio/", "words": ["equipment", "fault", "private", "public", "channel", "evidence", "interruption", "stream"], "level": "B2"}, {"title": "هل صار الانتظار أقصر فعلاً؟", "link": "/reading/shorter-queue/", "words": ["substantial", "calculation", "interval", "demonstrate", "exclude", "efficiency", "assumption", "evaluate"], "level": "C1"}, {"title": "مديح يحتاج إلى تفسير", "link": "/reading/careful-praise/", "words": ["conspicuous", "rebuke", "granted", "judgement", "inference", "nuance", "connotation", "acoustics"], "level": "C2"}]
function end(){
let n=s.ids.length-s.errors.length,daily=s.date!=null,l=s.l,r=s.round
if(!s.review&&!daily){
if(l<3)s.best[l]=Math.max(s.best[l],n)
else s.record[s.key]=Math.max(s.record[s.key]||0,n)
}
save()
if(daily||!s.review&&l>=3)award(l,r,n,daily)
let a=[]
if(s.errors.length)a.push(['راجع أخطاءك ('+s.errors.length+')',()=>start(l,r,'review')])
if(daily)a.push(['تحدّي مستوى آخر',()=>stepper.up('/daily/')])
else if(l>=3&&r+1<data[l].length/10)a.push(['الجولة التالية',()=>start(l,r+1)])
else if(l!==2&&l<8)a.push(['المستوى التالي',()=>start(l+1)])
if(!daily)a.push(['إعادة الجولة للتدريب',()=>start(l,r,'normal',true)])
if(daily)a.push(['ترتيب اليوم',()=>go('/today/?level='+codes[l-3])])
const level=l>=3?data[l].length/10:0,done=level?plus.passed(l):0
if(level&&done===level)a.push(['الاختبار النهائي لشهادة '+codes[l-3],()=>go('/certificates/?exam='+codes[l-3])])
if(s.errors.length)a.push(['قسم الأخطاء',()=>go('/mistakes/')])
a.push(['كل المستويات',()=>stepper.up('/levels/')])
dialog(daily?'أكملت تحدّي '+codes[l-3]:n===s.ids.length?'ممتاز! كل إجاباتك صحيحة':'أنهيت الجولة','إجابات صحيحة <bdi>'+n+' / '+s.ids.length+'</bdi><br>مجموع نجومك '+s.score+(level&&!daily?'<br>جولات '+codes[l-3]+' المتقنة نحو الشهادة '+done+' من '+level:'')+(daily?'<br>التحدّي القادم عند منتصف الليل بتوقيت بغداد.':''),a)
addReading(l,daily,n)
}
function back(){if(s.i===s.ids.length)end();else pop.close()}
function grid(steps=false){
let el=document.createElement('div');el.className='grid'+(steps?' steps':'')
pop.querySelector('p').after(el);return el
}
function tile(el,html,fn,cls=''){
let b=document.createElement('button');b.innerHTML=html;b.onclick=fn;b.className=cls;el.append(b)
}
function menu(daily=false){
dialog(daily?'تحدّي اليوم':'مستويات المفردات',daily?'اختَر مستواك لتبدأ تحدّي اليوم. يتجدّد عند منتصف الليل بتوقيت بغداد.':'٥٠٠٠ كلمة في ٥٠٠ جولة. اختَر مستوى حتى تشوف الجولات.',daily?[['ترتيب اليوم',()=>go('/today/')]]:[])
let el=grid()
bank.forEach((g,i)=>{
let l=i+3,slot=s.slots['daily'+l],count=g.length/10,total=Array.from({length:count},(_,r)=>roundKey(l,r)).filter(k=>k in s.record).length
let label=total+' من '+count+' جولة'
if(daily)label=slot?.date!==day()?'ابدأ التحدّي':slot.i===10?'النتيجة '+(10-slot.errors.length)+' من 10':'تابع السؤال '+(slot.i+1)
tile(el,'<b>'+codes[i]+'</b>'+titles[i]+'<span>'+label+'</span>'+(daily?'':'<progress max="'+count+'" value="'+total+'"></progress>'),()=>daily?start(l,0,'daily'):go('/levels/?level='+codes[i]))
})
}
function rounds(l){
dialog('جولات '+codes[l-3],data[l].length+' كلمة • تظهر أفضل نتيجة تحت رقم الجولة',[['كل المستويات',()=>stepper.up('/levels/')]])
let el=grid(true)
for(let r=0;r<data[l].length/10;r++){
let k=roundKey(l,r),slot=s.slots[k],done=k in s.record
tile(el,'<b>'+ (r+1)+'</b><span>'+(slot&&slot.i<10?'تابع':done?'<bdi>'+s.record[k]+'/10</bdi>':'ابدأ')+'</span>',()=>start(l,r),done?'passed':'')
}
}
function classic(){dialog('تمارين إضافية','أفضل نتيجة من ١٠',[['قسم القواعد • ٢٤٠ تمريناً تفاعلياً',()=>go('/grammar/')],...levels.map((v,i)=>[v+' • '+s.best[i],()=>start(i)])])}
if(screenName==='play'){
 $('level').onclick=()=>stepper.up(s.date!=null?'/daily/':s.l<3?'/practice/':'/levels/?level='+codes[s.l-3])
 document.addEventListener('keydown',e=>{
  if(pop.open||$('lab').open||$('voiceDialog').open||e.repeat)return
  if(/^[1-4]$/.test(e.key))$('answers').children[e.key-1].click()
  if(e.key==='Enter'&&s.choice!==null){e.preventDefault();$('next').click()}
 })
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)expired()})
}
function readingForLevel(level,mistakes){
 const match=stories.map(story=>({story,word:mistakes.find(w=>story.words.includes(w))})).filter(r=>r.word)
 return match.find(r=>r.story.level===codes[level])||match.find(r=>codes.indexOf(r.story.level)<=level)||{story:stories[level]}
}
function addReading(l,daily,n){
 const level=Math.max(0,l-3)
 const missed=s.errors.map(i=>data[l][i][0].toLowerCase())
 const {story,word}=readingForLevel(level,missed)
 const box=document.createElement('div')
 box.className='suggest'
 const rec=(label,link)=>{
 const a=document.createElement('a');a.href=link;a.textContent=label;box.append(a)
 }
 const lessons={0:'introductions',2:'past',3:'articles',7:'since-for',9:'conditionals'}
 const rule=l===2?s.errors.find(k=>lessons[k]):undefined
 if(rule!==undefined)rec('راجع قاعدة السؤال • '+data[2][rule][0],'/lessons/'+lessons[rule]+'/')
 rec((word?'راجع كلمة '+word+' في قصة':'اقرأ قصة '+story.level)+' • '+story.title,story.link)
 if(daily){
 const share=document.createElement('button')
 share.textContent='شارك نتيجتك وتحدَّ صديقاً'
 share.onclick=async()=>{
 const url=location.origin+'/daily/?level='+codes[level]
 const text='نتيجتي '+n+'/10 في تحدّي Englinoza اليوم • '+codes[level]+'، شكد تتوقّع تجيب؟'
 try{
 if(navigator.share){await navigator.share({title:'Englinoza',text,url});return}
 await navigator.clipboard.writeText(text+' '+url)
 share.textContent='تم نسخ النتيجة ورابط التحدّي'
 }catch(e){if(e.name!=='AbortError')window.prompt('انسخ رابط التحدّي',url)}
 }
 box.append(share)
 }
 const nav=pop.querySelector('nav')
 pop.insertBefore(box,nav)
}
