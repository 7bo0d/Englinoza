import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {test} from 'node:test'
import {pack,bank} from '../kinds/pack.mjs'
const read=f=>readFileSync('public/'+f,'utf8'),{faults,data:lists}=pack(),words=bank()
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a}
const data=[[],[],[],...words]
const {kinds,inflect}=Function('data','shuffle','fetch',read('inflect.js')+'\n'+read('kinds.js')+'\nreturn {kinds,inflect}')(data,shuffle,async()=>({ok:true,json:async()=>lists}))
await kinds.load()
test('every word has one type and every list is sound',()=>{assert.deepEqual(faults,[]);assert.equal(lists.types.length,5000)})
test('every question of the word types has one right answer and enough choices',()=>{
 let n=0
 const look=(id,least)=>{
  const it=kinds.item(id);assert.ok(it,id);n++
  assert.ok(it.q&&it.a&&it.ask&&it.tail,id);assert.ok(!/undefined|null|NaN/.test(JSON.stringify(it)),id+JSON.stringify(it))
  if(it.kind==='choice'){assert.ok(it.opts.includes(it.a),id);assert.equal(new Set(it.opts).size,it.opts.length,id);assert.ok(it.opts.length>=least&&it.opts.length<=4,id+' '+it.opts)}
  return it
 }
 lists.irregular.forEach((r,i)=>[0,1,2,3].forEach(v=>{const it=look('k:irregular:'+i+':'+v,3);if(it.opts)for(const w of it.opts)assert.ok(w===it.a||!r[v%2?2:1].split('/').includes(w),r[0]+' '+w)}))
 lists.plurals.forEach((r,i)=>look('k:plurals:'+i,1))
 lists.degrees.forEach((r,i)=>[0,1].forEach(v=>look('k:degrees:'+i+':'+v,1)))
 lists.countable.forEach((r,i)=>look('k:countable:'+i,2))
 lists.sentences.forEach((r,i)=>{const it=look('k:sentences:'+i,3);assert.ok(it.note,r[1])})
 lists.families.forEach((f,i)=>kinds.targets(f).forEach(v=>{const it=look('k:families:'+i+':'+v,3);assert.notEqual(it.q,it.a)}))
 for(let turn=0;turn<20;turn++)lists.opposites.forEach((r,i)=>[0,1].forEach(v=>{const it=look('k:opposites:'+i+':'+v,4);assert.ok(!it.opts.includes(it.q),it.q)}))
 words.forEach((g,l)=>g.forEach((w,i)=>{if(kinds.sure(l+3,i))look('k:types:'+(l+3)+':'+i,4)}))
 assert.ok(n>9000)
 for(const id of ['k:irregular:9999:0','k:nothing:1','k:types:3:99999','k:families:0:9'])assert.equal(kinds.item(id),undefined,id)
})
test('regular forms',()=>{
 for(const [w,a,b,c] of [['stop','stops','stopped','stopping'],['study','studies','studied','studying'],['play','plays','played','playing'],['watch','watches','watched','watching'],['prefer','prefers','preferred','preferring'],['visit','visits','visited','visiting'],['agree','agrees','agreed','agreeing'],['fix','fixes','fixed','fixing']])assert.deepEqual([inflect.third(w),inflect.past(w),inflect.ing(w)],[a,b,c])
 for(const [w,m] of [['city','cities'],['boy','boys'],['fisherman','fishermen'],['human','humans'],['stomach','stomachs'],['logo','logos']])assert.equal(inflect.plural(w),m)
 for(const [w,m] of [['lie','lying'],['begin','beginning'],['write','writing'],['see','seeing']])assert.equal(inflect.ing(w),m)
})
test('cards of two devices are both kept, and a removed card stays removed',()=>{
 const merge=runInNewContext(read('cloud.js')+';cloud.mergePlus',{TextEncoder,structuredClone})
 const m=merge({me:{'c:3:1':'0:5','c:3:2':'1:6'}},{me:{'c:3:1':'1:9','c:4:7':'0:8'}},{me:{'c:3:1':'0:5','c:3:2':'1:6','c:5:9':'0:7',donekplurals:'3'}})
 assert.deepEqual({...m.me},{'c:3:1':'1:9','c:4:7':'0:8','c:5:9':'0:7',donekplurals:'3'})
 assert.equal(merge({},{me:{donekplurals:'1'}},{me:{donekplurals:'c'}}).me.donekplurals,'d')
})
