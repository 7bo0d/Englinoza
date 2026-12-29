import {createHash} from 'node:crypto'
import {statSync} from 'node:fs'
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
const publisher='ca-pub-2184848178220970'
const script='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+publisher+'" crossorigin="anonymous"></script>'
for(const [,url] of readFileSync('public/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)){
 const {hostname,pathname}=new URL(url)
 const path='public'+pathname+'index.html'
 if(!existsSync(path)||hostname!=='wordhopen.netlify.app')throw Error('Check '+path)
 if(!pathname.startsWith('/reading/')||pathname==='/reading/')continue
 const html=readFileSync(path,'utf8')
 if(!html.includes(script))writeFileSync(path,html.replace('</head>',script+'\n</head>'))
}
writeFileSync('public/ads.txt','google.com, '+publisher.slice(3)+', DIRECT, f08c47fec0942fa0\n')

import {cpSync,rmSync,readdirSync,unlinkSync} from 'node:fs'
import {transformSync} from 'esbuild'
import obfuscator from 'javascript-obfuscator'
const out='dist'
rmSync(out,{force:true,recursive:true})
cpSync('public',out,{recursive:true})
const read=file=>readFileSync(out+'/'+file,'utf8')
const put=(file,str)=>writeFileSync(out+'/'+file,str)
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
const parts=['examples.js','hub.js','game.js','lab.js','writing.js','profile.js','plus.js','drill.js','grammar-data.js','grammar.js','det-data.js','det.js','games.js','mistakes.js','awards.js','players.js','backup.js','route.js']
const linked=body=>read('keep.js')+'\n;'+read('cloud.js')+'\n;keep.ready(()=>cloud.boot(()=>{\n'+read('voice.js')+'\n;'+body+'\n}))'
put('play.js',compile(linked('const bank=window.whBank||'+JSON.stringify(sizes)+'.map(length=>({length}));'+parts.map(read).join('\n;\n')),5281))
for(const f of parts)unlinkSync(out+'/'+f)
// The exam section has its own bundle, so its question bank never slows down the other pages.
const examParts=['exam-data.js','exam-coach.js','scenes.js','exam-rate.js','exam-tasks.js','exam.js']
const examBundle='window.whExam=api=>{const {$,lab,page,action,narrator,plus,drill,data,bank,codes,det,detData,logPlay,go,day,shuffle,players,awards,leave}=api\n'+examParts.map(read).join('\n;\n')+'\nreturn exam}'
for(const f of examParts)unlinkSync(out+'/'+f)
put('exam.js',compile(examBundle,5377))
put('read.js',compile(linked(read('read.js')),5062))
unlinkSync(out+'/keep.js')
unlinkSync(out+'/cloud.js')
unlinkSync(out+'/voice.js')
let sw=read('sw.js').replace('2026-12-r5','2026-12-r17').replace("'/game.js','/words.js','/lab.js','/hub.js'","'/play.js','/words.js','/exam.js'")
put('sw.js',transformSync(sw,{minify:true,target:'es2020'}).code)
const css=str=>transformSync(str,{loader:'css',minify:true,legalComments:'none'}).code
for(const f of ['read.css','style.css'])put(f,css(read(f)))
const hide='iframe#nl-badge-frame,iframe[title="Powered by Netlify"]{display:none!important}'
for(const file of readdirSync(out,{recursive:true}).filter(f=>f.endsWith('.html'))){
 let html=read(file)
 const theme=`<script>try{if(localStorage.whNight==='1')document.documentElement.classList.add('dark')}catch{}</script><style>html{background:#f5f7fc}html.dark{background:#10172b;color-scheme:dark}</style>`
 html=html.replace(/<head>/i,'<head>'+theme)
 if(/^(play|games|writing|mistakes|certificates|det)\//.test(file)){
  html=html.replace(/<script src="\/(?:exam|play)\.js">/,'<script src="/words.js"></script>$&')
 }
 html=html.replace(/<script src="\/(words|exam|play)\.js"><\/script>/g,'').replace('</head>',(html.match(/<script src="\/(words|exam|play)\.js"><\/script>/g)||[]).join('').replaceAll('<script src=', '<script defer src=')+'</head>')

 put(file,html.replace('</head>','<style>'+hide+'</style></head>'))
}
// Refresh the offline cache whenever published assets change.
const digest=createHash('sha256')
for(const file of readdirSync(out,{recursive:true}).sort()){
 if(statSync(out+'/'+file).isFile())digest.update(file).update(readFileSync(out+'/'+file))
}
put('sw.js',read('sw.js').replace('2026-12-r17','2026-12-r17-'+digest.digest('hex').slice(0,12)))
