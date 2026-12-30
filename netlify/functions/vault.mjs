import {readJSON} from '../shared/request.mjs'
import {getStore} from '@netlify/blobs'
import {createHash,randomUUID} from 'node:crypto'
const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}})
export default async function vault(req){
 const parsed=await readJSON(req,400000)
 if(parsed.error)return parsed.error
 const input=parsed.body
 const {access,op,rev,box}=input||{}
 if(typeof access!=='string'||!/^[a-f0-9]{64}$/.test(access))return reply({},400)
 if(!['get','put','erase'].includes(op)||rev!=null&&!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(String(rev)))return reply({},400)
 if(op==='put'&&(typeof box!=='string'||!/^[A-Za-z0-9+/]{60,399000}={0,2}$/.test(box)||box.length%4!==0))return reply({},400)
 const id=createHash('sha256').update(access).digest('hex')
 const store=getStore({name:'wordhop-saves-v1',consistency:'strong'})
 const file=await store.getWithMetadata(id,{type:'json'})
 if(op==='get'){
  if(!file?.data.box)return reply({},404)
  return reply(file.data.rev===rev?{rev}:file.data)
 }
 if(op!=='put'&&op!=='erase')return reply({},400)
 if((file?.data.rev??null)!==rev||file&&!file.data.box)return reply({},409)
 if(op==='erase'&&!file)return reply({},404)
 const next=randomUUID()
 const result=await store.setJSON(id,{rev:next,box:op==='erase'?null:box},file?{onlyIfMatch:file.etag}:{onlyIfNew:true})
 return result.modified?reply({rev:next}):reply({},409)
}
