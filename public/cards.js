// Words that the player keeps as cards. Each card is one entry of whPlus.me, c:<list>:<position> = "step:day",
// so cards that were added on two devices are both kept when the devices are combined.
const cards=(()=>{
 // Days until the next review after each right answer in a row.
 const gaps=[1,3,7,16,35,90],limit=500
 const key=(l,i)=>'c:'+l+':'+i
 const list=()=>Object.entries(plus.read().me).flatMap(([k,v])=>{
  const m=/^c:([3-8]):(\d+)$/.exec(k),t=/^(\d+):(\d+)$/.exec(v)
  return m&&t&&data[m[1]]?.length>+m[2]?[{key:k,l:+m[1],i:+m[2],step:+t[1],due:+t[2]}]:[]
 })
 const due=()=>list().filter(c=>c.due<=day())
 const has=(l,i)=>key(l,i) in plus.read().me
 // Adds words that are not cards yet, and returns how many there was room for.
 function add(words){
  const mine=new Set(list().map(c=>c.key)),fresh=words.filter(([l,i])=>!mine.has(key(l,i))).slice(0,Math.max(0,limit-mine.size))
  if(fresh.length)plus.edit(p=>{for(const [l,i] of fresh)p.me[key(l,i)]='0:'+day()})
  return fresh.length
 }
 const remove=(l,i)=>plus.edit(p=>{delete p.me[key(l,i)]})
 // A right answer moves the card one step on, a wrong one takes it back to the start.
 function mark(card,ok){
  const step=ok?Math.min(gaps.length,card.step+1):0,at=day()+(ok?gaps[step-1]:0)
  plus.edit(p=>{if(card.key in p.me)p.me[card.key]=step+':'+at})
  return {...card,step,due:at}
 }
 function star(l,i,{on=has(l,i),label}={}){
  const b=document.createElement('button');b.type='button';b.className='star'
  const show=()=>{b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'إزالة من بطاقاتي':'أضف إلى بطاقاتي');b.textContent=(on?'★':'☆');if(label){const t=document.createElement('span');t.textContent=on?'في بطاقاتي':'أضف إلى بطاقاتي';b.append(' ',t)}}
  b.onclick=()=>{
   if(on){remove(l,i);on=false}else if(add([[l,i]]))on=true;else plus.toast('وصلت إلى ٥٠٠ بطاقة. احذف بعض البطاقات أولاً.')
   show()
  }
  show();return b
 }
 return {list,due,has,add,remove,mark,star,limit,done:gaps.length-1}
})()
