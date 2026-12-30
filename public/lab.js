const lab=$('lab')
let stopMedia=()=>{}
function clearMedia(){
 stopMedia();stopMedia=()=>{}
 narrator.stop()
}
lab.onclose=clearMedia
function page(title,body){
 clearMedia()
 const modal=title==='إضافة إلى الشاشة الرئيسية'
 lab.setAttribute('aria-label',title)
 lab.innerHTML='<nav><b>'+title+'</b>'+(modal?'<button aria-label="إغلاق" id="dismiss">×</button>':'')+'</nav>'+body
 if(modal)$('dismiss').onclick=()=>lab.close()
 if(!lab.open){if(modal)lab.showModal();else{lab.show();
  // Opening focuses the first control of the text, which may be a link or a details row far down the page.
  if(/^(SUMMARY|A)$/.test(document.activeElement?.tagName))document.activeElement.blur()}}
 lab.scrollTop=0
 if(!modal)window.scrollTo(0,stepper.y())
}
function action(label,fn,cls='',container=lab){
 let btn=document.createElement('button')
 btn.className=cls;btn.textContent=label;btn.onclick=fn;container.append(btn);return btn
}
const testItems=`My name ___ Sam.|is|am|are|be|اسم واحد يأخذ is.
Which word means «أخضر»?|Green|Blue|Red|White|Green تعني أخضر.
Where do you sleep?|In a bed|At noon|By bus|With a pen|السؤال عن المكان.
We ___ to Basra last Friday.|went|go|going|goes|نتحدث عن الماضي.
Which word means «يستعير»?|Borrow|Lend|Carry|Pay|المستعير يأخذ الشيء مؤقتاً.
Ali is taller ___ Omar.|than|then|as|of|نستخدم than للمقارنة.
I have lived here ___ five years.|for|since|ago|during|نستخدم for مع مدة زمنية.
The train left at eight. I arrived at ten past eight. What happened?|I missed the train.|I arrived early.|I caught the train.|I drove the train.|وصلت بعد مغادرة القطار بعشر دقائق.
If I ___ more time, I would read more.|had|have|will have|am having|نستخدم الماضي في شرط افتراضي عن الحاضر.
By the time we arrived, the film ___.|had already started|has already started|will already start|already starts|الماضي التام يصف ما سبق وصولنا.
The figures are reliable. What does this mean?|They can be trusted.|They are outdated.|They are incomplete.|They are confidential.|الأرقام موثوقة.
Despite ___ tired, she finished the race.|being|she was|be|to be|بعد despite يمكن استخدام صيغة ing.
Rarely ___ such a convincing argument.|have I heard|I have heard|I heard|I am hearing|تقديم Rarely يستدعي قلب ترتيب الفاعل والفعل المساعد.
The evidence is inconclusive. What can we infer?|No firm conclusion can be drawn.|The claim is false.|The evidence was fabricated.|The claim has been proven.|الدليل لا يحسم المسألة.
Had I known about the delay, I ___ later.|would have left|will leave|would leave yesterday|had left|شرط ماضٍ لم يتحقق.
Her praise was faint at best. What is implied?|She was barely complimentary.|She was extremely enthusiastic.|She spoke too softly to hear.|She offered no opinion at all.|المديح كان محدوداً جداً.
The witness corroborated the account. What did the witness do?|Provided supporting evidence|Retracted the allegation|Questioned its credibility|Concealed the facts|قدّم دليلاً يدعم الرواية.
Far from settling the dispute, the ruling merely ___ it.|exacerbated|resolved|defused|settled|الحكم فاقم الخلاف بدل أن يحسمه.`.split('\n').map(r=>r.split('|'))
let attempt
try{attempt=JSON.parse(localStorage.wordhopTest)}catch{}
function storeTest(){try{localStorage.wordhopTest=JSON.stringify(attempt);cloud.dirty()}catch{}}
function placement(){
 stepper.root()
 if(attempt?.length===18)return report()
 page('تحديد المستوى','<h2>من وين تبدأ؟</h2><p>١٨ سؤالاً في الكلمات والقواعد وفهم النص، من السهل إلى المتقدّم. إذا ما تعرف الإجابة، اختَر «ما أعرف».</p><p class="note">النتيجة تقديرية للتدريب، ولا تقيس المحادثة والاستماع. ينحفظ تقدّمك على هذا المتصفح.</p>')
 action(attempt?.length?'متابعة الاختبار':'ابدأ الاختبار',()=>{attempt??=[];exam()},'primary')
}
function exam(){
 const i=attempt.length
 if(i===18)return report()
 stepper.open('test',placement)
 const row=testItems[i]
 page('السؤال '+(i+1)+' من 18','<progress max="18" value="'+i+'"></progress><h3 dir="ltr" lang="en">'+row[0]+'</h3>')
 for(const k of [...shuffle([1,2,3,4]),0]){
 const btn=action(k?row[k]:'ما أعرف',()=>{if(attempt.length!==i)return;attempt.push(k);storeTest();exam()},k?'':'muted')
 if(k)btn.dir='ltr'
 }
}
function grade(answers){
 const counts=codes.map((_,i)=>answers.slice(3*i,3*i+3).filter(x=>x===1).length)
 const gap=counts.findIndex(n=>n<2)
 return {counts,index:gap===-1?5:Math.max(0,gap-1)}
}
function report(){
 stepper.root(true)
 let {counts,index}=grade(attempt)
 page('نتيجة تحديد المستوى','<div>نقترح تبدأ من</div><div class="grade">'+codes[index]+'</div><p>أجبت صح عن '+counts.reduce((a,b)=>a+b)+' من 18</p><div class="grid">'+counts.map((n,i)=>'<span dir="ltr">'+codes[i]+' · '+n+'/3</span>').join('')+'</div><p class="note">نختار أعلى مستوى متتالٍ أجبت فيه عن سؤالين من ثلاثة على الأقل، ونبدأ من A1 إذا احتجت مراجعة الأساسيات. هذا تقدير تدريبي فقط.</p>')
 action('ابدأ تدريب '+codes[index],()=>go('/levels/?level='+codes[index]),'primary')
 if(attempt.some(k=>k!==1))action('مراجعة الأجوبة',reviewTest)
 action('إعادة الاختبار',()=>{attempt=[];storeTest();exam()},'muted')
}
function reviewTest(){
 stepper.open('review',report)
 page('مراجعة الاختبار',testItems.map((r,i)=>attempt[i]===1?'':'<h3 dir="ltr">'+r[0]+'</h3><p>إجابتك <bdi>'+(r[attempt[i]]&&attempt[i]?r[attempt[i]]:'ما أعرف')+'</bdi></p><div class="prompt reply" dir="ltr">'+r[1]+'</div><p>'+r[5]+'</p>').join(''))
 action('النتيجة',report,'primary')
}
const scripts=[
['التعارف','Hello! What is your name?|My name is Sam.|اسمي سام.','Where are you from?|I am from Iraq.|أنا من العراق.','What do you like to do?|I like to play football.|أحب لعب كرة القدم.'],
['في المقهى','What would you like to drink?|I would like a cup of tea.|أريد كوباً من الشاي.','Would you like some sugar?|Just a little, please.|القليل فقط، من فضلك.','Anything else?|No, thank you. How much is it?|لا شكراً. كم السعر؟'],
['في المطار','May I see your passport?|Of course, here it is.|طبعاً، تفضّل.','What is the purpose of your visit?|I am here to visit my family.|جئت لزيارة عائلتي.','How long will you stay?|I will stay for two weeks.|سأبقى لأسبوعين.'],
['مقابلة عمل','Tell me about yourself.|I study computer science and enjoy solving problems.|أدرس علوم الحاسوب وأستمتع بحلّ المشكلات.','What is your greatest strength?|I can explain complex ideas in simple terms.|أستطيع تبسيط الأفكار المعقّدة.','How do you handle deadlines?|I divide each project into smaller tasks.|أقسّم كل مشروع إلى مهمّات أصغر.'],
['مناقشة مشروع','What is the aim of your research?|We simulate how people respond to economic changes.|نحاكي استجابة الناس للتغيّرات الاقتصادية.','How will you assess the results?|We will compare several scenarios under similar conditions.|سنقارن عدة سيناريوهات في ظروف متشابهة.','What limitations do you anticipate?|The model may overlook subtle differences in behavior.|قد يغفل النموذج فروقاً دقيقة في السلوك.'],
['حوار نقدي','Do you find the argument persuasive?|The premise is plausible, but the evidence is inconclusive.|المقدّمة معقولة لكن الأدلّة غير حاسمة.','What would strengthen the argument?|Independent findings could corroborate the original claim.|نتائج مستقلّة قد تدعم الادّعاء الأصلي.','Should we proceed regardless?|I would advise caution until the discrepancies are resolved.|أنصح بالحذر حتى تُحلّ أوجه التباين.']
]
function topics(){
 stepper.root()
 page('اختبار المحادثة','<h2>اختَر موقفاً وتدرّب بصوتك</h2><p>اسمع السؤال، ثم اقرأ الردّ المقترح بالإنكليزي. بكل حوار ثلاث جولات.</p>')
 scripts.forEach(([title],i)=>action(codes[i]+' • '+title,()=>conversation(i,1,[])))
}
function wordsOf(t){return t.toLowerCase().replace(/[’']/g,"'").replace(/\bi'm\b/g,'i am').replace(/\bi'll\b/g,'i will').replace(/\bi'd\b/g,'i would').replace(/\b2\b/g,'two').match(/[a-z]+/g)||[]}
function compareWords(expected,heard){
 const a=wordsOf(expected),b=wordsOf(heard),m=a.length,n=b.length
 const dp=Array.from({length:m+1},()=>Array(n+1).fill(0))
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1])
 const ok=new Set()
 for(let i=m,j=n;i&&j;){if(a[i-1]===b[j-1]){ok.add(--i);j--}else if(dp[i-1][j]>=dp[i][j-1])i--;else j--}
 return {pct:Math.round(100*ok.size/Math.max(m,n,1)),html:a.map((w,i)=>ok.has(i)?w:'<mark>'+w+'</mark>').join(' ')}
}
function conversation(l,t,scores){
 stepper.open('talk',topics)
 const scene=scripts[l]
 if(t===4){
 const rated=scores.filter(Number.isFinite)
 page(scene[0],'<h2>أكملت الحوار!</h2>'+(rated.length?'<p>متوسط تطابق الكلمات في '+rated.length+' من 3 ردود</p><div class="grade">'+Math.round(rated.reduce((a,b)=>a+b)/rated.length)+'%</div>':'<p>أكملت التدريب الذاتي دون تقييم آلي.</p>')+'<p class="note">التقييم يعتمد على الكلمات التي التقطها المتصفح، وقد يتأثر بالضوضاء. لا يقيس اللهجة أو دقّة مخارج الحروف.</p>')
 action('إعادة الحوار',()=>conversation(l,1,[]),'primary');action('حوار آخر',topics);return
 }
 const [question,reply,ar]=scene[t].split('|')
 page(scene[0]+' • '+t+' من 3','<div class="prompt" lang="en" dir="ltr">'+question+'</div><p>ردّك المقترح</p><div class="prompt reply" dir="ltr" lang="en">'+reply+'</div><p>'+ar+'</p><div class="pair" id="listenPair"></div><p id="status" role="status"></p><div id="heard" dir="ltr"></div><div id="diff" dir="ltr"></div><div id="playback"></div><div id="controls"></div><p class="note">اسمح بالمايك عند الطلب. قد يرسل المتصفح الصوت لخدمة التعرّف على الكلام. التسجيل الذاتي مؤقت داخل الصفحة وتفقده عند مغادرتها.</p>')
 const Rec=window.SpeechRecognition||window.webkitSpeechRecognition
 let active=true,rec=null,stream=null,recorder=null,url=null,timer,score=null,pending=false
 const status=$('status'),audio=$('playback'),heard=$('heard'),diff=$('diff'),controls=$('controls')
 function release(){stream?.getTracks().forEach(x=>x.stop());stream=null}
 function mute(){narrator.stop();audio.querySelector('audio')?.pause()}
 function cleanup(){$('voiceOpen').disabled=false;active=false;clearTimeout(timer);if(rec)try{rec.abort()}catch{};if(recorder?.state==='recording')recorder.stop();release();mute();if(url)URL.revokeObjectURL(url)}
 stopMedia=cleanup
 const refs=[question,reply].map((line,i)=>action(i?'اسمع الردّ':'اسمع السؤال',()=>{
 mute()
 if(!window.speechSynthesis){status.textContent='النطق غير متاح على هذا الجهاز.';return}
 narrator.speak(line,()=>{if(active&&!rec)status.textContent='تعذّر النطق. جرّب صوتاً آخر من إعدادات النطق.'})
 },'',$('listenPair')))
 function lock(busy){$('voiceOpen').disabled=busy;refs.forEach(b=>b.disabled=busy);mic.disabled=busy&&!rec;self.disabled=busy&&!recorder;next.disabled=busy}
 function reset(){mute();score=null;heard.textContent='';diff.textContent='';audio.innerHTML='';if(url)URL.revokeObjectURL(url);url=null;next.textContent='تخطّي هذا الردّ'}
 function error(code){status.textContent=({'not-allowed':'اسمح باستخدام المايك من إعدادات الموقع ثم جرّب مرة ثانية.','audio-capture':'تأكد من توصيل المايك وإغلاق التطبيقات التي تستخدمه.','no-speech':'ما سمعتك بوضوح. اقترب من المايك وأعد المحاولة.',network:'تعذّر الاتصال بخدمة الكلام. جرّب التسجيل الذاتي.'})[code]||'تعذّر التعرّف على الصوت. جرّب التسجيل الذاتي أو افتح اللعبة في Chrome.'}
 const mic=action('ابدأ اختبار المايك',()=>{
 if(rec){try{rec.stop()}catch{};return}
 reset()
 let item
 function finish(){if(rec!==item)return;clearTimeout(timer);rec=null;mic.textContent='جرّب مرّة ثانية';mic.className='primary';lock(false)}
 try{
 item=new Rec();rec=item;item.lang=narrator.lang();item.continuous=false;item.interimResults=false
 item.onresult=e=>{
 if(!active||!lab.open||rec!==item)return
 let text=e.results[0][0].transcript,match=compareWords(reply,text)
 score=match.pct;status.textContent='تطابق الكلمات '+score+'% • '+(score===100?'ممتاز!':match.html.includes('<mark>')?'أعد الكلمات المظلّلة.':'حاول بدون كلمات إضافية.')
 heard.textContent=text;diff.innerHTML=match.html;next.textContent=t===3?'نتيجة الحوار':'السؤال التالي';finish()
 }
 item.onerror=e=>{if(active&&rec===item){error(e.error);finish()}}
 item.onend=()=>{if(active&&rec===item){error('no-speech');finish()}}
 item.start();lock(true);status.textContent='أسمعك الآن… اقرأ الردّ بالإنكليزي';mic.textContent='إنهاء الكلام';mic.className='record'
 timer=setTimeout(()=>{if(rec===item){item.abort();error('no-speech');finish()}},20000)
 }catch{rec=null;lock(false);error()}
 },'primary',controls)
 const self=action('سجّل واسمع صوتك',async()=>{
 if(pending)return
 if(recorder?.state==='recording'){recorder.stop();return}
 reset();pending=true;lock(true);status.textContent='بانتظار إذن المايك…'
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(!active||!lab.open){release();return}
 recorder=new MediaRecorder(stream);const chunks=[]
 recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 recorder.onstop=()=>{
 release();if(!active)return
 clearTimeout(timer);self.textContent='سجّل مرّة ثانية'
 if(chunks.length){url=URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType}));let player=document.createElement('audio');player.controls=true;player.src=url;audio.append(player);status.textContent='اسمع تسجيلك وقارنه بالردّ النموذجي. هذا التدريب بدون درجة.';next.textContent=t===3?'إنهاء الحوار':'السؤال التالي'}else error('audio-capture')
 recorder=null;lock(false)
 }
 recorder.start();lock(true);self.textContent='إيقاف التسجيل';status.textContent='جارٍ التسجيل لمدة ٢٠ ثانية كحد أقصى…';timer=setTimeout(()=>{if(recorder?.state==='recording')recorder.stop()},20000)
 }catch(e){release();recorder=null;if(active){lock(false);error(e.name==='NotAllowedError'?'not-allowed':'audio-capture')}}finally{pending=false}
 },'',controls)
 const next=action('تخطّي هذا الردّ',()=>conversation(l,t+1,[...scores,score]),'muted',controls)
 action('اختيار حوار آخر',topics,'muted')
 if(!Rec){mic.hidden=true;mic.style.display='none';status.textContent='التقييم الآلي غير مدعوم هنا. تقدر تسجّل وتقارن صوتك بنفسك.'}
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){self.style.display='none';if(!Rec)status.textContent='افتح الرابط في Chrome على جهاز يدعم المايك.'}
}
window.addEventListener('pagehide',clearMedia)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&lab.open&&$('controls'))topics()})
