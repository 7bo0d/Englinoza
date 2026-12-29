// Reads the dictionaries: ui*.txt is the interface, notes*.txt holds explanations, which can stay in Arabic.
// One text per line, written as: Arabic == English. The English side may also be:
//   -  hide the text in English, for translations of a sentence that is already in English
//   =  keep the Arabic text in every language
import {readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname} from 'node:path'
import {pack as questions} from '../bank/pack.mjs'
export const here=dirname(fileURLToPath(import.meta.url))+'/'
const file=f=>readFileSync(here+f,'utf8')
export const core=Function(file('core.js')+';return language')()
export const engine=()=>file('core.js')+'\n'+file('engine.js')
export function pack(){
 const {digits,number,edges,keyOf}=core({ui:{},notes:{},patterns:[]})
 const ui={},notes={},patterns=[],from={},faults=[]
 // The situations of the conversations are written in both languages in the folder bank/.
 const scenes=questions().scenes.map(([arabic,english])=>arabic+' == '+english).join('\n'),text=f=>f==='ui-scenes.txt'?scenes:file(f)
 for(const f of [...readdirSync(here),'ui-scenes.txt'].filter(f=>/^(ui|notes).*\.txt$/.test(f)).sort()){
  const note=f.startsWith('notes')
  text(f).split('\n').forEach((line,i)=>{
   if(!line.trim()||line.startsWith('//'))return
   const at=f+':'+(i+1),cut=line.indexOf(' == ')
   if(cut<0)return faults.push(at+' has no " == "')
   const [,,arabic]=digits(line.slice(0,cut).trim()).match(edges),raw=line.slice(cut+4).trim()
   let english='-='.includes(raw)?raw:raw.match(edges)[2]
   if(!english)return faults.push(at+' has no English text')
   // The closing bracket of [day|days] is part of the text, even at the end of it.
   if(raw.endsWith(']'))english=raw.slice(raw.indexOf(english))
   if((english.match(/\[/g)||[]).length!==(english.match(/\[[^\]|]*\|[^\]]*\]/g)||[]).length)return faults.push(at+' has a broken [one|many]')
   // {*} belongs to the Arabic side only, and the English cannot use more parts than the Arabic has.
   if(english.includes('{*}')||(english.match(/\{\d?\}/g)||[]).length&&!/\{\*?\}/.test(arabic))return faults.push(at+' uses a part that the Arabic does not have')
   const nums=arabic.match(number)||[]
   const used=new Set()
   english=english.replace(number,n=>{let k=nums.findIndex((v,j)=>v===n&&!used.has(j));if(k<0)k=nums.indexOf(n);used.add(k);return k<0?n:'#'+(k+1)})
   const key=arabic.replace(number,'#')
   const twice=from[key]
   if(twice){if(twice.english!==english||twice.note!==note)faults.push(at+' repeats '+twice.at+' with another translation: '+arabic);return}
   from[key]={at,english,note}
   if(/\{\*?\}/.test(key))patterns.push([key,english,note?1:0])
   else (note?notes:ui)[keyOf(key)]=english
  })
 }
 const weight=k=>k.replace(/#|\{\*?\}/g,'').length
 patterns.sort((a,b)=>weight(b[0])-weight(a[0]))
 return {data:{ui,notes,patterns},faults,size:Object.keys(from).length}
}
