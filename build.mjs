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
  stringArray:true,stringArrayEncoding:['base64'],stringArrayThreshold:0.86,
  stringArrayRotate:true,stringArrayShuffle:true,sourceMap:false,target:'browser-no-eval',
  controlFlowFlattening:false,deadCodeInjection:false,debugProtection:false,selfDefending:false
 }).getObfuscatedCode()
}
const parts=['words.js','hub.js','game.js','lab.js','writing.js','profile.js','plus.js','drill.js','grammar-data.js','grammar.js','det-data.js','det.js','games.js','mistakes.js','awards.js','players.js','backup.js','route.js']
const linked=body=>read('keep.js')+'\n;'+read('cloud.js')+'\n;keep.ready(()=>cloud.boot(()=>{\n'+read('voice.js')+'\n;'+body+'\n}))'
put('play.js',compile(linked(parts.map(read).join('\n;\n')),5281))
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
let sw=read('sw.js').replace('2026-12-r5','2026-12-r16').replace("'/game.js','/words.js','/lab.js','/hub.js'","'/play.js','/exam.js'")
put('sw.js',transformSync(sw,{minify:true,target:'es2020'}).code)
const css=str=>transformSync(str,{loader:'css',minify:true,legalComments:'none'}).code
for(const f of ['read.css','style.css'])put(f,css(read(f)))
const hide='iframe#nl-badge-frame,iframe[title="Powered by Netlify"]{display:none!important}'
for(const file of readdirSync(out,{recursive:true}).filter(f=>f.endsWith('.html'))){
 let html=read(file)
 put(file,html.replace('</head>','<style>'+hide+'</style></head>'))
}
