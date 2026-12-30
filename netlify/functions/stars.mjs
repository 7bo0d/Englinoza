import {readJSON,uuid} from '../shared/request.mjs'
import {getNames} from '../shared/alias.mjs'
import {getStore} from '@netlify/blobs'
import {createHash} from 'node:crypto'
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
async function publicList(rows,mine){
 const names=await getNames()
 return json({mine,rows:rows.map(({id,score})=>({id,score,nick:names[id]||''}))})
}
export default async function handler(req){
 if(req.method==='GET')return publicList((await getStore({name:'wordhop-stars-v1',consistency:'strong'}).get('top',{type:'json'}))||[])
 const parsed=await readJSON(req,512)
 if(parsed.error)return parsed.error
 const body=parsed.body
 const {token,score,remove,plays}=body||{}
 if(!uuid(token)||remove!==undefined&&typeof remove!=='boolean')return json({},400)
 if(!remove&&(!Number.isSafeInteger(score)||score<5||score%5||score>10000000||!Number.isSafeInteger(plays)||plays<1||plays>5000000||score>plays*20))return json({},400)
 const db=getStore({name:'wordhop-stars-v1',consistency:'strong'})
 const read=()=>db.getWithMetadata('top',{type:'json'})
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
