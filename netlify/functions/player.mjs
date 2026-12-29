import {getStore} from '@netlify/blobs'
import {alias,getNames,keyOf,playerId} from '../shared/alias.mjs'
const send=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
const certs=['A1','A2','B1','B2','C1','C2','grammar','exam130','program']
const int=(v,max)=>Number.isSafeInteger(v)&&v>=0&&v<=max
// The card is rebuilt field by field, so nothing unexpected from a browser is ever stored or shown.
function card(c){
 if(!c||typeof c!=='object')return null
 const {score,streak,days,right,total,rounds,grammar,medals,mastered,exam,since}=c
 if(!int(score,1e7)||score%5||!int(streak,1e4)||!int(days,1e4)||!int(total,5e6)||!int(right,total)||!int(grammar,24)||!int(mastered,1e6)||!int(since,1e5))return null
 if(!Array.isArray(rounds)||rounds.length!==6||!rounds.every(n=>int(n,99)))return null
 if(!Array.isArray(medals)||medals.length!==3||!medals.every(n=>int(n,99)))return null
 if(!(exam===0||int(exam,160)&&exam>=10&&exam%5===0))return null
 if(!Array.isArray(c.certs)||c.certs.length>certs.length)return null
 return {score,streak,days,right,total,rounds,grammar,medals,mastered,exam,since,certs:certs.filter(k=>c.certs.includes(k))}
}
export default async function handler(req){
 const store=getStore({name:'wordhop-players-v1',consistency:'strong'})
 if(req.method==='GET'){
  const q=new URL(req.url).searchParams,name=q.get('name')
  let id=q.get('id')
  const names=await getNames()
  if(name!==null){
   const nick=alias(name)
   if(!nick)return send({error:'invalid'},400)
   id=Object.entries(names).find(([,v])=>v&&keyOf(v)===keyOf(nick))?.[0]
   if(!id)return send({error:'missing'},404)
  }
  if(!/^[a-f0-9]{12}$/.test(id||''))return send({error:'invalid'},400)
  const top=(await getStore({name:'wordhop-stars-v1',consistency:'strong'}).get('top',{type:'json'}))||[]
  const row=top.find(r=>r.id===id),profile=await store.get(id,{type:'json'})
  // A reserved nickname whose owner shares nothing looks the same as an unknown one.
  if(!row&&!profile)return send({error:'missing'},404)
  return send({id,nick:names[id]||'',score:row?.score??profile?.score??null,rank:row?1+top.filter(r=>r.score>row.score).length:null,profile:profile||null})
 }
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json'))return send({},405)
 if(req.headers.get('sec-fetch-site')==='cross-site')return send({},403)
 const raw=await req.text()
 if(raw.length>1500)return send({},413)
 let body
 try{body=JSON.parse(raw)}catch{return send({},400)}
 if(typeof body?.token!=='string'||!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(body.token))return send({},400)
 const mine=playerId(body.token)
 if(body.remove===true){await store.delete(mine);return send({mine})}
 const data=card(body.card)
 if(!data)return send({error:'invalid'},400)
 await store.setJSON(mine,{...data,updated:Math.floor(Date.now()/864e5)})
 return send({mine})
}
