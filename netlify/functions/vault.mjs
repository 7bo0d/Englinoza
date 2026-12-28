import {getStore} from '@netlify/blobs'
import {createHash,randomUUID} from 'node:crypto'
const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}})
export default async function vault(req){
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json'))return reply({},405)
 if(req.headers.get('sec-fetch-site')==='cross-site')return reply({},403)
 const raw=await req.text()
 if(raw.length>400000)return reply({},413)
 let input
 try{input=JSON.parse(raw)}catch{return reply({},400)}
 const {access,op,rev,box}=input||{}
 if(typeof access!=='string'||!/^[a-f0-9]{64}$/.test(access))return reply({},400)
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
 if(op==='put'&&(typeof box!=='string'||!/^[A-Za-z0-9+/]{60,399000}={0,2}$/.test(box)))return reply({},400)
 const next=randomUUID()
 const result=await store.setJSON(id,{rev:next,box:op==='erase'?null:box},file?{onlyIfMatch:file.etag}:{onlyIfNew:true})
 return result.modified?reply({rev:next}):reply({},409)
}
