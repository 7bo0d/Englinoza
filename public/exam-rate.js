// Automatic marking for typed sentences, free writing and speech. It follows the published criteria
// (content, coherence, grammar, lexis and, for speech, fluency) but only measures what a page can count.
const grader=(()=>{
 const {node,mark}=drill
 const norm=t=>t.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘]/g,"'").replace(/[“”]/g,'"')
 const wordsOf=t=>norm(t).match(/[a-z0-9]+(?:'[a-z]+)*/g)||[]
 function distance(a,b){
  let row=Array.from({length:b.length+1},(_,i)=>i)
  for(let i=1;i<=a.length;i++){
   const next=[i]
   for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]!==b[j-1]))
   row=next
  }
  return row[b.length]
 }
 const stem=w=>w.length>3?w.replace(/(ies|ied)$/,'y').replace(/(ing|es|ed|s|d)$/,''):w
 const near=(a,b)=>a.length<3||b.length<2?false:a.length===3?a[0]===b[0]&&distance(a,b)<2:distance(a,b)<=Math.max(1,Math.floor(a.length/4))||stem(a)===stem(b)
 // British and American spellings of the same word count as equal.
 const plain=w=>w.replace(/is(e|es|ed|er|ing|ation)$/,'iz$1').replace(/our/,'or').replace(/(cent|theat|met)re/,'$1er').replace(/ll(ing|ed|er)$/,'l$1')
 const same=(a,b)=>a===b||plain(a)===plain(b)
 // Is any of these ideas (a|b|c) in the text? Small spelling mistakes are accepted.
 const has=(idea,words)=>idea.split('|').some(k=>k.includes(' ')?(' '+words.join(' ')+' ').includes(' '+k):words.some(w=>w===k||k.length>3&&w.startsWith(k)||k.length>4&&near(k,w)))
 const small=new Set('a an the of to in on at is are was were be has have had for and or but if as by with from that this it its he she they we you i not do does did'.split(' '))
 // Listen and Type: closeness of the whole sentence. A missing word costs more than a misspelt one.
 function dictate(text,typed){
  const a=wordsOf(text),b=wordsOf(typed),m=a.length,n=b.length,cost=(i,j)=>same(a[i],b[j])?0:near(a[i],b[j])?.4:1
  const dp=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i?j?0:i:j*.6))
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)dp[i][j]=Math.min(dp[i-1][j-1]+cost(i-1,j-1),dp[i-1][j]+1,dp[i][j-1]+.6)
  const ops=[]
  for(let i=m,j=n;i||j;){
   if(i&&j&&Math.abs(dp[i][j]-dp[i-1][j-1]-cost(i-1,j-1))<1e-9){const c=cost(--i,--j);ops.unshift([c?c<1?'near':'wrong':'ok',a[i],b[j]])}
   else if(i&&Math.abs(dp[i][j]-dp[i-1][j]-1)<1e-9)ops.unshift(['miss',a[--i]])
   else ops.unshift(['extra','',b[--j]])
  }
  const clean=norm(typed).trim(),tips=[]
  let loss=0
  if(n){
   if(!/^["']?[A-Z0-9]/.test(typed.trim())){loss+=.03;tips.push('ابدأ الجملة بحرف كبير.')}
   if(clean.at(-1)!==text.trim().at(-1)){loss+=.03;tips.push(text.trim().endsWith('?')?'الجملة سؤال، فاختمها بعلامة استفهام.':'اختم الجملة بنقطة.')}
   if((text.match(/,/g)||[]).length!==(typed.match(/,/g)||[]).length){loss+=.02;tips.push('انتبه للفواصل: الوقفة القصيرة داخل الجملة غالباً فاصلة.')}
  }
  const wrong=ops.filter(o=>o[0]!=='ok')
  if(wrong.some(([k,x])=>k==='miss'&&small.has(x)))tips.unshift('نقصت كلمات خفيفة مثل '+[...new Set(wrong.filter(([k,x])=>k==='miss'&&small.has(x)).map(o=>o[1]))].slice(0,3).join(', ')+'. تُنطق بسرعة، فاكشفها بالقواعد.')
  if(wrong.some(([k,x,y])=>k==='near'&&stem(x)===stem(y)))tips.unshift('راجع نهايات الكلمات: s وed وing.')
  else if(wrong.some(o=>o[0]==='near'))tips.push('أخطاء إملائية بسيطة. استخدم آخر الوقت لمراجعتها.')
  const p=n?Math.max(0,1-dp[m][n]/m-loss):0
  return {p,ops,tips:tips.slice(0,3)}
 }
 function showDiff(host,ops){
  const box=node('div','prompt diff');box.dir='ltr';box.lang='en'
  for(const [k,x,y] of ops){
   if(k==='ok')box.append(x+' ')
   else if(k==='extra')box.append(node('del','',y),' ')
   else box.append(node('mark',k,x),...(y?[node('small','',y)]:[]),' ')
  }
  host.append(box)
 }
 const links=['however','moreover','therefore','although','because','for example','for instance','as a result','in addition','on the other hand','while','since','finally','first','firstly','secondly','despite','in my opinion','in my view','in conclusion','whereas','so that','such as','also','but','if','even though','even so','consequently','furthermore','for this reason','for these reasons','then','after that','in the end','admittedly','overall','unless','instead','so']
 const complex=/\b(which|who|whose|where|that|although|though|because|if|when|while|whereas|unless|since|so that|despite|in order to|until|whether|as if)\b/g
 // Frequent mistakes, many of them typical for speakers of Arabic.
 const slips=[
  [/(^|\s)i(\s|'|’)/,'اكتب الضمير I بحرف كبير دائماً.'],
  [/\b(he|she|it) (go|have|do|want|like|need|make|say|think|live|work|play|help|give|take)\b/i,'مع he وshe وit يحتاج الفعل المضارع s أو es.'],
  [/\b(I am|I'm|we are|they are) agree\b/i,'قل I agree من غير am.'],
  [/\b(informations|advices|furnitures|homeworks|equipments|knowledges|luggages|researches|staffs)\b/i,'بعض الأسماء لا تُجمع، مثل information وadvice.'],
  [/\bmore (better|easier|bigger|faster|cheaper|older|smaller|happier|healthier)\b/i,'لا تجمع more مع صيغة er.'],
  [/\b(can|could|must|should|will|would|may|might) to\b/i,'لا تضع to بعد can أو must أو should.'],
  [/\b(can|could|must|should|will|would|may|might) (goes|went|has|is|was|makes|does|did|takes)\b/i,'بعد can وshould وwill يأتي الفعل في صيغته الأصلية.'],
  [/\b(people|children|men|women) (is|was|has|does)\b/i,'كلمات people وchildren جمع، فاستخدم are وhave.'],
  [/\b(didn't|did not|doesn't|does not|don't) (went|saw|had|was|came|made|took|goes|has|wants)\b/i,'بعد did أو does يرجع الفعل إلى أصله.'],
  [/\b(many|few|several) (time|money|information|student|person|thing|problem|friend|book|country|city)\b/i,'بعد many اسم جمع، وللأسماء غير المعدودة استخدم much.'],
  [/\bmuch (people|students|things|friends|problems|books|countries|cars)\b/i,'مع الأسماء المعدودة استخدم many بدل much.'],
  [/\bthere is (many|some|several|two|three|four|a lot of (?!water|money|time|traffic|information))\b/i,'مع الجمع قل there are.'],
  [/\bevery (students|people|days|children|countries|things)\b/i,'بعد every اسم مفرد.'],
  [/\b(discuss|discussed) about\b/i,'الفعل discuss لا يأخذ about.'],
  [/\b(depend|depends) (of|in|at)\b/i,'قل depend on.'],
  [/\b(listen|listening|listened) (music|the|songs)\b/i,'الفعل listen يأخذ to.'],
  [/\bexplain (me|him|her|us|them)\b/i,'قل explain … to me.'],
  [/\bgo(ing|es)? to home\b/i,'قل go home من غير to.'],
  [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i,'مع أيام الأسبوع استخدم on.'],
  [/\ba (?:apple|orange|hour|umbrella|idea|example|important|interesting|old|easy|open|animal|elderly|office|essay|exam|opinion|adult|accident|afternoon|evening|egg|island|article)\b/i,'قبل صوت العلة استخدم an.'],
  [/\ban (?:university|european|useful|one|big|good|new|book|car|man|woman|person|student|job|problem|teacher)\b/i,'قبل الصوت الساكن استخدم a.'],
  [/\b(suggest|suggested|recommend|recommended) (me|him|her|them) to\b/i,'قل suggest that they… أو advise them to….'],
  [/\b(the|a|an|is|are|to|of|in|and|very) \1\b/i,'عندك كلمة مكرّرة مرتين متتاليتين.'],
  [/\b(gonna|wanna|gotta|kinda|cuz|u|ur|lol)\b/i,'تجنّب العامية والاختصارات في الكتابة الرسمية.'],
  [/ ,|,[A-Za-z]/,'ضع المسافة بعد الفاصلة وليس قبلها.']]
 const typos={becouse:'because',becuse:'because',wich:'which',thier:'their',enviroment:'environment',goverment:'government',recieve:'receive',definately:'definitely',seperate:'separate',alot:'a lot',diffrent:'different',diffrant:'different',realy:'really',beleive:'believe',belive:'believe',untill:'until',tommorow:'tomorrow',begining:'beginning',writting:'writing',studing:'studying',oportunity:'opportunity',nowdays:'nowadays',exemple:'example',langauge:'language',adress:'address',knowlege:'knowledge',tecnology:'technology',technolgy:'technology',succes:'success',neccessary:'necessary',necessery:'necessary',foriegn:'foreign',freind:'friend',freinds:'friends',peaple:'people',poeple:'people',shoud:'should',coud:'could',experiance:'experience',importent:'important',benifit:'benefit',childern:'children',buisness:'business',intresting:'interesting',usualy:'usually',finaly:'finally',beautifull:'beautiful',helpfull:'helpful',usefull:'useful',carrer:'career',teatcher:'teacher',sitted:'sat',buyed:'bought',teached:'taught',goed:'went'}
 let hard
 // The words that make a question what it is, without words that fit every question.
 const common=new Set('about people person someone anyone everyone something anything everything think thinking thought other others which what when where while would could should might must have your yours their they them this that these those there describe description explain explanation opinion view reason reasons give given example examples agree disagree discuss both side sides more most much many less better best good important importance time times thing things make makes made take takes talk tell question answer support believe prefer place places life lives world year years feel felt like likes with without from into than then does some every each always never often usually long still just also even only way ways kind kinds want wants need needs help helps used uses know known last first extent happened happen'.split(' '))
 const topic=texts=>[...new Set(wordsOf(texts.join(' ').replaceAll('|',' ')).filter(w=>w.length>3&&!common.has(w)).map(stem))]
 const variants=w=>[w,w.replace(/s$/,''),w.replace(/es$/,''),w.replace(/d$/,''),w.replace(/ed$/,''),w.replace(/ing$/,''),w.replace(/ing$/,'e'),w.replace(/ies$/,'y'),w.replace(/ied$/,'y'),w.replace(/ly$/,'')]
 function rate(text,{target=100,keys,topic,speech=false,secs,gaps=0}={}){
  const words=wordsOf(text).filter(w=>/[a-z]/.test(w)),set=new Set(words),n=words.length
  if(n<5)return {pct:0,n,tips:['الجواب قصير جداً ولا يمكن تقييمه.'],facts:[],crit:{}}
  hard??=new Set(bank.slice(3).flat().map(r=>r[0].toLowerCase()))
  const low=' '+words.join(' ')+' ',used=links.filter(l=>low.includes(' '+l+' ')),rich=[...set].filter(w=>variants(w).some(x=>hard.has(x)))
  const sentences=text.split(/[.!?]+/).filter(x=>x.trim()),size=Math.min(1,n/target),long=target>60
  // Expected variety falls as a text grows, so compare with the square root of its length.
  const variety=Math.min(1,set.size/Math.sqrt(n)/Math.min(7.2,.8*Math.sqrt(n)))
  // Two or three sentences are tied together by place and time words as much as by connectors.
  const places=long?0:(low.match(/ (?:in the (?:background|foreground|middle|distance|corner|centre|center)|on the (?:left|right)|next to|behind|in front of|near|beside|between|above|under|around|while|which|who|where|both) /g)||[]).length
  const joined=Math.min(1,(used.length+places)/(long?5:2)),level=Math.min(1,rich.length/(long?Math.max(2,Math.min(n,target)/14):2))
  const reasons=(low.match(/ (because|since|as a result|therefore|reason|reasons|so that|due to) /g)||[]).length,examples=(low.match(/ (for example|for instance|such as|when i|last year|my (?:friend|brother|sister|father|mother|teacher|family|uncle|cousin|school)) /g)||[]).length
  const structures=new Set(norm(text).match(complex)||[]).size,mix=Math.min(1,structures/(long?4:1.5))
  const found=[],spelling=speech?[]:[...set].filter(w=>typos[w])
  if(!speech){
   // Skip questions and forms such as "did he go", "make it work" and "the number of people is".
   const bare=text.replace(/\b(did|does|do|let|make|makes|made|help|helps|helped|should|would|could|can|will|may|might|must|watch|see|saw|that) (he|she|it)\b/gi,' ').replace(/\bnumber of (people|children|men|women)\b/gi,'number')
   for(const [r,t] of slips)if(r.test(bare))found.push(t)
   if(sentences.some(x=>/^["'(]*[a-z]/.test(x.trim())))found.push('ابدأ كل جملة بحرف كبير.')
   if(!/[.!?]["']?\s*$/.test(text.trim()))found.push('اختم الجملة الأخيرة بنقطة.')
  }
  const errors=found.length+spelling.length,tidy=speech?1:Math.max(0,1-errors*.2)
  let hits,cover=1
  if(keys){hits=keys.filter(k=>has(k,words));cover=Math.min(1,hits.length/Math.min(4,keys.length))}
  const develop=Math.min(1,(Math.min(1,reasons)+Math.min(1,examples))/2)
  // A short answer cannot earn full marks for quality, however clean it is.
  const earned=Math.sqrt(size),pace=secs?Math.min(1,n/secs*60/115):size
  const crit={
   content:keys?.5*size+.5*cover:.7*size+.3*develop,
   coherence:earned*(.65*joined+.35*Math.min(1,sentences.length/Math.max(long?3:2,target/(speech?30:22)))),
   grammar:earned*(speech?.45+.55*mix:.6*tidy+.4*mix),
   lexis:earned*(.5*variety+.5*level)}
  if(speech)crit.fluency=Math.max(0,.75*pace+.25*size-.06*gaps)
  let pct=speech?.25*crit.content+.16*crit.coherence+.18*crit.grammar+.18*crit.lexis+.23*crit.fluency:long?.32*crit.content+.2*crit.coherence+.24*crit.grammar+.24*crit.lexis:.42*crit.content+.14*crit.coherence+.24*crit.grammar+.2*crit.lexis
  // Repeating a few words cannot earn a length score.
  if(set.size/n<.3)pct*=.5
  // Good English about something else is off topic.
  if(keys&&cover<.26)pct*=.5
  const stems=topic?.length>4&&n>=25?new Set(words.map(stem)):null,off=stems&&!topic.some(t=>stems.has(t)||t.length>4&&words.some(w=>w.startsWith(t)))
  if(off)pct*=.5
  const tips=[]
  if(off)tips.push('لم نجد في جوابك أي كلمة من موضوع السؤال. تأكد أنك تجيب عن المطلوب.')
  if(spelling.length)tips.push('إملاء: '+spelling.slice(0,3).map(w=>w+' ← '+typos[w]).join('، '))
  tips.push(...found)
  if(size<.8)tips.push('زد الطول: الهدف نحو '+target+' كلمة.')
  if(hits&&cover<.75)tips.push('اذكر تفاصيل أكثر من الموضوع، مثل: '+keys.filter(k=>!hits.includes(k)).slice(0,3).map(k=>k.split('|')[0]).join(', ')+'.')
  if(!keys&&long&&!examples)tips.push('أضف مثالاً محدّداً: For instance, my cousin…')
  if(joined<.8)tips.push(long?'استخدم روابط أكثر مثل however وas a result.':'اربط الجمل بكلمات مثل while وwhich وafter that.')
  if(mix<.5)tips.push('ادمج جملتين قصيرتين بـ which أو although أو because.')
  if(level<.6)tips.push('استبدل الكلمات العامة بأدق منها من مستويي B2 وC1.')
  if(speech&&gaps>2)tips.push('عندك '+gaps+' وقفات طويلة. املأها بعبارة مثل Let me think.')
  if(!speech&&target>=100&&n>90&&!/\n/.test(text.trim()))tips.push('قسّم النص إلى فقرات: رأي، ثم أسباب، ثم خاتمة.')
  // This cannot judge meaning or most grammar, so a full raw score stops at .87, an estimate of 135.
  pct=Math.min(1,pct);if(pct>.6)pct=.6+(pct-.6)*.675
  const facts=[[n,'كلمة'],[used.length,'روابط'],[rich.length,'كلمات متقدمة'],speech&&secs?[Math.round(n/secs*60),'كلمة في الدقيقة']:[set.size,'كلمة مختلفة']]
  return {pct,n,crit,tips:tips.slice(0,5),facts}
 }
 function bars(host,crit){
  const box=node('div','criteria')
  for(const [k,v] of Object.entries(crit)){
   const [name,...advice]=coach.advice[k],row=node('div'),bar=node('progress')
   bar.max=1;bar.value=v
   row.append(node('b','',name),bar,node('small','',advice[v<.5?0:v<.8?1:2]));box.append(row)
  }
  host.append(box)
 }
 const model=(host,text,label='جواب نموذجي')=>{const d=node('details','translation');d.append(node('summary','',label),mark(node('p','',text),text));host.append(d)}
 function feedback(host,r,{answer,label,speech}={}){
  if(r.facts.length){const g=node('div','grid four');for(const [v,k] of r.facts){const m=node('div','metric');m.append(node('b','',v),k);g.append(m)}host.append(g)}
  if(Object.keys(r.crit).length)bars(host,r.crit)
  if(r.tips.length){const box=node('div','fixes');box.append(node('b','','أصلح هذا أولاً'));const ul=node('ul','rules');for(const t of r.tips)ul.append(node('li','',t));box.append(ul);host.append(box)}
  if(answer)model(host,answer,label)
  host.append(node('p','note',speech?'يقيس المتصفح الكلمات التي التقطها والسرعة والوقفات، ولا يقيس النطق نفسه. أعلى تقدير آلي هنا ١٣٥.':'التقييم آلي يقيس الطول والتنوّع والروابط وأخطاء شائعة ولا يفهم المعنى، لذلك أعلى تقدير يعطيه ١٣٥. اطلب رأي معلّم في كتابتك.'))
 }
 return {rate,topic,dictate,showDiff,feedback,bars,model,has,same,wordsOf,near}
})()
