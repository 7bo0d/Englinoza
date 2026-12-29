// The language of the site, saved in whLang: 0 Arabic, 1 English with Arabic explanations, 2 English only.
// English needs /en.js, which each page loads in its head (see build.mjs and the lang folder).
// Word meanings and the content of games and tests are the same in every language.
;(()=>{
 let now='0'
 try{if(/^[12]$/.test(localStorage.whLang))now=localStorage.whLang}catch{}
 const t=(ar,en)=>now==='0'?ar:en
 const choices=[
  ['0','العربية',t('الموقع كله بالعربي','The whole site in Arabic')],
  ['1','English + شرح عربي',t('الأزرار والتعليمات بالإنكليزي، والشروحات بالعربي','English buttons and instructions, with explanations in Arabic')],
  ['2','English only',t('كل الموقع بالإنكليزي مع الشروحات','Everything in English, explanations included')]
 ]
 const panel=document.createElement('dialog')
 panel.id='langDialog';panel.translate=false;panel.setAttribute('aria-labelledby','langTitle')
 panel.innerHTML='<div class="voiceHead"><h2 id="langTitle">'+t('لغة الموقع','Site language')+'</h2><button id="langClose" aria-label="'+t('إغلاق','Close')+'">×</button></div><div id="langList"></div><p class="note" id="langNote" role="status">'+t('معاني الكلمات وأسئلة الألعاب والاختبارات تبقى مثل ما هي، وتقدّمك محفوظ.','Word meanings and the questions in games and tests stay the same, and your progress is saved.')+'</p>'
 document.body.append(panel)
 const get=id=>panel.querySelector('#'+id)
 for(const [value,name,about] of choices){
  const b=document.createElement('button'),title=document.createElement('b'),line=document.createElement('span')
  title.append(document.createElement('bdi'));title.firstChild.textContent=name;line.textContent=about
  b.type='button';b.setAttribute('aria-pressed',String(value===now));b.append(title,line)
  b.onclick=()=>{
   if(value===now)return panel.close()
   try{localStorage.whLang=value;location.reload()}catch{get('langNote').textContent=t('تعذّر الحفظ. اسمح بتخزين بيانات الموقع وجرّب مرّة ثانية.','Could not save. Allow the site to store data, then try again.')}
  }
  get('langList').append(b)
 }
 get('langClose').onclick=()=>panel.close()
 panel.onclick=e=>{if(e.target===panel)panel.close()}
 document.querySelectorAll('[data-lang-open]').forEach(b=>b.onclick=e=>{e.preventDefault();if(!panel.open)panel.showModal()})
})()
