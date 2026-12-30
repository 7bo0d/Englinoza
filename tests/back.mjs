import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {test} from 'node:test'
const code=readFileSync('public/back.js','utf8')+'\n;stepper'
const nap=(n=5)=>new Promise(r=>setTimeout(r,n))
// A small browser tab: its history, its storage and the page that is open now.
function tab(){
 const t={entries:[],now:-1,store:{},page:null,asked:[],answer:true}
 const show=(path,referrer)=>{
  const listeners={},page=t.page={path,listeners,scrollY:0}
  const on=(type,fn)=>(listeners[type]??=[]).push(fn)
  const url=new URL(path,'https://site.test')
  const win={addEventListener:on,confirm:m=>{t.asked.push(m);return t.answer},scrollTo:(x,y)=>{page.scrollY=y},get scrollY(){return page.scrollY}}
  const history={get state(){return t.entries[t.now].state},get length(){return t.entries.length},
   pushState(state){t.entries.length=++t.now;t.entries.push({path,state,page})},replaceState(state){t.entries[t.now].state=state},
   go(n){setTimeout(()=>{const e=t.entries[t.now+n];if(!e)return;const same=e.page===t.page
    if(!same)fire('pagehide',{});t.now+=n
    if(same)fire('popstate',{state:e.state});else{const p=e.path;e.page=null;show(p,'');e.page=t.page}})},back(){this.go(-1)}}
  const leave=(to,swap)=>{fire('pagehide',{});if(!swap)t.entries.length=++t.now;t.entries[t.now]={path:to,state:null};show(to,url.href);t.entries[t.now].page=t.page}
  const location={pathname:url.pathname,search:url.search,hash:'',origin:url.origin,assign:p=>leave(p),replace:p=>leave(p,true)}
  const fire=(type,e)=>{for(const fn of listeners[type]||[])fn(e)}
  Object.assign(page,{location,history,fire,run(){page.step=runInNewContext(code,{window:win,history,location,setTimeout:(f,n)=>{const id=setTimeout(f,n);id.unref();return id},clearTimeout,JSON,
   document:{referrer,body:{dataset:{screen:'x'}},addEventListener:on,getElementById:id=>id==='lab'?{}:null,querySelector:()=>null},
   sessionStorage:{getItem:k=>t.store[k]??null,setItem:(k,v)=>{t.store[k]=v}}})}})
  if(t.entries[t.now].page===undefined||t.entries[t.now].page===null)t.entries[t.now].page=page
  page.run()
 }
 t.start=path=>{t.entries.length=++t.now;t.entries.push({path,state:null});show(path,'')}
 return t
}
const back=async t=>{await nap(360);t.page.step.back();await nap(15)}

test('screens inside a page go back one at a time and leave the history level',async()=>{
 const t=tab();t.start('/');t.page.location.assign('/writing/')
 const s=t.page.step,seen=[],home=()=>{s.root();seen.push('home')},levels=()=>{s.open('levels',home);seen.push('levels')},write=()=>{s.open('pen',levels);seen.push('pen')}
 home();levels();write();write()
 assert.deepEqual([t.now,t.entries.length,t.page.history.state.step],[3,4,2])
 await back(t);assert.equal(seen.at(-1),'levels');assert.equal(t.now,2)
 write();t.page.history.back();await nap(15);assert.equal(seen.at(-1),'levels','the button of the browser does the same')
 // Returning to the first screen by another button also takes the steps away.
 write();home();await nap(25);assert.deepEqual([t.now,t.page.history.state.step],[1,0])
 await back(t);assert.equal(t.page.location.pathname,'/')
})
test('an unfinished exam part asks before it is left',async()=>{
 const t=tab();t.start('/');t.page.location.assign('/det/?task=mock')
 let drawn=0;const s=t.page.step;s.open('task',()=>drawn++,'sure?')
 t.answer=false;t.page.history.back();await nap(15);assert.deepEqual([drawn,t.asked.length,t.page.history.state.step],[0,1,1])
 t.answer=true;await back(t);assert.deepEqual([drawn,t.asked.length,t.page.history.state.step],[1,2,0])
})
test('a page that was opened directly goes to its section, then home',async()=>{
 const t=tab();t.start('/grammar/?topic=articles')
 await back(t);assert.equal(t.page.location.pathname+t.page.location.search,'/grammar/')
 await back(t);assert.equal(t.page.location.pathname,'/');assert.equal(t.entries.length,1)
})
test('"all topics" returns to the list that was left, at the same place',async()=>{
 const t=tab();t.start('/');t.page.location.assign('/grammar/');t.page.scrollY=900
 t.page.location.assign('/grammar/?topic=a');t.page.location.assign('/grammar/?topic=b')
 t.page.step.up('/grammar/');await nap(15)
 assert.deepEqual([t.now,t.page.location.search,t.page.step.y()],[1,'',900])
 await back(t);assert.equal(t.page.location.pathname,'/')
 // Not behind us: it is opened.
 t.page.step.up('/games/');await nap(15);assert.equal(t.page.location.pathname,'/games/')
})
