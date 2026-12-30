import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {test} from 'node:test'
const read=f=>readFileSync('public/'+f,'utf8')
const join=runInNewContext(read('cloud.js')+'\n;'+read('move.js')+'\n;(a,b,c)=>JSON.stringify(mover.join(JSON.parse(a),JSON.parse(b),JSON.parse(c)))',{TextEncoder,structuredClone,localStorage:{getItem:()=>null}})
const go=(old,mine,more={})=>JSON.parse(join(JSON.stringify(old),JSON.stringify(mine),JSON.stringify(more)))
const player=(id,score,more={})=>({
 wordhop:{score,run:2,best:[3,0,0],record:{'3-0':9},slots:{'3-0':{key:'3-0',i:10,ids:[]}},pen:{slots:{},last:null},started:true,key:'3-0',...more.game},
 whLog:{id,starToken:'token-'+id,starId:'star-'+id,days:{20800:{total:20,right:15}},badges:{'3-0':{n:9}},...more.log},
 wordhopTest:null,whRead1:['blue-bag'],whVoice:null,
 whPlus:{grammar:{articles:{best:8,n:1}},miss:{'w:3:4':{n:1,ok:0,at:20800,due:20800}},me:{'c:3:1':'4:20800',donephoto:'5'},certs:{A1:{at:20800,id:'WH-A1-1'}},mocks:[{at:1,score:100}],mastered:3,quests:{date:20810,count:{right:5},paid:{}},...more.plus}})
const old=player('old',500,{log:{nickname:'Fox One',nicknameConfirmed:true,publicStars:true}})
const mine=player('new',70,{game:{record:{'3-0':7,'3-1':10},slots:{'3-1':{key:'3-1',i:4,ids:[]}},key:'3-1'},log:{days:{20800:{total:5,right:5},20812:{total:9,right:8}},badges:{}},
 plus:{grammar:{articles:{best:9,n:2}},miss:{'w:3:8':{n:1,ok:0,at:20812,due:20812}},me:{'c:3:1':'0:20812','c:4:2':'1:20812',donephoto:'a'},certs:{A1:{at:20812,id:'EN-A1-2'}},mocks:[{at:2,score:120}],mastered:1,quests:{date:20812,count:{right:2},paid:{}}}})

test('two separate starts add up, and the older player keeps the name',()=>{
 const {state:s,link}=go(old,mine)
 assert.equal(s.wordhop.score,570)
 assert.deepEqual(s.whLog.days,{20800:{total:25,right:20},20812:{total:9,right:8}})
 assert.deepEqual([s.whLog.id,s.whLog.starToken,s.whLog.nickname,s.whLog.publicStars],['old','token-old','Fox One',true])
 assert.deepEqual(s.wordhop.record,{'3-0':9,'3-1':10})
 assert.equal(s.wordhop.key,'3-1');assert.ok(s.wordhop.slots['3-0'])
 assert.deepEqual(Object.keys(s.whPlus.miss).sort(),['w:3:4','w:3:8'])
 assert.equal(s.whPlus.certs.A1.id,'WH-A1-1')
 assert.equal(s.whPlus.me['c:3:1'],'4:20800');assert.equal(s.whPlus.me['c:4:2'],'1:20812');assert.equal(s.whPlus.me.donephoto,'f')
 assert.equal(s.whPlus.mocks.length,2);assert.equal(s.whPlus.mastered,4);assert.equal(s.whPlus.quests.date,20812)
 assert.equal(link,null)
})
test('a cloud save here is never replaced, and an old one comes along',()=>{
 const link={code:'NEW',base:mine},oldLink={code:'OLD',base:old}
 const a=go(old,mine,{link,oldLink});assert.equal(a.link.code,'NEW');assert.equal(a.state.whLog.starToken,'token-new');assert.equal(a.state.wordhop.score,570)
 const b=go(old,mine,{oldLink});assert.equal(b.link.code,'OLD');assert.equal(b.state.whLog.starToken,'token-old')
 const c=go({...old,whLog:{...old.whLog,nickname:'',nicknameConfirmed:false}},{...mine,whLog:{...mine.whLog,nickname:'New',nicknameConfirmed:true}});assert.equal(c.state.whLog.nickname,'New');assert.equal(c.state.whLog.starToken,'token-new')
})
test('the same player on both sides is not counted twice',()=>{
 const ahead=structuredClone(old);ahead.wordhop.score=650;ahead.whLog.days[20812]={total:3,right:3};ahead.whPlus.miss={}
 const s=go(old,ahead).state;assert.equal(s.wordhop.score,650);assert.deepEqual(s.whLog.days,ahead.whLog.days);assert.equal(s.whPlus.mastered,3);assert.equal(s.whPlus.quests.count.right,5)
 assert.equal(go(ahead,old).state.wordhop.score,650)
 // The old address earned 40 stars that never reached the cloud. Here the player went on from 500 to 650.
 const late=structuredClone(old);late.wordhop.score=540
 assert.equal(go(late,ahead,{oldLink:{code:'OLD',base:old}}).state.wordhop.score,690)
})
test('a second visit adds only what is new',()=>{
 const first=go(old,mine).state,later=structuredClone(old);later.wordhop.score=520;later.whLog.days[20800].total=22
 assert.equal(go(old,first,{before:old}).state.wordhop.score,570)
 const s=go(later,first,{before:old}).state
 assert.equal(s.wordhop.score,590);assert.equal(s.whLog.days[20800].total,27)
})
test('players who used only one section move too',()=>{
 const s=go({whPlus:{grammar:{past:{best:10,n:1}}}},{whRead1:['rain-plan']}).state
 assert.equal(s.whPlus.grammar.past.best,10);assert.deepEqual(s.whRead1,['rain-plan']);assert.equal(s.wordhop.score,0)
})
test('the old address keeps the progress and names both sites exactly',()=>{
 const page=readFileSync('old-address/move.js','utf8')
 assert.ok(!/localStorage\.(setItem|removeItem|clear)|deleteDatabase/.test(page))
 assert.ok(page.includes("home='https://englinoza.netlify.app'")&&read('move.js').includes("from='https://wordhopen.netlify.app'"))
 for(const k of ['wordhop','whLog','whPlus','wordhopTest','whRead1','whVoice','whNight','whLang','whVault1'])assert.ok(page.includes("'"+k+"'"),k)
})
