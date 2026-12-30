// One step back, from every page and from every screen inside a page.
// Each entry of the browser history carries its number. sessionStorage keeps, for this tab only, the address of
// every entry and how far it was scrolled. The button on the page and the one of the browser or the phone
// therefore do the same thing, and both return to the place the player left.
const stepper=(()=>{
 const key='whTrail',here=()=>location.pathname+location.search
 // Pages that draw their own screens restore the place themselves. The others leave it to the browser.
 const screens=!!document.getElementById('lab')&&document.body.dataset.screen!=='home'
 // The screens opened on top of the first one of this page: {name, back, ask}. back draws the screen below.
 const steps=[]
 let at=0,quiet=0,busy=false,returning=false,wanted=0,timer,watch,last=0,hash=location.hash
 const read=()=>{try{const t=JSON.parse(sessionStorage.getItem(key));if(Array.isArray(t?.list))return t}catch{}return {at:0,list:[]}}
 const write=change=>{const t=read();change(t);t.at=at;try{sessionStorage.setItem(key,JSON.stringify(t))}catch{}}
 const note=()=>write(t=>{t.list[at]={...t.list[at],u:here(),s:steps.length,y:wanted||Math.round(window.scrollY)}})
 // A new entry drops the ones that were ahead of it, as the browser does. Very old ones are forgotten.
 const enter=s=>write(t=>{delete t.swap;t.list.length=at;t.list[at]={u:here(),s};if(at>80)t.list[at-80]=null})

 // ---- the place on the page ----
 const put=()=>{if(wanted)window.scrollTo(0,wanted)}
 function release(){returning=false;wanted=0;clearTimeout(timer);watch?.disconnect()}
 // Lists may arrive late, so the place is kept until the page is long enough or the player moves.
 function land(){
  if(!screens)return
  release();returning=true;wanted=read().list[at]?.y||0;timer=setTimeout(release,4000)
  if(wanted&&window.ResizeObserver){watch??=new ResizeObserver(put);watch.observe(document.body)}
  put()
 }
 for(const type of ['pointerdown','touchstart','wheel','keydown'])window.addEventListener(type,release,{capture:true,passive:true})

 // ---- the browser history follows the screens ----
 function sync(){
  if(quiet||busy)return
  let have=history.state?.step||0
  const want=steps.length
  while(have<want){have++;at++;enter(have);history.pushState({at,step:have},'')}
  if(have>want){
   at=Math.max(0,at-have+want);write(()=>{})
   quiet=setTimeout(()=>{quiet=0},1000)
   history.go(want-have);land()
  }
 }
 window.addEventListener('popstate',e=>{
  const st=e.state
  if(!Number.isInteger(st?.at)){
   // A link inside the page, such as #A1, made an entry of its own.
   if(location.hash!==hash){at++;enter(steps.length)}
   hash=location.hash;history.replaceState({at,step:steps.length},'');return
  }
  hash=location.hash;at=st.at;write(()=>{})
  if(quiet){clearTimeout(quiet);quiet=0;return sync()}
  if(st.step===steps.length)return land()
  busy=true
  try{while(steps.length>st.step&&pop());}finally{busy=false}
  sync()
 })
 function pop(){
  const top=steps.at(-1)
  if(top.ask&&!window.confirm(top.ask))return false
  steps.pop();sync();land();top.back();return true
 }
 // A screen on top of the present one. Opening one that is already below returns to it.
 function open(name,back,ask){
  const k=steps.findIndex(x=>x.name===name)
  if(k>=0){if(k<steps.length-1){steps.length=k+1;sync()}return}
  note();release();steps.push({name,back,ask});sync()
 }
 // The first screen of the page. anew: its content is new, so it starts at the top.
 function root(anew){
  if(steps.length){steps.length=0;sync()}
  if(anew)release()
 }

 // ---- leaving the page ----
 const parent=()=>{const p=location.pathname;return p==='/play/'?'/levels/':location.search?p:p.replace(/[^/]+\/$/,'')||'/'}
 // The new page takes the place of this one.
 function swap(path){write(t=>{t.swap=1});location.replace(path)}
 function travel(n,path){
  // Nothing happens when the browser has already forgotten that entry.
  const late=setTimeout(()=>location.assign(path),2500),stop=()=>clearTimeout(late)
  for(const type of ['beforeunload','pagehide','popstate'])window.addEventListener(type,stop,{once:true})
  history.go(n)
 }
 function back(){
  // A double click is one step.
  if(Date.now()-last<350)return
  last=Date.now()
  if(steps.length){pop();return}
  note()
  if(at>0)travel(-1,parent());else swap(parent())
 }
 // For buttons such as "all levels": return to that page where it was left, or open it when it is not behind us.
 function up(path){
  const {list}=read()
  let i=at-steps.length-1
  while(i>=0&&list[i]?.u!==path)i--
  if(i<0)return location.assign(path)
  while(i>0&&list[i].s>0&&list[i-1]?.u===path)i--
  note();travel(i-at,path)
 }

 // ---- start ----
 {
  const t=read(),st=history.state
  if(Number.isInteger(st?.at)){
   at=st.at;returning=true
   write(t=>{delete t.swap;t.list[at]={...t.list[at],u:here(),s:st.step||0}})
  }else{
   const inside=history.length>1&&t.list.length>0&&document.referrer.startsWith(location.origin+'/')
   // The browser replaces the entry when a page opens its own address.
   const same=inside&&!t.swap&&t.list[t.at]?.u===here(),step=same?t.list[t.at].s||0:0
   at=!inside?0:same||t.swap?t.at:t.at+1
   enter(step);history.replaceState({at,step},'')
  }
  if(screens)try{history.scrollRestoration='manual'}catch{}
  if(history.state?.step)sync();else if(returning&&!location.hash)land()
 }
 // The browser may bring back a page as it was, with an older number in it.
 window.addEventListener('pageshow',e=>{if(e.persisted&&Number.isInteger(history.state?.at)){at=history.state.at;write(()=>{})}})
 window.addEventListener('pagehide',note)
 document.addEventListener('click',note,true)

 const button=document.getElementById('stepBack')
 if(button){
  button.onclick=back
  // On long lists the button of the page is far above, so a small one stays in the corner.
  const far=button.cloneNode(true)
  far.id='stepFar';far.hidden=true;far.querySelector('span').remove();far.setAttribute('aria-label','رجوع');far.onclick=back
  document.body.append(far)
  window.addEventListener('scroll',()=>{far.hidden=window.scrollY<700||!!document.querySelector('.drill')},{passive:true})
 }
 return {back,open,root,up,swap,y:()=>wanted,has:name=>steps.some(x=>x.name===name),
  // Small things that belong to the place, such as how much of a list was open.
  keep:(k,v)=>write(t=>{const x=t.list[at]??={u:here(),s:steps.length};x.k={...x.k,[k]:v}}),
  kept:k=>returning?read().list[at]?.k?.[k]:undefined}
})()
