const backup=(()=>{
 const linked=()=>localStorage.getItem('whVault1')!==null
 const stars=d=>{try{return JSON.parse(d.wordhop).score||0}catch{return 0}}
 const when=t=>new Date(t).toLocaleString('ar-IQ',{dateStyle:'medium',timeStyle:'short'})
 async function show(){
  page('حفظ البيانات','<div class="saveState"><b id="saveHead">تقدّمك محفوظ على هذا المتصفح</b><p id="saveInfo"></p></div><ul class="rules"><li>كل إجابة تُحفظ لحظة الضغط، فإغلاق الموقع لا يضيّع تقدّمك.</li><li>نحتفظ بنسخة ثانية داخل المتصفح تُسترجع تلقائياً إذا تلفت الأولى.</li><li>مسح بيانات الموقع أو تغيير الجهاز يحتاج حفظاً سحابياً أو ملف نسخة.</li></ul><div id="saveActs"></div><h3>نسخ الأيام السابقة</h3><div id="copies">جارٍ التحميل…</div>')
  const host=$('saveActs'),copies=$('copies')
  if(!storageOK){$('saveHead').textContent='الحفظ متوقف في هذا المتصفح';$('saveInfo').textContent='اسمح بتخزين بيانات الموقع أو أغلق وضع التصفّح الخاص.'}
  else $('saveInfo').textContent=s.score+' ★ • '+Object.keys(s.record).length+' جولة'+(linked()?' • الحفظ السحابي مفعّل':' • الحفظ السحابي غير مفعّل')
  action(linked()?'إدارة الحفظ السحابي':'تفعيل الحفظ السحابي',()=>go('/profile/?sync=1'),linked()?'':'primary',host)
  action('تنزيل ملف نسخة احتياطية',save,'',host)
  const input=drill.node('input');Object.assign(input,{type:'file',accept:'.json,application/json',hidden:true});host.append(input)
  action('استرجاع من ملف',()=>linked()?blocked():input.click(),'',host)
  input.onchange=async()=>{
   const file=input.files[0];input.value='';if(!file)return
   try{
    if(file.size>3e6)throw Error('size')
    const body=JSON.parse(await file.text());if(!['wordhop','englinoza'].includes(body.app))throw Error('app')
    keep.check(body.data);replace(body.data,'ملف بتاريخ '+when(Number(body.at)||0))
   }catch{plus.toast('الملف غير صالح أو تالف')}
  }
  action('نقل التقدّم من رابط WordHop القديم',()=>go('/move/'),'',host)
  action('رجوع لملفي',()=>stepper.up('/profile/'),'muted')
  await keep.mirror()
  const rows=await keep.list().catch(()=>[])
  if(!copies.isConnected)return
  copies.textContent=rows.length?'':'لا توجد نسخ سابقة بعد.'
  for(const r of rows){const el=drill.node('div','step');el.append(drill.node('span','',when(r.at)),drill.node('bdi','',stars(r.data)+' ★'));copies.append(el);action('استرجاع',()=>linked()?blocked():replace(r.data,'نسخة '+when(r.at)),'muted',el)}
 }
 const blocked=()=>plus.toast('جهازك مرتبط بالسحابة، ونسختك تُسترجع منها تلقائياً')
 function replace(data,label){
  if(!confirm(label+' • '+stars(data)+' نجمة. ستحلّ محل تقدّمك الحالي في هذا المتصفح ('+s.score+' نجمة). متأكد؟'))return
  keep.archive().then(()=>{keep.put(data);stepper.swap('/profile/')}).catch(()=>plus.toast('تعذّر الاسترجاع ولم يتغيّر شيء'))
 }
 function save(){
  const data=keep.current();delete data.whVault1
  const url=URL.createObjectURL(new Blob([JSON.stringify({app:'englinoza',v:1,at:Date.now(),data})],{type:'application/json'}))
  const a=document.createElement('a');a.href=url;a.download='englinoza-backup-'+dateLabel(day())+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
  plus.toast('احتفظ بالملف في مكان خاص، فهو يفتح تقدّمك كاملاً')
 }
 return {show}
})()
