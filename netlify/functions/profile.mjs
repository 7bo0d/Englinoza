import {readJSON,uuid} from '../shared/request.mjs'
import {alias,playerId,reserve} from '../shared/alias.mjs'
const send=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
export default async function handler(req){
 const parsed=await readJSON(req,600)
 if(parsed.error)return parsed.error
 const body=parsed.body
 const nick=alias(body?.nick)
 if(nick===null||!uuid(body.token)||body.legacy!==undefined&&typeof body.legacy!=='boolean')return send({error:'invalid'},400)
 const mine=playerId(body.token)
 const result=await reserve(mine,nick,body.legacy===true)
 if(result.error)return send(result,result.error==='taken'?409:503)
 return send({mine,nick:result.nick})
}
