// Runs in the page head, before anything is drawn, and only when the visitor chose English.
// whLang '1' = English site with Arabic explanations, '2' = everything in English.
const root=document.documentElement,words=language(DATA)
root.lang='en';root.dir='ltr'
let arabicNotes=localStorage.whLang==='1'
// Word meanings, exercise sentences and players' names are shown exactly as in the Arabic site.
const content='script,style,textarea,[translate=no],#answers,#term,#gMean,#gRight,#gLeft,#gBank,#gLine,#meaning,#playerLabel,#myName,#nick,#dailyNick,#deviceName,.entry,.starRow,.content'
const wrote=new WeakMap(),notes=new WeakMap(),missed=new Set()
const names=['placeholder','aria-label','title','alt']
const wanted=/[\u0600-\u06ff←]/
function direct(box,text){
 // The bullet or number of a list item follows the direction of the list, not of the item.
 if(box.tagName==='LI'&&/^(UL|OL)$/.test(box.parentElement?.tagName))box=box.parentElement
 if(box.dir==='rtl'||!box.hasAttribute('dir')&&words.letters.test(text))box.dir='auto'
}
function render(node,source){
 const box=node.parentElement,r='translation' in box.dataset?{text:source.trim(),note:1,hide:!arabicNotes}:words.find(source.trim(),arabicNotes,box.tagName==='DD'&&'dd')
 // A translation that English readers do not need is hidden with its box, or emptied when the box holds more.
 const alone=box.childNodes.length===1
 box.classList.toggle('noArabic',!!r?.hide&&alone)
 if(!r){missed.add(source.trim());direct(box,source);return}
 if(r.note){notes.set(node,source);offer()}
 let out=r.hide?alone?source:'':source.match(/^\s*/)[0]+r.text+source.match(/\s*$/)[0]
 // An Arabic explanation after an English label on the same line keeps its own direction.
 if(r.note&&!r.hide&&words.letters.test(out)&&node.previousSibling)out='\u2067'+out+'\u2069'
 wrote.set(node,out)
 if(out!==node.data)node.data=out
 direct(box,out)
}
// While the page is still arriving, the last text on it may be only half there.
const unfinished=node=>{
 if(document.readyState!=='loading')return false
 for(let n=node;n;n=n.parentNode)if(n.nextSibling)return false
 return true
}
let waiting=null
function text(node){
 const now=node.data,box=node.parentElement
 if(!box||wrote.get(node)===now)return
 notes.delete(node)
 if(!wanted.test(now)){if(now.trim())box.classList.remove('noArabic');return}
 if(unfinished(node)){waiting=node;return}
 if(box.closest(content))return direct(box,now)
 render(node,now)
}
function attributes(el){
 for(const name of names){
  const value=el.getAttribute(name)
  if(!value||!wanted.test(value)||el.closest('[translate=no]'))continue
  const r=words.find(value,false)
  if(r)el.setAttribute(name,r.text);else missed.add(value)
 }
}
const every=(host,fn)=>{const w=document.createTreeWalker(host,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);while(w.nextNode())fn(w.currentNode)}
const visit=node=>node.nodeType===3?text(node):node.nodeType===1&&attributes(node)
function added(node){visit(node);if(node.nodeType===1)every(node,visit)}
new MutationObserver(list=>{
 if(waiting){const node=waiting;waiting=null;text(node)}
 for(const m of list){
  if(m.type==='childList')m.addedNodes.forEach(added)
  else visit(m.target)
 }
}).observe(document,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:names})
added(root)
document.addEventListener('DOMContentLoaded',()=>{if(waiting){const node=waiting;waiting=null;text(node)}if(button)place()})
// Explanations can switch language in place, without losing the exercise on the page.
let button=null
const label=()=>{button.textContent=arabicNotes?'Explain in English':'اشرح بالعربي';button.lang=arabicNotes?'en':'ar'}
function place(){
 const crumb=document.querySelector('main .crumb'),main=document.querySelector('main')
 if(button.isConnected||!main)return
 if(crumb)crumb.append(button);else main.prepend(button)
}
function offer(){
 if(!button){
  button=document.createElement('button')
  button.id='explainIn';button.type='button';button.translate=false
  button.onclick=()=>{
   arabicNotes=!arabicNotes;label()
   every(document.body,node=>{if(notes.has(node))render(node,notes.get(node))})
  }
  label()
 }
 place()
}
// Text that leaves the page: dialogs of the browser, sharing and copying.
const english=t=>typeof t==='string'&&wanted.test(t)&&words.find(t,false)?.text||t
for(const name of ['confirm','prompt','alert']){const old=window[name];window[name]=(t,...rest)=>old.call(window,english(t),...rest)}
if(navigator.share){const share=navigator.share.bind(navigator);navigator.share=o=>share({...o,text:english(o.text)})}
if(navigator.clipboard?.writeText){const copy=navigator.clipboard.writeText.bind(navigator.clipboard);navigator.clipboard.writeText=t=>copy(english(t))}
window.whMissed=missed
