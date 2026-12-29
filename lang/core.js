// Turns one Arabic interface text into English. Shared by the browser (engine.js) and the checks (check.mjs).
// find(text, arabicNotes) gives {text, note, hide} or null when the dictionary does not know the text.
const language=({ui,notes,patterns})=>{
 const letters=/[\u0621-\u064a\u0671-\u06d3]/
 const number=/\d+(?:[.,:]\d+)*/g
 const edges=/^([^\p{L}\p{N}«("'“{]*)(.*?)([^\p{L}\p{M}\p{N}»)"'”.؟?!:،,؛;%…}]*)$/su
 const digits=t=>t.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/[\u200e\u200f\u061c]/g,'')
 const plain=t=>digits(t).replace(/،/g,',').replace(/؛/g,';').replace(/؟/g,'?').replace(/٪/g,'%').replace(/←/g,'→')
 const hash=t=>{
  let a=0xdeadbeef,b=0x41c6ce57
  for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
  a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909)
  b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909)
  return (4294967296*(2097151&b)+(a>>>0)).toString(36)
 }
 const keyOf=t=>hash(digits(t).replace(number,'#').replace(/\s+/g,' '))
 // # is the next number, #2 the second one, {} and {2} the same for texts, [day|days] follows the last value.
 const fill=(english,nums,parts=[])=>{
  let n=0,p=0,last
  return english.replace(/#(\d?)|\{(\d?)\}|\[([^\]|]*)\|([^\]]*)\]/g,(m,k,j,one,many)=>one!==undefined?+last===1?one:many:last=j!==undefined?parts[j?j-1:p++]:nums[k?k-1:n++])
 }
 const rules=patterns.map(([key,english,note])=>{
  const kinds=[]
  const source=key.replace(/[.*+?^$()|[\]\\]/g,m=>m==='*'?m:'\\'+m).replace(/#|\{\*?\}/g,m=>{kinds.push(m);return m==='#'?'(\\d+(?:[.,:]\\d+)*)':'(.*?)'})
  return {test:RegExp('^'+source+'$','s'),kinds,english,note}
 })
 function find(text,arabicNotes,scope,depth=0){
  const [,before,core,after]=text.match(edges)
  if(!letters.test(core))return {text:plain(text)}
  const wrap=t=>plain(before)+t+plain(after),clean=digits(core).replace(/\s+/g,' '),nums=clean.match(number)||[]
  const same=t=>t==='='?core:fill(t,nums)
  const key=keyOf(clean),scoped=scope&&keyOf(scope+' '+clean)
  const note=scoped&&notes[scoped]||notes[key]
  if(ui[key]&&!(scoped in notes))return {text:wrap(same(ui[key]))}
  if(note)return arabicNotes?{text,note:1}:note==='-'?{text:'',note:1,hide:1}:{text:wrap(same(note)),note:1}
  if(depth>4)return null
  for(const r of rules){
   const m=clean.match(r.test)
   if(!m)continue
   const got=[[],[]];let noted=r.note
   if(!r.kinds.every((k,i)=>{
    const v=m[i+1]
    if(k==='#')return got[0].push(v)
    const part=k==='{*}'||!letters.test(v)?{text:k==='{*}'?v:plain(v)}:find(v,arabicNotes,null,depth+1)
    if(part)noted||=part.note
    return part&&got[1].push(part.text)
   }))continue
   if(r.note&&arabicNotes)return {text,note:1}
   return {text:wrap(fill(r.english,...got)),note:noted}
  }
  for(const cut of [' • ',' | ',' — ',' ← ','\n']){
   if(!core.includes(cut))continue
   const parts=core.split(cut).map(t=>find(t,arabicNotes,null,depth+1))
   if(parts.every(Boolean))return {text:wrap(parts.map(p=>p.text).join(plain(cut))),note:parts.some(p=>p.note)}
  }
  return null
 }
 return {find,letters,plain,digits,number,edges,keyOf}
}
