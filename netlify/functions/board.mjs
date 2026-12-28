import {createHash} from 'node:crypto'
import {getNames} from '../shared/alias.mjs'
import {getStore} from '@netlify/blobs'
const codes=['A1','A2','B1','B2','C1','C2']
const today=()=>Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Baghdad'}).format(Date.now()))/86400000
const response=(body,status=200)=>Response.json(body,{status,headers:{'cache-control':'no-store'}})
export default async function handler(req){
 const level=new URL(req.url).searchParams.get('level')
 if(!codes.includes(level))return response({},400)
 const date=today(),key=date+'-'+level,store=getStore({name:'wordhop-daily',consistency:'strong'})
 const load=()=>store.getWithMetadata(key,{type:'json'})
 let mine
 const show=async rows=>{
  const names=await getNames()
  return response({date,mine,rows:rows.map(({name,score,id})=>({name:names[id]||name,id,score}))})
 }
 if(req.method==='GET')return show((await load())?.data||[])
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json'))return response({},405)
 const raw=await req.text()
 if(raw.length>1000)return response({},413)
 let item
 try{item=JSON.parse(raw)}catch{return response({},400)}
 if(!item||item.date!==date||!/^\w{8}$/.test(String(item.id))||typeof item.id!=='string'||!Array.isArray(item.answers)||item.answers.length!==10||!item.answers.every(n=>Number.isInteger(n)&&n>=1&&n<=4))return response({},400)
 if(typeof item.token!=='string'||!/^[a-f0-9-]{36}$/.test(item.token))return response({},400)
 mine=createHash('sha256').update(item.token).digest('hex').slice(0,12)
 const row={id:mine,name:'Fox-'+mine.slice(0,8),score:item.answers.filter(n=>n===1).length}
 for(let i=0;i<5;i++){
 const old=await load(),rows=old?.data||[]
  const existing=rows.find(r=>r.id===row.id)
  if(existing)return show(rows)
  rows.push(row)
  rows.sort((a,b)=>b.score-a.score);rows.splice(30)
 const result=await store.setJSON(key,rows,old?{onlyIfMatch:old.etag}:{onlyIfNew:true})
 if(result.modified)return show(rows)
 }
 return response({},409)
}
