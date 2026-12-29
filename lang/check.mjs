// node lang/check.mjs : lists Arabic texts in public/ that have no English in this folder.
import {script,scripts,pages,load,pieces} from './extract.mjs'
import {pack,core} from './pack.mjs'
import {pack as questions} from '../bank/pack.mjs'
const {data,faults,size}=pack(),{find,letters}=core(data),missing=new Map()
faults.forEach(f=>console.log(f))
const need=(file,text)=>{
 // A changing part is tried as a number, a letter and a word, since the text around it decides what it can be.
 const samples=text.includes('{}')?['7','A','x 7'].map(v=>text.replaceAll('{}',v)):[text]
 if(!samples.some(t=>find(t,false)))missing.set(text,file)
}
const cell=(file,text)=>{if(letters.test(text||''))need(file,text.trim())}
for(const f of scripts()){
 const {found,tables}=script(load(f))
 for(const t of found)if(!/\|.*\|/.test(t))need(f,t);else cell(f,t.split('|').at(-1))
 // In exercise tables only the explanation, the last column, is translated. Sentences to translate are content.
 if(/^(lab|mistakes|exam-coach)\.js$/.test(f))for(const t of tables)for(const row of t.trim().split('\n'))cell(f,row.split('|').at(-1))
 if(f==='grammar-data.js')for(const row of tables[0].trim().split('\n').filter(Boolean)){
  if(row[0]==='#'){const [,,title,,...rules]=row.split('|');[title,...rules].forEach(t=>cell(f,t))}else cell(f,row.split('|').at(-1))
 }
}
// Situations of the conversations, including those of the first release.
for(const c of questions().bank.listening)need('bank',c.scene)
for(const f of pages()){
 const html=load(f).replace(/<dd>/g,'<dd>dd ')
 for(const t of pieces(html))need(f,t)
}
for(const [text,file] of missing)console.log(file+': '+text)
console.log(size+' texts in the dictionaries, '+missing.size+' without English')
process.exitCode=missing.size||faults.length?1:0
