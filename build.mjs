import {createHash} from 'node:crypto'
import {statSync} from 'node:fs'
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
const publisher='ca-pub-2184848178220970'
const script='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+publisher+'" crossorigin="anonymous"></script>'
import {cpSync,rmSync,readdirSync,unlinkSync} from 'node:fs'
import {transformSync} from 'esbuild'
import obfuscator from 'javascript-obfuscator'
import {pack,engine} from './lang/pack.mjs'
import {pack as questions,speech,here as bankFolder} from './bank/pack.mjs'
import {pack as wordKinds} from './kinds/pack.mjs'
const out='dist'
rmSync(out,{force:true,recursive:true})
cpSync('public',out,{recursive:true})
const read=file=>readFileSync(out+'/'+file,'utf8')
const put=(file,str)=>writeFileSync(out+'/'+file,str)
// Generate only into dist, keeping source files and Git clean.
for(const [,url] of read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)){
 const {hostname,pathname}=new URL(url),file=pathname.slice(1)+'index.html'
 if(!existsSync(out+'/'+file)||hostname!=='englinoza.netlify.app')throw Error('Check '+file)
 if(pathname.startsWith('/reading/')&&pathname!=='/reading/'){
  const html=read(file)
  if(!html.includes(script))put(file,html.replace('</head>',script+'\n</head>'))
 }
}
put('ads.txt','google.com, '+publisher.slice(3)+', DIRECT, f08c47fec0942fa0\n')
function compile(source,seed){
 const bundle=transformSync(source,{minify:true,format:'iife',target:'es2020',charset:'utf8',legalComments:'none'}).code
 return obfuscator.obfuscate(bundle,{seed,compact:true,identifierNamesGenerator:'hexadecimal',
  stringArray:true,stringArrayEncoding:['base64'],stringArrayThreshold:0.36,
  stringArrayRotate:true,stringArrayShuffle:true,sourceMap:false,target:'browser-no-eval',
  controlFlowFlattening:false,deadCodeInjection:false,debugProtection:false,selfDefending:false
 }).getObfuscatedCode()
}
const vocab=read('words.js')
const sizes=vocab.split(String.fromCharCode(96))[1].trim().split(/^[ABC][12]\n/m).slice(1).map(g=>g.trim().split(/[|\n]/).length)
if(sizes.length!==6||sizes.some(n=>n%10||n>990)||sizes.reduce((a,b)=>a+b,0)!==5000)throw Error('Invalid bank')
put('words.js',transformSync(vocab.replace('const bank=','window.whBank='),{minify:true,charset:'utf8'}).code)
const parts=['examples.js','hub.js','game.js','back.js','lab.js','writing.js','profile.js','plus.js','drill.js','grammar-data.js','grammar.js','det-data.js','det.js','games.js','inflect.js','kinds.js','cards.js','mistakes.js','awards.js','players.js','backup.js','route.js']
const linked=body=>read('keep.js')+'\n;'+read('cloud.js')+'\n;keep.ready(()=>cloud.boot(()=>{\n'+read('voice.js')+'\n;'+read('lang.js')+'\n;'+body+'\n}))'
put('play.js',compile(linked('const bank=window.whBank||'+JSON.stringify(sizes)+'.map(length=>({length}));'+parts.map(read).join('\n;\n')),5281))
const backStep=read('back.js')
for(const f of parts)unlinkSync(out+'/'+f)
// The exam section has its own bundle, so its question bank never slows down the other pages.
// It comes from the text files in bank/, and every item is checked there.
const quiz=questions()
if(quiz.faults.length)throw Error('Check the question bank:\n'+quiz.faults.join('\n'))
// A recording is used only while it still says exactly what the question says.
const recorded=existsSync(bankFolder+'audio.json')?JSON.parse(readFileSync(bankFolder+'audio.json','utf8')):{},spoken=speech(quiz)
const audio=Object.fromEntries(spoken.filter(c=>recorded[c.file]===c.hash&&existsSync('public/audio/'+c.file+'.mp3')).map(c=>[c.file,c.hash.slice(0,6)]))
if(Object.keys(audio).length<spoken.length)console.log((spoken.length-Object.keys(audio).length)+' of '+spoken.length+' sentences have no recording yet and use the voice of the device (see bank/record.mjs)')
const art=createHash('sha256')
for(const f of readdirSync('public/photos').sort())art.update(f).update(readFileSync('public/photos/'+f))
const short=Function(readFileSync('public/det-data.js','utf8')+';return detData')(),q=quiz.bank,drawn=q.photos.filter(p=>p.scene).length
const counts={select:(vocab.match(/(?:^|\|)[a-z]+(?= [\u0621-\u064a])/gm)||[]).length+[short.fake,short.easyFake,short.hardFake,...Object.values(quiz.fakes)].reduce((n,l)=>n+l.length,0),blanks:short.blanks.length+quiz.blanks.length,cloze:q.cloze.length,dictation:q.dictation.length,reading:q.reading.length,listening:q.listening.length,photo:q.photos.length-drawn,drawn,writing:q.writing.length,speak:q.speaking.length,talk:q.talk.length,sample:q.samples.length,tests:quiz.tests.length}
put('bank.json',JSON.stringify({bank:quiz.bank,blanks:quiz.blanks,fakes:quiz.fakes,tests:quiz.tests,counts,small:quiz.small,audio,art:art.digest('hex').slice(0,6)}))
const examParts=['exam-bank.js','exam-coach.js','scenes.js','exam-rate.js','exam-tasks.js','exam.js']
const examBundle='window.whExam=api=>{const {$,lab,page,action,narrator,plus,drill,data,bank,codes,det,detData,logPlay,go,day,shuffle,players,awards,stepper,leave}=api\nconst counts='+JSON.stringify(counts)+'\n'+examParts.map(read).join('\n;\n')+'\nreturn exam}'
for(const f of examParts)unlinkSync(out+'/'+f)
put('exam.js',compile(examBundle,5377))
// The word types section works the same way: its lists come from kinds/, and only its own pages load its code.
const sorted=wordKinds()
if(sorted.faults.length)throw Error('Check the word types:\n'+sorted.faults.join('\n'))
put('kinds.json',JSON.stringify(sorted.data))
put('dictionary.js',compile('window.whWords=api=>{const {$,lab,page,action,narrator,plus,drill,data,codes,cards,kinds,mistakes,games,inflect,examplesFor,originalSizes,go,day,shuffle,params,stepper}=api\n'+read('dictionary.js')+'\n}',5441))
put('read.js',compile(linked(backStep+'\n;'+read('read.js')),5062))
// Receives progress from the first address of the site. It runs without the game, which would start a new player.
put('move.js',compile(read('keep.js')+'\n;'+read('cloud.js')+'\n;'+read('move.js'),5503))
unlinkSync(out+'/keep.js')
unlinkSync(out+'/cloud.js')
unlinkSync(out+'/voice.js')
unlinkSync(out+'/lang.js')
// The English texts are a separate file that only visitors who chose English download.
const {data,faults}=pack()
if(faults.length)throw Error('Check the dictionaries:\n'+faults.join('\n'))
put('en.js',transformSync('(()=>{const DATA='+JSON.stringify(data)+'\n'+engine()+'\n})()',{minify:true,target:'es2020',charset:'utf8',legalComments:'none'}).code)
let sw=read('sw.js').replace('2026-12-r5','2026-12-r17').replace("'/game.js','/words.js','/lab.js','/hub.js'","'/play.js','/words.js','/dictionary.js','/kinds.json'")
if(!sw.includes('2026-12-r17')||!sw.includes('/kinds.json'))throw Error('The version or file list in sw.js changed, so players would keep the old offline copy')
put('sw.js',transformSync(sw,{minify:true,target:'es2020'}).code)
const css=str=>transformSync(str,{loader:'css',minify:true,legalComments:'none'}).code
for(const f of ['read.css','style.css'])put(f,css(read(f)))
const hide='iframe#nl-badge-frame,iframe[title="Powered by Netlify"]{display:none!important}'
// Loaded before the page is drawn, so an English visitor never sees the Arabic text first.
const english='<script>try{if(/^[12]$/.test(localStorage.whLang))document.write(\'<script src="/en.js"><\\/script>\')}catch{}</script>'
const languageButton='<button id="langOpen" data-lang-open translate="no" aria-label="اللغة Language" title="اللغة Language"><svg aria-hidden="true" class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg></button>'
for(const file of readdirSync(out,{recursive:true}).filter(f=>f.endsWith('.html'))){
 let html=read(file)
 if(!html.includes('<meta charset="utf-8">')||!html.includes('<button id="night"'))throw Error('No place for the language button in '+file)
 const theme=`<script>try{if(localStorage.whNight==='1')document.documentElement.classList.add('dark')}catch{}</script><style>html{background:#f5f7fc}html.dark{background:#10172b;color-scheme:dark}</style>`
 html=html.replace(/<head>/i,'<head>'+theme)
 if(/^(play|games|writing|mistakes|certificates|det|words|cards)\//.test(file)){
  html=html.replace(/<script src="\/(?:exam|dictionary|play)\.js">/,'<script src="/words.js"></script>$&')
 }
 html=html.replace(/<script src="\/(words|exam|dictionary|play)\.js"><\/script>/g,'').replace('</head>',(html.match(/<script src="\/(words|exam|dictionary|play)\.js"><\/script>/g)||[]).join('').replaceAll('<script src=', '<script defer src=')+'</head>')
 html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+english).replace('<button id="night"',languageButton+'<button id="night"')
 if(/^(profile|stats|player)\//.test(file)&&!html.includes('name="robots"'))html=html.replace('</head>','<meta name="robots" content="noindex"></head>')
 if(file==='index.html'&&!html.includes('property="og:title"'))html=html.replace('</head>','<meta property="og:title" content="Englinoza — Learn English"><meta property="og:description" content="5,000 words, English practice and free lessons"><meta property="og:type" content="website"><meta property="og:url" content="https://englinoza.netlify.app/"><meta property="og:image" content="https://englinoza.netlify.app/512.png"></head>')
 if(/<main\b/.test(html)){
  html=html.replace(/<main\b/,'<main id="mainContent" tabindex="-1"')
  html=html.replace(/<body[^>]*>/i,'$&<a class="skipContent" href="#mainContent" translate="no">انتقل إلى المحتوى / Skip to content</a>')
 }
 put(file,html.replace('</head>','<style>'+hide+'</style></head>'))
}
// Refresh the offline cache whenever published assets change.
const digest=createHash('sha256')
for(const file of readdirSync(out,{recursive:true}).sort()){
 if(statSync(out+'/'+file).isFile())digest.update(file).update(readFileSync(out+'/'+file))
}
put('sw.js',read('sw.js').replace('2026-12-r17','2026-12-r17-'+digest.digest('hex').slice(0,12)))
