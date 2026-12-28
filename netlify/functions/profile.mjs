import {alias,playerId,reserve} from '../shared/alias.mjs'
const send=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
export default async function handler(req){
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json'))return send({},405)
 const raw=await req.text()
 if(raw.length>600)return send({},413)
 let body
 try{body=JSON.parse(raw)}catch{return send({},400)}
 const nick=alias(body?.nick)
 if(nick===null||typeof body?.token!=='string'||!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(body.token))return send({error:'invalid'},400)
 const mine=playerId(body.token)
 const result=await reserve(mine,nick,body.legacy===true)
 if(result.error)return send(result,result.error==='taken'?409:503)
 return send({mine,nick:result.nick})
}
