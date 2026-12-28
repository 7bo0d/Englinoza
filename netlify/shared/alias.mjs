import {getStore} from '@netlify/blobs'
import {createHash} from 'node:crypto'
export const playerId=token=>createHash('sha256').update(token).digest('hex').slice(0,12)
export function keyOf(name){
 return name.normalize('NFKC').toLowerCase().replace(/[\s\u0640\u064b-\u0652\u0670]/gu,'').replace(/[٠-٩۰-۹]/gu,c=>String(c.charCodeAt(0)%16))
}
export function alias(value){
 if(value==='')return ''
 if(typeof value!=='string'||value.length>80)return null
 const text=value.normalize('NFKC').trim().replace(/ +/g,' ')
 const key=keyOf(text)
 if(!/^[\p{L}\p{Nd}][\p{L}\p{M}\p{Nd} _-]{1,19}$/u.test(text)||!/[\p{L}]/u.test(key)||[...key].length<2||/^fox-[0-9a-f]{8,12}$/.test(key))return null
 return text
}
const store=name=>getStore({name,consistency:'strong'})
const read=db=>db.getWithMetadata('names-v1',{type:'json'})
async function registry(db){
 let old=await read(db)
 if(old)return old
 const day=Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Baghdad'}).format(Date.now()))/86400000
 const daily=store('wordhop-daily')
 const seed=await Promise.all([store('wordhop-stars-v1').getWithMetadata('top',{type:'json'}),...['A1','A2','B1','B2','C1','C2'].map(l=>daily.getWithMetadata(day+'-'+l,{type:'json'}))])
 const names={},used=new Set()
 for(const board of seed)for(const row of board?.data||[]){
  const nick=alias(row.nick)
  if(!nick||!/^[a-f0-9]{12}$/.test(row.id)||names[row.id]||used.has(keyOf(nick)))continue
  names[row.id]=nick;used.add(keyOf(nick))
 }
 await db.setJSON('names-v1',names,{onlyIfNew:true})
 old=await read(db)
 if(!old)throw Error('Registry unavailable')
 return old
}
export async function getNames(){return (await registry(store('wordhop-profiles'))).data}
export async function reserve(id,nick,legacy=false){
 const db=store('wordhop-profiles')
 for(let n=0;n<8;n++){
  const old=await registry(db)
  const names=old.data
  if(legacy&&Object.hasOwn(names,id))return {nick:names[id]}
  if((names[id]||'')===nick)return {nick}
  if(nick&&Object.entries(names).some(([owner,v])=>owner!==id&&keyOf(v)===keyOf(nick)))return {error:'taken'}
  const result=await db.setJSON('names-v1',{...names,[id]:nick},{onlyIfMatch:old.etag})
  if(result.modified)return {nick}
 }
 return {error:'busy'}
}
