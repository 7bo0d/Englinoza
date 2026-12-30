import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readJSON,uuid} from '../netlify/shared/request.mjs'
import stars from '../netlify/functions/stars.mjs'
import board from '../netlify/functions/board.mjs'
import player from '../netlify/functions/player.mjs'
import profile from '../netlify/functions/profile.mjs'
import vault from '../netlify/functions/vault.mjs'
import {alias,keyOf} from '../netlify/shared/alias.mjs'
const base='https://englinoza.netlify.app'
const token='12345678-1234-1234-1234-123456789abc'
const req=(body,headers={},path='/?level=A1')=>new Request(base+path,{method:'POST',headers:{'Content-Type':'application/json',...headers},body})
const body=o=>JSON.stringify(o)
test('valid JSON and UUID accepted, UTF-8 bytes enforced',async()=>{
 assert.equal(uuid(token),true)
 assert.equal(uuid('-'.repeat(36)),false)
 assert.deepEqual((await readJSON(req('{"a":1}',{Origin:base}),100)).body,{a:1})
 assert.equal((await readJSON(req(body({a:'ع'.repeat(50)})),100)).error.status,413)
 assert.equal((await readJSON(req('{"a":1}',{'Content-Length':'200'}),100)).error.status,413)
})
test('all write handlers reject cross-site, malformed, oversized or wrong media types before using storage',async()=>{
 for(const handler of [stars,board,player,profile,vault]){
  assert.equal((await handler(req('{}',{'Sec-Fetch-Site':'cross-site'}))).status,403)
  assert.equal((await handler(req('{}',{Origin:'https://elsewhere.example'}))).status,403)
  assert.equal((await handler(req('{}',{'Content-Type':'text/plain'}))).status,415)
  assert.equal((await handler(req('null'))).status,400)
  assert.equal((await handler(req('[]'))).status,400)
  assert.equal((await handler(req('{'))).status,400)
  assert.equal((await handler(req(body({a:'x'.repeat(400001)})))).status,413)
 }
})
test('invalid scores, tokens, aliases, flags and encrypted envelopes rejected',async()=>{
 for(const o of [{token:'-'.repeat(36),score:5,plays:1},{token,score:100,plays:1},{token,remove:'true'}])assert.equal((await stars(req(body(o)))).status,400)
 assert.equal((await profile(req(body({token,nick:'<script>'})))).status,400)
 assert.equal((await player(req(body({token,remove:'true'})))).status,400)
 assert.equal((await vault(req(body({access:'a'.repeat(64),op:'put',rev:null,box:'abc'})))).status,400)
 assert.equal((await vault(req(body({access:'a'.repeat(64),op:'unknown'})))).status,400)
 assert.equal(alias('  عبدالله  '),'عبدالله')
 assert.equal(keyOf('عَبْد الله١'),keyOf('عبدالله1'))
})
