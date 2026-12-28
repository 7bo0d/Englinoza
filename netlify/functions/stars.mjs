import {getNames} from '../shared/alias.mjs'
import {getStore} from '@netlify/blobs'
import {createHash} from 'node:crypto'
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
async function publicList(rows,mine){
 const names=await getNames()
 return json({mine,rows:rows.map(({id,score})=>({id,score,nick:names[id]||''}))})
}
export default async function handler(req){
 const db=getStore({name:'wordhop-stars-v1',consistency:'strong'})
 const read=()=>db.getWithMetadata('top',{type:'json'})
 if(req.method==='GET')return publicList((await read())?.data||[])
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json'))return json({},405)
 const raw=await req.text()
 if(raw.length>512)return json({},413)
 let body
 try{body=JSON.parse(raw)}catch{return json({},400)}
 const {token,score,remove,plays}=body||{}
 if(typeof token!=='string'||!/^[a-f0-9-]{36}$/.test(token))return json({},400)
 if(!remove&&(!Number.isSafeInteger(score)||score<5||score%5||score>10000000||!Number.isSafeInteger(plays)||plays<1||plays>5000000||score>plays*20))return json({},400)
 const id=createHash('sha256').update(token).digest('hex').slice(0,12)
 for(let i=0;i<6;i++){
  const old=await read(),rows=old?.data||[],existing=rows.find(x=>x.id===id)
  if(remove&&!existing||!remove&&existing&&existing.score>=score)return publicList(rows,id)
  if(!remove&&!existing&&rows.length>=50&&rows.at(-1).score>=score)return publicList(rows,id)
  const list=remove?rows.filter(x=>x.id!==id):rows
  if(!remove){
   if(existing){existing.score=Math.max(existing.score,score)}
   else list.push({id,score})
  }
  list.sort((a,b)=>b.score-a.score)
  list.splice(50)
  const result=await db.setJSON('top',list,old?{onlyIfMatch:old.etag}:{onlyIfNew:true})
  if(result.modified)return publicList(list,id)
 }
 return json({},409)
}
