// Records the sentences of the exam section with synthetic voices (Kokoro-82M, Apache-2.0) as small MP3 files.
// Only new or changed sentences are recorded. The packages are not needed for the site itself:
//   npm i --no-save kokoro-js wasm-media-encoders mpg123-decoder      then:  node bank/record.mjs
// Two numbers split the work between several processes: node bank/record.mjs 0 3 & node bank/record.mjs 1 3 & …
import {pack,speech,here} from './pack.mjs'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {existsSync,mkdirSync,readFileSync,writeFileSync,readdirSync,rmSync} from 'node:fs'
const [part=0,parts=1]=process.argv.slice(2).map(Number),from=createRequire(process.env.VOICE_PACKAGES?process.env.VOICE_PACKAGES+'/':import.meta.url)
const load=async name=>{const m=await import(pathToFileURL(from.resolve(name)));return m.default&&typeof m.default==='object'?{...m.default,...m}:m}
const folder=here+'../public/audio/',list=here+'audio.json';mkdirSync(folder,{recursive:true})
const clips=speech(pack()),log=n=>here+'audio.'+n+'.part'
const known=()=>{const all=existsSync(list)?JSON.parse(readFileSync(list,'utf8')):{};for(const f of readdirSync(here).filter(f=>/^audio\.\d+\.part$/.test(f)))for(const row of readFileSync(here+f,'utf8').trim().split('\n').filter(Boolean)){const [file,hash]=row.split(' ');all[file]=hash}return all}
if(process.argv[2]==='join'){
 const all=known(),out={};for(const c of clips)if(all[c.file]===c.hash&&existsSync(folder+c.file+'.mp3'))out[c.file]=c.hash
 writeFileSync(list,JSON.stringify(out,null,0).replaceAll(',',',\n')+'\n');for(const f of readdirSync(here).filter(f=>/^audio\.\d+\.part$/.test(f)))rmSync(here+f)
 console.log(Object.keys(out).length+' of '+clips.length+' sentences are recorded');process.exit()
}
const {KokoroTTS}=await load('kokoro-js'),{createMp3Encoder}=await load('wasm-media-encoders'),{MPEGDecoder}=await load('mpg123-decoder'),{appendFileSync}=await import('node:fs')
const mp3=await createMp3Encoder(),back=new MPEGDecoder();await back.ready
const loud=x=>{let sum=0;for(const v of x)sum+=v*v;return Math.sqrt(sum/x.length)}
const tts=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'fp32',device:'cpu'})
const done=known();let n=0
for(const [i,c] of clips.entries()){
 if(i%parts!==part||(done[c.file]===c.hash&&existsSync(folder+c.file+'.mp3')))continue
 const {audio,sampling_rate}=await tts.generate(c.text,{voice:c.voice,speed:c.voice==='bm_george'?.95:1})
 // Cut the silence at both ends and bring every voice to the same loudness.
 let a=0,b=audio.length-1,peak=0;for(const x of audio)peak=Math.max(peak,Math.abs(x))
 while(a<b&&Math.abs(audio[a])<peak*.02)a++;while(b>a&&Math.abs(audio[b])<peak*.02)b--
 const pad=Math.round(sampling_rate*.09),cut=audio.subarray(Math.max(0,a-pad),Math.min(audio.length,b+pad*2))
 const gain=Math.min(.12/loud(cut),.95/peak),sound=Float32Array.from(cut,x=>x*gain)
 mp3.configure({sampleRate:sampling_rate,channels:1,bitrate:32})
 const file=Buffer.concat([Buffer.from(mp3.encode([sound])),Buffer.from(mp3.finalize())])
 // An encoder can fail without an error, so every file is decoded again and must be as loud as the original.
 await back.reset();const heard=back.decode(file).channelData[0],ratio=loud(heard)/loud(sound)
 if(!(ratio>.7&&ratio<1.3))throw Error(c.file+' came out at '+Math.round(ratio*100)+'% of its loudness')
 writeFileSync(folder+c.file+'.mp3',file);appendFileSync(log(part),c.file+' '+c.hash+'\n')
 if(++n%25===0)console.log(n)
}
console.log('finished',n)
