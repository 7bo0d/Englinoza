const narrator=(()=>{
 const syn=window.speechSynthesis,ok=!!(syn&&window.SpeechSynthesisUtterance)
 const defaults={accent:'US',kind:'f',name:'',rate:.8}
 const id=k=>document.getElementById(k)
 const saved=()=>{
  try{
   const p=JSON.parse(localStorage.whVoice)
   if(p&&['US','GB'].includes(p.accent)&&['auto','f','m'].includes(p.kind)&&typeof p.name==='string'&&Number.isFinite(p.rate)&&p.rate>=.5&&p.rate<=1.25)return p
  }catch{}
  return {...defaults}
 }
 const language=v=>v.lang.replace(/_/g,'-').toLowerCase()
 function voices(){
  try{return syn.getVoices().filter(v=>/^en(-|$)/.test(language(v))).sort((a,b)=>a.name.localeCompare(b.name))}catch{return []}
 }
 function kind(v){
  if(/\b(female|woman|samantha|ava|allison|susan|victoria|karen|serena|kate|stephanie|zoe|joanna|salli|moira|fiona|zira|aria|jenny|sara|sonia|hazel|libby|susan|shelley|emma|natalie|michelle|elizabeth|sandy|sophie|siri female)\b/i.test(v.name))return 'f'
  if(/\b(male|man|alex|daniel|oliver|tom|fred|lee|aaron|david|mark|george|ryan|guy|christopher|brian|james|eric|andrew|roger|ralph|arthur|reed|rishi|evan|matthew)\b/i.test(v.name))return 'm'
  return 'auto'
 }
 const region=(v,a)=>language(v).split('-')[1]===a.toLowerCase()
 const options=p=>voices().filter(v=>region(v,p.accent))
 function choose(p){
  const list=options(p)
  const match=list.find(v=>v.name===p.name)
  if(match)return match
  const group=list.filter(v=>p.kind==='auto'||kind(v)===p.kind)
  return group.find(v=>/natural|enhanced|premium|neural/i.test(v.name))||group.find(v=>v.default)||group[0]||list[0]
 }
 let current=null
 function stop(){
  const was=current;current=null
  try{syn?.cancel()}catch{}
  was?.finish?.(true)
 }
 function speak(text,fail,p=saved(),finish){
  stop()
  if(!ok){fail();return}
  const voice=choose(p)
  function play(v){
   try{
    const u=new SpeechSynthesisUtterance(text)
    u.lang=v?.lang||'en-'+p.accent;u.rate=p.rate
    if(v)u.voice=v
    current={u,finish}
    u.onend=()=>{if(current?.u===u){current=null;finish?.()}}
    u.onerror=e=>{
     if(current?.u!==u)return
     current=null
     if(['canceled','interrupted'].includes(e.error)){finish?.(true);return}
     if(v&&!finish){play(null);return}
     fail()
    }
    syn.speak(u)
   }catch{current=null;fail()}
  }
  play(voice)
 }
 const panel=document.createElement('dialog')
 panel.id='voiceDialog';panel.setAttribute('aria-labelledby','voiceTitle')
 panel.innerHTML=`<div class="voiceHead"><h2 id="voiceTitle">إعدادات النطق</h2><button id="voiceClose" aria-label="إغلاق">×</button></div>
 <div class="voiceChoices"><label>اللهجة<select id="voiceAccent"><option value="US">أمريكية</option><option value="GB">بريطانية</option></select></label><label>نوع الصوت<select id="voiceKind"><option value="auto">كل الأصوات</option><option value="f">نسائي</option><option value="m">رجالي</option></select></label></div>
 <label for="voiceName">صوت الجهاز</label><select id="voiceName" dir="auto"></select>
 <div class="note" id="voiceNote"></div>
 <div class="voiceHead"><label for="voiceRate">سرعة النطق</label><output id="voiceValue" dir="ltr"></output></div>
 <input id="voiceRate" type="range" min="0.5" max="1.25" step="0.05" dir="ltr">
 <div class="voiceChoices" id="speeds"><button data-rate="0.6">بطيء</button><button data-rate="0.8">هادئ</button><button data-rate="1">طبيعي</button></div>
 <div class="voiceSample"><b dir="ltr" lang="en">Hello! Let's learn English together.</b><button id="voicePreview">جرّب الصوت</button></div>
 <div id="voiceStatus" role="status"></div>
 <div class="voiceChoices"><button class="primary" id="voiceSave">حفظ الإعدادات</button><button id="voiceReset">الافتراضي</button></div>`
 document.body.append(panel)
 const accent=id('voiceAccent'),filter=id('voiceKind'),voice=id('voiceName'),slider=id('voiceRate'),status=id('voiceStatus'),preview=id('voicePreview')
 let draft,testing=false
 function end(){testing=false;preview.textContent='جرّب الصوت'}
 function cancel(){stop();end();status.textContent=''}
 function speed(){
  slider.value=draft.rate
  id('voiceValue').textContent=draft.rate.toFixed(2)+'×'
  panel.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.rate===draft.rate)))
 }
 function render(){
  accent.value=draft.accent;filter.value=draft.kind
  const all=options(draft)
  const list=all.filter(v=>draft.kind==='auto'||draft.kind===kind(v))
  const selected=choose(draft)
  voice.replaceChildren(new Option('اختيار تلقائي'+(selected&&list.some(v=>v.name===selected.name)?' • '+selected.name:''),''))
  for(const v of list)voice.add(new Option(v.name,v.name))
  voice.value=list.some(v=>v.name===draft.name)?draft.name:''
  voice.disabled=!list.length
  preview.disabled=!ok
  id('voiceSave').disabled=preview.disabled
  id('voiceNote').textContent=!ok?'هذا المتصفّح ما يدعم النطق. جرّب متصفّحاً آخر.':!list.length&&draft.kind!=='auto'?'ما لگينا صوت معروف من هذا النوع. راح نستخدم صوت بديل متاح على جهازك بنفس السرعة. تگدر تختار «كل الأصوات» لتجربة البقية.':!all.length?'المتصفّح ما عرض أصوات لهذي اللهجة. جرّب النطق الافتراضي، ممكن تختلف اللهجة.':draft.name&&!voice.value?'صوتك المحفوظ مو موجود هنا. اخترنا بديلاً على هذا الجهاز.':'الأصوات مجانية حسب المتاح بجهازك. بعض الأصوات تحتاج إنترنت.'
  speed()
 }
 function show(){
  if(panel.open)return
  document.querySelector('#playback audio')?.pause()
  cancel();draft=saved();render();panel.showModal()
 }
 document.querySelectorAll('[data-voice-open]').forEach(b=>b.onclick=e=>{e.preventDefault();show()})
 id('voiceClose').onclick=()=>panel.close()
 panel.onclose=cancel
 accent.onchange=()=>{cancel();draft.accent=accent.value;draft.name='';render()}
 filter.onchange=()=>{cancel();draft.kind=filter.value;draft.name='';render()}
 voice.onchange=()=>{cancel();draft.name=voice.value;render()}
 slider.oninput=()=>{cancel();draft.rate=+slider.value;speed()}
 panel.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{cancel();draft.rate=+b.dataset.rate;speed()})
 id('voiceReset').onclick=()=>{cancel();draft={...defaults};render()}
 preview.onclick=()=>{
  if(testing){cancel();return}
  status.textContent='';testing=true;preview.textContent='إيقاف'
  speak(panel.querySelector('[lang=en]').textContent,()=>{end();status.textContent='تعذّر تشغيل الصوت. جرّب صوتاً آخر أو تأكّد من أصوات الجهاز.'},draft,end)
 }
 id('voiceSave').onclick=()=>{
  try{
   if(draft.name&&!voice.value)draft.name=''
   localStorage.whVoice=JSON.stringify(draft)
   cloud.dirty()
   panel.close()
   const msg=document.createElement('div');msg.className='voiceToast';msg.setAttribute('role','status');msg.textContent='تم حفظ إعدادات النطق';document.body.append(msg);setTimeout(()=>msg.remove(),2000)
  }catch{status.textContent='تعذّر الحفظ. اسمح بتخزين بيانات الموقع وجرّب مرّة ثانية.'}
 }
 if(ok){
  voices()
  syn.addEventListener?.('voiceschanged',()=>{if(panel.open)render()})
 }
 window.addEventListener('pagehide',stop)
 if(location.pathname==='/profile/'&&new URLSearchParams(location.search).has('voice'))show()
 return {speak,stop,prefs:saved,lang:()=>'en-'+saved().accent}
})()
