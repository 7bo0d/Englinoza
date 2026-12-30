const phrases=`I am a student.|أنا طالب.
My name is Sam.|اسمي سام.
Where is my bag?|أين حقيبتي؟
This is my book.|هذا كتابي.
I like apples.|أحب التفاح.
We live in Iraq.|نحن نعيش في العراق.
The door is open.|الباب مفتوح.
She is my sister.|هي أختي.
I drink water.|أنا أشرب الماء.
Can you help me?|هل تستطيع مساعدتي؟
I missed the bus yesterday.|فاتتني الحافلة أمس.
Turn left at the bridge.|انعطف يساراً عند الجسر.
The library is near the park.|المكتبة قرب الحديقة العامة.
How much is this shirt?|كم سعر هذا القميص؟
We arrived at the airport early.|وصلنا إلى المطار مبكراً.
Could I borrow your pen?|هل أستطيع استعارة قلمك؟
I bought a new jacket.|اشتريت سترة جديدة.
He usually walks to school.|عادةً يذهب إلى المدرسة مشياً.
We need two tickets please.|نحتاج تذكرتين من فضلك.
My brother works at a hotel.|أخي يعمل في فندق.
I have lived here for three years.|أسكن هنا منذ ثلاث سنوات.
If it rains we will stay home.|إذا أمطرت سنبقى في البيت.
I forgot to send the message.|نسيت إرسال الرسالة.
The meeting starts in an hour.|يبدأ الاجتماع بعد ساعة.
She decided to study abroad.|قررت أن تدرس في الخارج.
We should protect the environment.|يجب أن نحمي البيئة.
I am looking for a better job.|أبحث عن وظيفة أفضل.
He promised to call me back.|وعدني بأن يعاود الاتصال بي.
They have known each other since school.|يعرف بعضهم بعضاً منذ المدرسة.
Could you explain the problem again?|هل يمكنك شرح المشكلة مجدداً؟
Despite the delay we arrived on time.|رغم التأخير وصلنا في الموعد.
The results depend on several factors.|تعتمد النتائج على عدة عوامل.
We need to reduce our energy consumption.|نحتاج إلى تقليل استهلاكنا للطاقة.
She might have taken the wrong train.|ربما استقلّت القطار الخطأ.
The company plans to expand its network.|تخطط الشركة لتوسيع شبكتها.
He managed to solve a complex problem.|تمكّن من حلّ مشكلة معقّدة.
The evidence supports our original theory.|الأدلة تدعم نظريتنا الأصلية.
I would prefer to discuss this in private.|أفضّل مناقشة هذا على انفراد.
Public transport should be more reliable.|ينبغي أن يكون النقل العام أكثر موثوقية.
We reached an agreement after a long discussion.|توصلنا إلى اتفاق بعد نقاش طويل.
Rarely have we seen such rapid progress.|نادراً ما شهدنا تقدّماً بهذه السرعة.
The findings suggest a significant improvement.|تشير النتائج إلى تحسّن ملحوظ.
We must allocate our resources more efficiently.|علينا تخصيص مواردنا بكفاءة أكبر.
The committee reached a consensus on the proposal.|توصّلت اللجنة إلى توافق بشأن المقترح.
This approach could undermine public confidence.|قد يقوّض هذا النهج ثقة الجمهور.
The report highlights a lack of transparency.|يسلّط التقرير الضوء على نقص الشفافية.
Only then did we understand the consequences.|حينها فقط أدركنا العواقب.
The researchers acknowledged several limitations.|أقرّ الباحثون بعدة قيود.
A sustainable solution requires careful planning.|الحلّ المستدام يتطلّب تخطيطاً دقيقاً.
The available evidence remains inconclusive.|تبقى الأدلة المتاحة غير حاسمة.
The witness corroborated the original account.|أيّد الشاهد الرواية الأصلية بأدلة إضافية.
A subtle distinction can alter the entire argument.|قد يغيّر فرق دقيق الحجّة بأكملها.
The apparent contradiction warrants closer scrutiny.|التناقض الظاهري يستدعي فحصاً أدقّ.
The new measures may exacerbate existing disparities.|قد تفاقم التدابير الجديدة أوجه التفاوت القائمة.
Her candid response dispelled any lingering doubts.|بدّد ردّها الصريح أي شكوك متبقية.
The evidence does not substantiate that assertion.|الأدلة لا تثبت ذلك الادّعاء.
The proposal was rejected on purely pragmatic grounds.|رُفض المقترح لأسباب عملية بحتة.
His remarks were deliberately ambiguous.|كانت ملاحظاته ملتبسة عن قصد.
The findings challenge a deeply entrenched assumption.|تتحدى النتائج افتراضاً راسخاً بعمق.
The implications extend far beyond the initial dispute.|تتجاوز التبعات حدود الخلاف الأول بكثير.`.split('\n').map(x=>x.split('|'))
const lessonsFor=(type,l)=>type==='examples'?exampleLists[l]:type==='words'?bank[l]:phrases.slice(l*10,l*10+10)
const normalizeTyped=t=>t.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?،؟؛:…"“”]/g,' ').trim().replace(/\s+/g,' ')
s.pen??={slots:{},last:null}
function penHome(){
 stepper.root()
 page('تدريب الكتابة','<p>اسمع أو اقرأ المعنى، واكتب الجواب بالإنكليزي حتى تنتقل للسؤال التالي. نغضّ النظر عن حالة الأحرف وعلامات الترقيم.</p><p class="note">١٠ نجوم للكلمة و٢٠ للجملة. إعادة المحاولة بعد الخطأ بنصف النجوم، ونسخ الجواب بعد إظهاره للتدريب فقط.</p>')
 const w=s.pen.slots[s.pen.last]
 if(w&&w.i<10)action('تابع '+codes[w.l]+' • '+(w.type==='words'?'كلمات':'جمل')+' • '+(w.i+1)+'/10',penShow,'primary')
 action('كتابة الكلمات • ٥٠٠٠ كلمة',()=>penLevels('words'))
 action('جمل الكلمات الجديدة • ٣٠٠٠ جملة',()=>penLevels('examples'))
 action('كتابة الجمل • ٦٠ جملة',()=>penLevels('sentences'))
 action('ترتيب النجوم',()=>go('/leaderboard/'),'muted')
}
function penLevels(type){
 stepper.open('levels',penHome)
 page(type==='words'?'كتابة الكلمات':'كتابة الجمل','<p>اختَر المستوى. كل جولة ١٠ أسئلة، وتگدر ترجع لنفس المكان من هذا المتصفح.</p>')
 const box=document.createElement('div');box.className='grid';lab.append(box)
 codes.forEach((code,l)=>{
  const key=type+l,prior=s.pen.slots[key]
  const count=type==='examples'?bank[l].length-originalSizes[l]:lessonsFor(type,l).length
  action(code+' • '+(prior?.i<10?'تابع '+(prior.i+1)+'/10':prior?'جولات مكتملة '+prior.rounds:'ابدأ '+count),()=>{
   let w=prior
   if(!w||w.i===10){
    const deck=w?.deck?.length?w.deck:shuffle(Array.from({length:count},(_,i)=>i))
    w={type,l,i:0,ids:deck.splice(0,10),deck,rounds:prior?.rounds||0,earned:0,perfect:0,missed:[],draft:''}
    s.pen.slots[key]=w
   }
   s.pen.last=key;save();penShow()
  },'',box)
 })
 action('رجوع',penHome,'muted')
}
function penShow(){
 const item=s.pen.slots[s.pen.last]
 stepper.open('pen',stepper.has('levels')?()=>penLevels(item.type):penHome)
 if(item.type==='examples'&&!exampleLists[item.l]){
  page('كتابة الجمل','<p id="loadingLines">جارٍ تحميل جمل المستوى…</p>')
  const node=$('loadingLines')
  examplesFor(item.l).then(()=>{if(node.isConnected)penShow()}).catch(()=>{
   if(!node.isConnected)return
   node.textContent='تحتاج اتصالاً بالإنترنت لتحميل هذا المستوى أول مرة.'
   action('حاول مرّة ثانية',penShow,'primary')
  })
  action('رجوع',stepper.back)
  return
 }
 const w=s.pen.slots[s.pen.last],rows=lessonsFor(w.type,w.l),isWord=w.type==='words'
 if(w.i>=10){
  page('أنهيت جولة الكتابة','<div class="grade">★ '+w.earned+'</div><p>صحيحة من أول محاولة • '+w.perfect+' من 10</p>')
  if(w.missed.length){
   const list=document.createElement('div');list.className='penList'
   for(const id of w.missed){let row=document.createElement('p');row.dir='auto';row.textContent=rows[id].join(' — ');list.append(row)}
   lab.append(list)
  }
  action('جولة أخرى',()=>penLevels(w.type),'primary');action('ترتيب النجوم',()=>go('/leaderboard/'));action('أنواع الكتابة',penHome)
  return
 }
 const id=w.ids[w.i],[answer,arabic]=rows[id]
 page('كتابة '+(isWord?'الكلمات':'الجمل')+' • '+codes[w.l]+' • '+(w.i+1)+'/10',
 '<progress max="10" value="'+(w.i+Number(!!w.solved))+'"></progress><h3 id="meaning"></h3><div class="pair" id="penActions"></div><div id="model" dir="ltr"></div><form id="writeForm"><label for="typed">اكتب '+(isWord?'الكلمة':'الجملة')+' بالإنكليزي</label><input id="typed" autocomplete="off" autocapitalize="off" spellcheck="false" autocorrect="off" maxlength="180" dir="ltr" lang="en" enterkeyhint="done" required><div id="feedback" role="status"></div><button id="checkText" class="primary">تحقّق</button></form><div id="saveNote" class="note"></div>')
 $('meaning').textContent=arabic
 if(w.type==='examples'){
  const word=bank[w.l][originalSizes[w.l]+id][0]
  $('meaning').textContent+=' • '+word
 }
 const reviewKey=w.type==='examples'?'w:'+(w.l+3)+':'+(originalSizes[w.l]+id):(isWord?'w:'+(w.l+3):'p:'+w.l)+':'+id
 const input=$('typed'),msg=$('feedback'),btn=$('checkText')
 const showAnswer=()=>{$('model').textContent=answer;if(isWord)sample(w.l,id,$('writeForm'),true)}
 const saveDraft=()=>{save();$('saveNote').textContent=storageOK?'محفوظ على هذا المتصفح • ★ '+s.score:'الحفظ غير متاح في هذا المتصفح'}
 input.value=w.draft||''
 input.oninput=()=>{w.draft=input.value;msg.textContent='';saveDraft()}
 input.onpaste=e=>{e.preventDefault();msg.textContent='حاول تكتبها بنفسك.'}
 input.ondrop=e=>e.preventDefault()
 action('اسمع النطق',()=>{
 narrator.speak(answer,()=>{msg.textContent='الصوت غير متاح، تقدر تظهر الجواب للتدريب.'})
 },'',$('penActions'))
 const reveal=action('إظهار الحل • ٠ ★',()=>{w.shown=true;showAnswer();reveal.disabled=true;saveDraft();input.focus()},'',$('penActions'))
 if(w.shown){showAnswer();reveal.disabled=true}
 function solved(){
 input.readOnly=true;reveal.disabled=true;showAnswer()
 msg.textContent=w.gain?'أحسنت! +'+w.gain+' ★':'أحسنت، كتبت الجواب الصحيح.'
 btn.textContent=w.i===9?'النتيجة':'التالي'
 }
 if(w.solved)solved()
 else if(w.failed)msg.textContent='جرّب مرة ثانية. اسمع النطق أو أظهر الحل.'
 $('writeForm').onsubmit=e=>{
 e.preventDefault()
 if(w.solved){
  w.i++;Object.assign(w,{draft:'',failed:false,shown:false,solved:false,gain:0})
  if(w.i===10)w.rounds++
  save();penShow();return
 }
 const actual=normalizeTyped(input.value),target=normalizeTyped(answer)
 if(!actual){msg.textContent='اكتب جوابك أولاً.';return}
 if(actual!==target){
  if(!w.failed)plus.miss(reviewKey,input.value)
  w.failed=true
  const tokens=actual.split(' '),words=target.split(' ')
  const index=words.findIndex((x,i)=>tokens[i]!==x)
  msg.textContent=isWord?'جرّب مرة ثانية. تبدأ بـ '+answer[0].toUpperCase()+' وعدد حروفها '+answer.length+'.':index<0?'أكو كلمات زائدة في النهاية.':'راجع الكلمة رقم '+(index+1)+' من '+words.length+'، تبدأ بـ '+words[index][0].toUpperCase()
  saveDraft();input.focus();return
 }
 w.solved=true;w.draft=input.value
 w.gain=w.shown?0:(isWord?10:20)/(w.failed?2:1)
 const first=!w.failed&&!w.shown
 if(first)w.perfect++;else w.missed.push(id)
 w.earned+=w.gain;s.score+=w.gain;s.run=first?s.run+1:0
 if(first)plus.hit(reviewKey)
 if(!w.shown)plus.event('write')
 logPlay(first);$('points').textContent=s.score
 saveDraft();solved();queueStars()
 }
 action('اختيار تدريب آخر',penHome,'muted')
 saveDraft()
}
let syncTimer,starQueue=Promise.resolve(),viewSerial=0
function starCall(mode){
 const task=async()=>{
 const total=Object.values(log.days).reduce((a,b)=>a+b.total,0)
 const post=mode!=='read'
 if(post){
  log.starToken??=crypto.randomUUID()
  persistLog()
  if(localStorage.getItem('whLog')===null||JSON.parse(localStorage.whLog).starToken!==log.starToken)throw Error('storage')
 }
 const config=post?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:log.starToken,score:s.score,plays:Math.max(total,Math.ceil(s.score/20)),remove:mode==='remove'} )}:{}
 const res=await fetch('/.netlify/functions/stars',{...config,cache:'no-store'})
 if(!res.ok)throw Error('connection')
 const data=await res.json()
 if(post){
  log.publicStars=mode!=='remove'
  log.starId=data.mine;displayProfile()
  log.syncedStars=log.publicStars?JSON.parse(config.body).score:0
  persistLog()
 }
 return data.rows
 }
 starQueue=starQueue.then(task,task)
 return starQueue
}
function queueStars(){
 clearTimeout(syncTimer)
 if(log.publicStars&&s.score!==log.syncedStars)syncTimer=setTimeout(()=>starCall('sync').catch(()=>{}),2400)
}
window.addEventListener('online',queueStars)
window.addEventListener('pageshow',queueStars)
async function starPage(mode='open'){
 clearTimeout(syncTimer)
 const serial=++viewSerial
 page('ترتيب النجوم العام','<div class="grade" dir="ltr">★ '+s.score+'</div><p>نجومك من اللعب والكتابة • كل المستويات</p><div id="leaders" aria-live="polite">جارٍ تحميل الترتيب…</div><div id="starOptions"></div><p class="note">أفضل ٥٠ مجموعاً من اللاعبين المشاركين. الترتيب ترفيهي يعتمد على نتائج المتصفح. المشاركة ترسل مجموعك وعدد المحاولات ومعرّفاً عشوائياً، بدون إرسال نصوص التدريب أو اسم الشهادة. اسم اللاعب المختار علني عند المشاركة. اضغط على أي لاعب لفتح ملفه.</p>')
 const list=$('leaders'),options=$('starOptions')
 const nickBtn=action('تغيير الاسم ✎',()=>go('/profile/?edit=1'),'muted')
 lab.insertBefore(nickBtn,list)
 const complete=()=>serial===viewSerial&&list===$('leaders')&&lab.open
 try{
  const rows=await starCall(mode==='open'?(log.publicStars?'sync':'read'):mode)
  if(!complete())return
  list.textContent=''
  if(log.publicStars){
   const mine=document.createElement('p')
   mine.textContent='اسمك '+playerName()+(rows.some(x=>x.id===log.starId)?'':' • خارج أول ٥٠')
   list.append(mine)
  }
  if(!rows.length)list.textContent='ماكو نتائج منشورة بعد.'
  let place=0
  rows.forEach((row,i)=>{
   if(!i||rows[i-1].score!==row.score)place=i+1
   const el=document.createElement('a')
   el.href='/player/?id='+row.id
   el.className='starRow'+(row.id===log.starId?' me':'')
   el.dir='ltr'
   for(const v of [place<=3?['🥇','🥈','🥉'][place-1]:'#'+place,row.nick||'Fox-'+row.id.slice(0,8),row.score+' ★']){
    const item=document.createElement('b');item.textContent=v;el.append(item)
   }
   list.append(el)
  })
 }catch{
  if(!complete())return
  list.textContent='تعذّرت المزامنة. تحقّق من الإنترنت والسماح بحفظ بيانات الموقع ثم أعد المحاولة.'
 }
 if(log.publicStars){
  action('تحديث الترتيب',()=>starPage(),'',options)
  action('إزالة نتيجتي وإيقاف المشاركة',()=>starPage('remove'),'muted',options)
 }else if(s.score>0){
  action('انضم باسمي وحدّث نجومي تلقائياً',()=>starPage('sync'),'primary',options)
 }else{
  action('اجمع أول نجومك بالكتابة',()=>go('/writing/'),'primary',options)
  action('تحديث الترتيب',()=>starPage(),'',options)
 }
 if(log.publicStars&&!players.on())action('إظهار تفاصيل ملفي للاعبين',()=>go('/player/'),'',options)
 action('ابحث عن لاعب',()=>go('/player/'),'',options)
 action('ترتيب تحدّي اليوم',()=>go('/today/'),'muted',options)
}
