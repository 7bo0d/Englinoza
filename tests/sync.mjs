import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {test} from 'node:test'
const merge=runInNewContext(readFileSync('public/cloud.js','utf8')+';cloud.mergePlus',{TextEncoder,structuredClone})
test('same-day quest progress, completion bits and test best scores merge',()=>{
 const base={quests:{date:20200,count:{right:3},paid:{}},me:{donephoto:'1',form1:{best:100,last:100,at:1}}}
 const a={quests:{date:20200,count:{right:5,write:2},paid:{write:1}},me:{donephoto:'3',form1:{best:110,last:110,at:3}}}
 const b={quests:{date:20200,count:{right:7,grammar:1},paid:{grammar:1}},me:{donephoto:'5',form1:{best:130,last:130,at:2,full:1}}}
 const m=merge(base,a,b)
 assert.deepEqual({...m.quests.count},{right:9,grammar:1,write:2})
 assert.deepEqual({...m.quests.paid},{grammar:1,write:1})
 assert.equal(m.me.donephoto,'7')
 assert.equal(m.me.form1.best,130)
 assert.equal(m.me.form1.last,110)
 assert.equal(m.me.form1.full,1)
})
test('an older device cannot overwrite the next day of quests',()=>{
 const a={quests:{date:20200,count:{right:4},paid:{}}},b={quests:{date:20201,count:{right:1},paid:{}}}
 assert.equal(merge({},a,b).quests.date,20201)
 assert.equal(merge({},b,a).quests.date,20201)
})
