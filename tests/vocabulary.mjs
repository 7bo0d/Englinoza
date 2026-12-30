import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const bank=runInNewContext(readFileSync('public/words.js','utf8')+';bank')
const words=new Set(), sentences=new Set()
for(const [l,code] of ['A1','A2','B1','B2','C1','C2'].entries()){
 const original=[380,360,360,350,300,250][l]
 const examples=JSON.parse(readFileSync('public/examples/'+code+'.json'))
 assert.equal(bank[l].length%10,0)
 assert.equal(Object.keys(examples).length,bank[l].length-original)
 for(const [i,[word,meaning]] of bank[l].entries()){
  assert.ok(word&&/\p{Script=Arabic}/u.test(meaning),word)
  assert.ok(!words.has(word.toLowerCase()),word)
  words.add(word.toLowerCase())
  const answers=[0,3,6,8].map(offset=>bank[l][i-i%10+(i+offset)%10][1])
  assert.equal(new Set(answers).size,4,word+' duplicate choices')
  if(i<original)continue
  const [en,ar]=examples[word]
  assert.ok(new RegExp('\\b'+word+'\\b','i').test(en)&&/\p{Script=Arabic}/u.test(ar),word)
  assert.ok(!sentences.has(en),en)
  sentences.add(en)
  if(i%10===0)assert.equal(new Set(bank[l].slice(i,i+10).map(x=>x[1])).size,10,code+' '+i)
 }
}
assert.equal(words.size,5000)
assert.equal(sentences.size,3000)
console.log(words.size,'words,',sentences.size,'examples')
