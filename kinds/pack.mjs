// Reads the lists of this folder for the section "word types", and checks every line of them.
// node kinds/pack.mjs lists what is wrong. The build does the same and stops if something is.
import {readFileSync} from 'node:fs'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {dirname} from 'node:path'
const here=dirname(fileURLToPath(import.meta.url))+'/',site=here+'../public/'
const lines=f=>readFileSync(here+f+'.txt','utf8').split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith('//'))
const words=t=>t.split(/\s+/).filter(Boolean)
const inflect=Function(readFileSync(site+'inflect.js','utf8')+';return inflect')()
export const bank=()=>Function(readFileSync(site+'words.js','utf8')+';return bank')()
const codes=['A1','A2','B1','B2','C1','C2'],sizes=[380,360,360,350,300,250]
export function pack(){
 const faults=[],bad=(f,t)=>faults.push('kinds/'+f+'.txt: '+t),arabic=/[\u0621-\u064a]/
 const groups=bank(),all=groups.flat(),at=new Map(all.map(([w],i)=>[w.toLowerCase(),i]))
 // One letter for each word of the site, in its order. A capital letter marks a word that is always of that type.
 const letters={verb:'v',noun:'n',adjective:'a',adverb:'r',other:'x'},types=Array(all.length).fill('')
 let kind=''
 for(const l of lines('types')){
  if(l[0]==='#'){kind=letters[l.slice(2)];if(!kind)bad('types','unknown type '+l);continue}
  for(const item of words(l)){
   const w=item.replace('*',''),i=at.get(w.toLowerCase())
   if(i===undefined||all[i][0]!==w)bad('types',w+' is not in public/words.js')
   else if(types[i])bad('types',w+' is there twice')
   else types[i]=item.endsWith('*')?kind.toUpperCase():kind
  }
 }
 all.forEach(([w],i)=>{if(!types[i])bad('types',w+' has no type')})
 const typeOf=w=>types[at.get(w.toLowerCase())]?.toLowerCase()
 // word=Arabic, or a word of the site that has the wanted type there.
 const read=(f,text,type)=>{
  const [w,ar]=text.split('=')
  if(ar)return [w,ar]
  if(typeOf(w)!==type)bad(f,w+' needs its Arabic, it is '+(typeOf(w)||'not a word')+' in words.js, not '+type)
  return [w,all[at.get(w.toLowerCase())]?.[1]||'']
 }
 const unique=(f,rows,key)=>{const seen=new Set();for(const r of rows){const k=key(r);if(seen.has(k))bad(f,k+' is there twice');seen.add(k)}return rows}
 const irregular=unique('irregular',lines('irregular').map(l=>{
  const [w,past,part,ar]=l.split('|')
  if(!part)bad('irregular',l+' needs three forms')
  return [w,past,part,read('irregular',ar?w+'='+ar:w,'v')[1]]
 }),r=>r[0]+' '+r[1])
 const plurals=unique('plurals',lines('plurals').map(l=>{
  const [w,many,rule,ar]=l.split('|')
  if(!/^[iyfosulr]$/.test(rule||''))bad('plurals',l+' has no rule')
  if(/^[ysr]$/.test(rule)&&inflect.plural(w)!==many)bad('plurals',w+' should be '+inflect.plural(w))
  return [w,many,rule,read('plurals',ar?w+'='+ar:w,'n')[1]]
 }),r=>r[0])
 const degrees=[]
 let rule=''
 for(const l of lines('degrees')){
  if(l[0]==='#'){rule=l[2];continue}
  if(rule==='i'){const p=l.split(' '),[w,ar]=read('degrees',p[0],typeOf(p[0]));if(p.length!==3)bad('degrees',l);degrees.push([w,p[1],p[2],'i',ar])}
  else for(const x of words(l)){const [w,ar]=read('degrees',x,'a');degrees.push([w,...inflect.degree(w,rule),rule,ar])}
 }
 unique('degrees',degrees,r=>r[0])
 const countable=[],single=[]
 let part=''
 for(const l of lines('countable')){
  if(l[0]==='#'){part=l.slice(2);continue}
  if(part==='no'){const [w,how]=l.split('|');if(!how?.includes(w))bad('countable',l+' does not show how to count it');countable.push([w,how,read('countable',w,'n')[1]])}
  if(part==='yes')for(const w of words(l))countable.push([w,'',read('countable',w,'n')[1]])
  if(part==='never')for(const w of words(l)){if(!at.has(w.toLowerCase()))bad('countable',w+' is not in public/words.js');single.push(w)}
 }
 unique('countable',countable,r=>r[0])
 const endings=lines('endings').map(l=>{const [t,end,list]=l.split('|');return [t,end,words(list).map(w=>{if(typeOf(w)!==t)bad('endings',w+' is '+typeOf(w)+', not '+t);return [w,all[at.get(w)]?.[1]]})]})
 const opposites=[]
 for(const l of lines('opposites')){
  if(l[0]==='#'){kind=l[2];continue}
  const [a,b,groups='']=l.split('|');opposites.push([kind,...read('opposites',a,kind),...read('opposites',b,kind),groups])
 }
 unique('opposites',opposites.flatMap(r=>[[r[0],r[1]],[r[0],r[3]]]),r=>r.join(' '))
 const families=lines('families').map(l=>{
  const cols=l.split('|')
  if(cols.length!==4)bad('families',l+' needs four parts')
  return cols.map((c,k)=>c==='-'?[]:c.split('/').map(x=>read('families',x,'vnar'[k])))
 })
 unique('families',families,f=>f.map(c=>c.map(x=>x[0])).join('|'))
 const sentences=unique('sentences',lines('sentences').map(l=>{
  const [level,text,why,extra='']=l.split('|'),a=text.match(/\[(.+?)\]/)?.[1],low=a?.[0].toUpperCase()===a?.[0]
  const k=families.findIndex(f=>f.some(c=>c.some(x=>x[0]===a?.toLowerCase())))
  if(!a||!/^[123]$/.test(level)||!/^[anvr]\d$/.test(why||'')||k<0){bad('sentences',l);return [1,'','',[],'']}
  const own=families[k].findIndex((c,i)=>'vnar'[i]===why[0]&&c.some(x=>x[0]===a.toLowerCase()))
  if(own<0)bad('sentences',a+' is not of the type in the reason '+why+': '+l)
  const more=extra.replace('=','').split(',').filter(Boolean)
  const others=extra[0]==='='?more:[...(families[k][own]||[]).map(x=>x[0]),...families[k].flatMap((c,i)=>i===own||!c.length?[]:[c[0][0]]),...more]
  const wrong=[...new Set(others)].filter(w=>w!==a.toLowerCase()).slice(0,3)
  if(wrong.length<2)bad('sentences',a+' needs more choices: '+l)
  return [+level,text.replace(/\[.+?\]/,'___'),a,wrong.map(w=>low?w[0].toUpperCase()+w.slice(1):w),why]
 }),r=>r[1])
 // Words of the first release have no example of their own. For those with one clear type, seen holds the
 // place of another word's example that uses them, as "level:row" of the lists in public/examples/.
 const samples=codes.map((c,k)=>{const map=JSON.parse(readFileSync(site+'examples/'+c+'.json','utf8'));return groups[k].slice(sizes[k]).map(([w])=>map[w][0].toLowerCase())})
 const seen=groups.map((g,k)=>g.slice(0,sizes[k]).map(([w],i)=>{
  if(!/[A-Z]/.test(types[at.get(w.toLowerCase())]))return 0
  const test=new RegExp('\\b'+w.toLowerCase()+'\\b')
  for(const from of [k,0,1,2,3,4,5]){const row=samples[from].findIndex(t=>t.length<90&&test.test(t));if(row>=0)return from+':'+row}
  return 0
 }))
 for(const [f,rows] of Object.entries({irregular,plurals,degrees,opposites}))for(const r of rows)if(!arabic.test(r.at(f==='opposites'?-2:-1)))bad(f,r[0]+' has no Arabic')
 return {faults,data:{types:types.join(''),irregular,plurals,degrees,countable,single,endings,opposites,families,sentences,seen}}
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
 const {faults,data}=pack()
 faults.forEach(f=>console.log(f))
 console.log(Object.entries(data).map(([k,v])=>k+' '+v.length).join(', ')+', '+faults.length+' problems')
 process.exitCode=faults.length?1:0
}
