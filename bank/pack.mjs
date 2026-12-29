// Builds the question bank of the exam section from the text files in this folder and checks every item.
// Saved progress refers to positions, so new items may only be added at the end of a file.
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname} from 'node:path'
import {createHash} from 'node:crypto'
export const here=dirname(fileURLToPath(import.meta.url))+'/'
const read=f=>existsSync(here+f)?readFileSync(here+f,'utf8'):''
const lines=f=>read(f).split('\n').map((t,i)=>[t.trim(),f+':'+(i+1)]).filter(([t])=>t&&!t.startsWith('//'))
const words=t=>t.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘]/g,"'").match(/[a-z0-9]+(?:'[a-z]+)*/g)||[]
export function pack(){
 const faults=[],need=(ok,at,what)=>{if(!ok)faults.push(at+' '+what)}
 const first=Function(read('first.js')+';return bankX')()
 const blocks=(f,mark='#')=>{const out=[];for(const [t,at] of lines(f)){if(t.startsWith(mark))out.push({head:t.slice(1).trim(),at,rows:[]});else if(out.length)out.at(-1).rows.push([t,at]);else faults.push(at+' stands before the first item')}return out}
 const four=(t,at,mixed)=>{const o=t.split('|').map(x=>x.trim());need(o.length===4&&o.every(Boolean)&&new Set(o).size===4,at,'needs four different options');if(mixed){const n=o.map(x=>x.length);need(n[0]<=Math.max(...n.slice(1))*1.9,at,'the right option is much longer than the others')}return o}

 // ---- Interactive Reading ----
 function passages(f,kind){
  return blocks(f).map(({head,at,rows})=>{
   const [level,title]=head.split('|'),p={kind,level:+level,title,text:[],gaps:[],find:[]}
   need(+level>=1&&+level<=4&&title,at,'needs a level and a title')
   for(const [t,x] of rows){
    const rest=t.slice(1).trim()
    if(t[0]==='+')p.missing=four(rest,x)
    else if(t[0]==='!')p.idea=four(rest,x,true)
    else if(t[0]==='*')p.titles=four(rest,x,true)
    else if(t[0]==='?'){const cut=rest.lastIndexOf(' = ');need(cut>0,x,'needs " = " before the words to highlight');p.find.push([rest.slice(0,cut),rest.slice(cut+3),x])}
    else p.text.push(t.replace(/\{([^}]*\/[^}]*)\}/g,(_,o)=>{const list=o.split('/');need(list.length===4&&new Set(list).size===4,x,'a gap needs four different words: '+o);p.gaps.push(list);return '{'+(p.gaps.length-1)+'}'}))
   }
   need(p.text.length===3,at,'needs three paragraphs');need(p.gaps.length>=3&&p.gaps.length<=10,at,'needs 3 to 10 gaps')
   need(p.missing&&p.idea&&p.titles&&p.find.length===2,at,'misses a question');need((p.text[1]||'').split('{gap}').length===2,at,'needs one {gap} in the second paragraph')
   if(!p.missing)return p
   const full=p.text.map(t=>t.replace(/\{(\d)\}/g,(_,k)=>p.gaps[k][0]).replace('{gap}',p.missing[0]))
   p.find=p.find.map(([q,core,x])=>{
    const home=full.filter(t=>t.includes(core));need(home.length===1,x,'the words to highlight are not in the text once: '+core)
    // The whole sentence around the answer also counts as right.
    const sentence=(home[0]||'').match(/[^.!?]+[.!?]+[”"]?(?:\s|$)|[^.!?]+$/g)?.map(s=>s.trim()).find(s=>s.includes(core))||core
    need(/\?$/.test(q),x,'the question has no question mark')
    return [q,sentence,core]
   })
   const n=words(full.join(' ')).length;need(n>=130&&n<=260,at,'has '+n+' words')
   return p
  })
 }
 // ---- Interactive Listening ----
 function talks(f,who){
  return blocks(f).map(({head,at,rows})=>{
   const cut=head.indexOf('|'),[scene,english]=head.slice(cut+1).split(' == ').map(t=>t.trim()),c={who,voice:head.slice(0,cut).trim(),scene,story:'',fill:[],turns:[]}
   need(/^[fm]$/.test(c.voice)&&scene&&english,at,'needs a voice and the scene in both languages');c.english=english
   for(const [t,x] of rows){
    const rest=t.slice(1).trim()
    if(t[0]==='-'){const [start,answer,ideas]=rest.split(' > ').map(s=>s.trim());need(ideas,x,'needs start > ending > ideas');const list=(ideas||'').split(';');need(list.every(k=>k.split('|').some(w=>(' '+words(answer||'').join(' ')+' ').includes(' '+w.toLowerCase().replace(/[’]/g,"'")))),x,'the model ending does not contain its own ideas: '+ideas);c.fill.push([start,answer,list])}
    else if(t[0]==='@')c.turns.push([rest])
    else if(t[0]==='='){need(c.turns.at(-1)?.length===1,x,'an answer without a line before it');c.turns.at(-1)?.push(rest)}
    else if(/^[rspfx]\| /.test(t)){need(c.turns.at(-1)?.length>1,x,'a weaker reply before the best one');c.turns.at(-1)?.push(t[0]+'|'+t.slice(3))}
    else if(t[0]==='$')c.summary=rest
    else if(t[0]==='%')c.keys=rest.split(';')
    else c.story+=(c.story?' ':'')+t
   }
   need(c.fill.length>=3&&c.fill.length<=4,at,'needs three or four sentences to complete');need(c.turns.length>=5&&c.turns.length<=6,at,'needs five or six replies')
   for(const t of c.turns)need(t.length===5&&new Set(t.slice(1).map(x=>x.replace(/^[rspfx]\|/,''))).size===4,at,'needs four different replies after: '+t[0])
   need(c.summary&&c.keys?.length>=5,at,'needs a summary with ideas')
   const said=words(c.summary||'')
   for(const k of c.keys||[])need(k.split('|').some(w=>(' '+said.join(' ')+' ').includes(' '+w.toLowerCase())),at,'the model summary misses its own idea: '+k)
   return c
  })
 }
 const levelled=(f,n)=>lines(f).map(([t,at])=>{const r=t.split('|');need(r.length>=n&&r.length<=n+1,at,'needs '+n+' parts');return [r,at]})
 const cloze=levelled('cloze.txt',3).map(([[title,level,text],at])=>{const n=text.match(/[^.!?]+[.!?]+/g)?.length;need(n>=5,at,'needs five sentences or more');need(/^[1-4]$/.test(level),at,'needs a level');return [title,text,+level]})
 const dictation=levelled('dictation.txt',2).map(([[text,level],at])=>{need(/^[1-4]$/.test(level)&&/[.?!]$/.test(text),at,'needs a full sentence and a level');return [text,level]})
 const blanks=levelled('blanks.txt',4).map(([[text,level,ar,flag],at])=>{
  const w=text.match(/\{(\w+)\}/g);need(w?.length===1&&w[0].length>=6,at,'needs one word in brackets');need(/^[1-4]$/.test(level)&&/[\u0621-\u064a]/.test(ar)&&/^[sc]?$/.test(flag),at,'has a wrong level, meaning or mark');return flag?[text,level,ar,flag]:[text,level,ar]})
 const fakes={};for(const {head,rows} of blocks('fakes.txt'))fakes[head]=rows.flatMap(([t])=>t.split(/\s+/)).filter(w=>/^[a-z]+$/.test(w))
 const writing=blocks('writing.txt').map(({head,at,rows})=>{
  const x=[head,'',[]];let model
  for(const [t,y] of rows){if(t[0]==='~')x[1]=t.slice(1).trim();else if(t[0]==='=')model=t.slice(1).trim();else{const cut=t.lastIndexOf('|');need(cut>0&&/[?.]$/.test(t),y,'needs words|question');x[2].push([t.slice(0,cut),t.slice(cut+1)])}}
  need(x[1]&&x[2].length===3,at,'needs a follow-up and three themes');if(model){need(words(model).length>=110,at,'has a short model answer');x.push(model)}
  return x
 })
 const speaking=[];for(const [t,at] of lines('speaking.txt')){if(t[0]==='='){speaking.at(-1).model=t.slice(1).trim();continue}const [q,...points]=t.split('|');need(points.length>=3&&points.length<=4&&points.every(p=>p.endsWith('?')),at,'needs three or four questions');speaking.push({q,points})}
 const talk=blocks('talk.txt').map(({head,at,rows})=>{const [name,open]=head.split('|'),next=rows.map(([t])=>t.split('|'));need(open&&next.length===3&&next.every(n=>n.length===2),at,'needs an opening and three pairs');return {name,open,next}})
 const samples=lines('samples.txt').map(([t])=>t)
 const photos=lines('photos.txt').map(([t,at])=>{const [file,keys,model]=t.split('|').map(x=>x.trim());need(existsSync(here+'../public/photos/'+file+'.webp'),at,'has no picture file '+file);const list=(keys||'').split(';').map(k=>k.replaceAll('/','|')),said=words(model||'');need(list.length>=5&&said.length>=25,at,'needs five ideas and a description');for(const k of list)need(k.split('|').some(w=>(' '+said.join(' ')+' ').includes(' '+w)),at,'the description misses its own idea: '+k);return {photo:file,keys:list,model}})

 const old=Object.fromEntries(Object.entries(first).map(([k,v])=>[k,Array.isArray(v)?v.length:0]))
 const scenes=[]
 const strip=c=>{const {english,...x}=c;scenes.push([c.scene,english]);return x}
 const bank={...first,
  reading:[...first.reading,...passages('reading-facts.txt','e'),...passages('reading-stories.txt','n')],
  listening:[...first.listening,...talks('listening-professor.txt','professor').map(strip),...talks('listening-student.txt','student').map(strip)],
  cloze:[...first.cloze,...cloze],dictation:[...first.dictation,...dictation],
  writing:[...first.writing,...writing],speaking:[...first.speaking,...speaking],talk:[...first.talk,...talk],samples:[...first.samples,...samples],
  photos:[...first.photos,...photos]}
 for(const [k,list] of Object.entries({reading:bank.reading.map(x=>x.title),cloze:bank.cloze.map(x=>x[0]),dictation:bank.dictation.map(x=>x[0]),blanks:blanks.map(x=>x[0]),writing:bank.writing.map(x=>x[0]),speaking:bank.speaking.map(x=>x.q),talk:bank.talk.map(x=>x.name),samples:bank.samples,photos:bank.photos.map(x=>x.model)}))for(const [i,x] of list.entries())need(list.indexOf(x)===i,k,'has the same item twice: '+x)

 // ---- the numbered tests ----
 // Each one takes its own passages, conversations, pictures and topics. The step of 7 mixes easy and hard material.
 const count=20,mix=(list,n=list.length)=>Array.from({length:n},(_,i)=>list[i*7%n])
 const at=(list,ok)=>list.flatMap((x,i)=>ok(x,i)?[i]:[])
 const facts=at(bank.reading,(x,i)=>x.kind==='e'&&(i>=old.reading||i===8)),stories=at(bank.reading,(x,i)=>x.kind==='n'&&i>=old.reading).slice(0,count)
 const professors=at(bank.listening,(x,i)=>x.who==='professor'&&i>=old.listening),students=[...at(bank.listening,(x,i)=>x.who==='student'&&i<old.listening).slice(-2),...at(bank.listening,(x,i)=>x.who==='student'&&i>=old.listening)]
 const texts=at(bank.cloze,()=>true).slice(0,60).sort((a,b)=>bank.cloze[a][2]-bank.cloze[b][2]||a-b),pictures=at(bank.photos,x=>x.photo)
 const tests=[]
 if(!pictures.length||pictures.length>=count*4)for(let k=0;k<count;k++){
  const part=(list,n=1)=>Array.from({length:n},(_,j)=>list[k*n+j])
  tests.push({n:mix(stories)[k],e:mix(facts.slice(0,count))[k],p:mix(professors.slice(0,count))[k],s:mix(students.slice(0,count))[k],
   c:[0,1,2].map(j=>mix(texts.slice(j*count,(j+1)*count))[k]),ph:pictures.length?part(pictures,4):[],w:old.writing+20+k,sp:old.speaking+24+k,t:part(at(bank.talk,()=>true),2),ws:old.samples+2*k,ss:old.samples+2*k+1})
 }
 for(const key of ['n','e','p','s','c','ph','w','sp','t','ws']){const all=tests.flatMap(t=>t[key]);need(all.every(Number.isInteger)&&new Set(all).size===all.length,'tests','use something twice or not at all: '+key)}
 // The old sentences are numbered first, so new ones must not repeat them.
 const had=Function(readFileSync(here+'../public/det-data.js','utf8')+';return detData')()
 for(const [t] of blanks)need(!had.blanks.some(x=>x[0]===t),'blanks.txt','repeats an older sentence: '+t)
 return {bank,blanks,fakes,tests,scenes,small,faults}
}
// ---- recorded voices ----
// One entry per file: name, voice and text. The recorder and the build both use this list.
export const voices={f:'af_heart',m:'am_michael',pf:'bf_emma',pm:'bm_george',story:'af_bella'}
export const small=['I see.','That is interesting.','Thank you.','Good to know.','Right.']
export function speech({bank}){
 const out=[],add=(file,voice,text)=>out.push({file,voice,text,hash:createHash('sha256').update(voice+'|'+text).digest('hex').slice(0,12)})
 const mixed=['f','pm','m','pf']
 bank.dictation.forEach(([t],i)=>add('d'+i,voices[mixed[i%4]],t))
 bank.listening.forEach((c,i)=>{add('l'+i,voices.story,c.story);c.turns.forEach(([t],k)=>{if(t)add('l'+i+'-'+k,voices[(c.who==='professor'?'p':'')+c.voice],t)})})
 bank.talk.forEach((t,i)=>{
  add('t'+i+'-a',voices.f,'Hello! Let us talk about '+t.name+'. '+t.open);add('t'+i+'-b',voices.f,'Thank you. Now I would like to talk about '+t.name+'. '+t.open)
  t.next.forEach((pair,k)=>pair.forEach((q,h)=>add('t'+i+'-'+(k+1)+'eh'[h],voices.f,small[(i+k)%small.length]+' '+q)))
 })
 return out
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const p=pack();p.faults.forEach(f=>console.log(f))
 const b=p.bank,q={'reading passages':b.reading.length,'conversations':b.listening.length,'replies':b.listening.reduce((n,c)=>n+c.turns.length,0),'texts to complete':b.cloze.length,'dictation':b.dictation.length,'fill in the blanks (new)':p.blanks.length,'fake words (new)':Object.values(p.fakes).flat().length,'writing':b.writing.length,'speaking cards':b.speaking.length,'interview topics':b.talk.length,'samples':b.samples.length,'pictures':b.photos.length,'full tests':p.tests.length,'recordings':speech(p).length}
 for(const [k,n] of Object.entries(q))console.log(String(n).padStart(5)+' '+k)
 console.log(p.faults.length+' problems');process.exitCode=p.faults.length?1:0
}
