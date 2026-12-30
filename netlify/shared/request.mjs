// All write endpoints accept only bounded, same-site JSON. Limit bytes while streaming,
// even when no Content-Length header was provided. No player data is logged.
export const uuid = value => typeof value === 'string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(value)
export const reply = (data, status=200) => Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
export async function readJSON(req,maxBytes){
 if(req.method!=='POST')return {error:reply({},405)}
 if(req.headers.get('sec-fetch-site')==='cross-site')return {error:reply({},403)}
 const origin=req.headers.get('origin')
 if(origin&&origin!==new URL(req.url).origin)return {error:reply({},403)}
 if(req.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return {error:reply({},415)}
 const length=req.headers.get('content-length')
 if(length!==null&&(!/^\d+$/.test(length)||Number(length)>maxBytes))return {error:reply({},413)}
 if(!req.body)return {error:reply({},400)}
 const reader=req.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true})
 let bytes=0,text=''
 try{
  while(true){
   const {done,value}=await reader.read()
   if(done)break
   bytes+=value.byteLength
   if(bytes>maxBytes){await reader.cancel().catch(()=>{});return {error:reply({},413)}}
   text+=decoder.decode(value,{stream:true})
  }
  text+=decoder.decode()
  const body=JSON.parse(text)
  if(!body||Array.isArray(body)||typeof body!=='object')return {error:reply({},400)}
  return {body}
 }catch{return {error:reply({},400)}}
 finally{reader.releaseLock()}
}
