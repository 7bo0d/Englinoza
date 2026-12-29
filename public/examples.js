// Stable word indices keep previous rounds and review cards usable.
const originalSizes=[380,360,360,350,300,250]
const exampleCache=new Map(),exampleLists={}
function examplesFor(level){
 if(!exampleCache.has(level)){
  const task=fetch('/examples/'+codes[level]+'.json').then(res=>{
   if(!res.ok)throw Error('examples')
   return res.json()
  }).then(map=>{
   const rows=bank[level].slice(originalSizes[level]).map(([word])=>map[word])
   if(rows.some(r=>!Array.isArray(r)||r.length!==2))throw Error('incomplete')
   return exampleLists[level]=rows
  }).catch(e=>{exampleCache.delete(level);throw e})
  exampleCache.set(level,task)
 }
 return exampleCache.get(level)
}
function sample(level,index,anchor,visible){
 document.getElementById('contextExample')?.remove()
 if(level<0||index<originalSizes[level])return
 const box=document.createElement('aside')
 box.id='contextExample'
 anchor.after(box)
 const task=examplesFor(level)
 if(!visible){task.catch(()=>{});return}
 box.textContent='جارٍ تحميل المثال…'
 task.then(rows=>{
  if(!box.isConnected)return
  const [en,ar]=rows[index-originalSizes[level]]
  const line=document.createElement('div'),translation=document.createElement('div'),term=document.createElement('mark')
  line.lang='en';line.dir='ltr'
  const word=bank[level][index][0],i=en.toLowerCase().search(new RegExp('\\b'+word+'\\b'))
  term.textContent=en.slice(i,i+word.length)
  line.append(en.slice(0,i),term,en.slice(i+word.length))
  translation.textContent=ar;translation.dataset.translation=''
  box.replaceChildren(line,translation)
  const play=action('اسمع الجملة',()=>narrator.speak(en,()=>play.textContent='تعذّر النطق، جرّب مرّة ثانية'),'',box)
 }).catch(()=>{
  box.textContent='المثال يحتاج اتصالاً أول مرة. '
  action('إعادة المحاولة',()=>sample(level,index,anchor,true),'',box)
 })
}
