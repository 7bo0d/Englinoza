// Lists every Arabic text in the site's own source, as the keys used by the dictionaries in this folder.
// A changing part, such as a number or a name joined in with +, becomes {}.
import {readFileSync,readdirSync} from 'node:fs'
import {parse} from 'acorn'
const arabic=/[\u0621-\u064a]/
// Word meanings stay Arabic in every language mode. lang.js and sw.js write both languages themselves.
const skip=['words.js','det-data.js','lang.js','sw.js']
const tidy=t=>t.replace(/\s+/g,' ').trim()
export function pieces(text){
 const out=[]
 if(/<[a-z/!]/i.test(text)){
  for(const m of text.matchAll(/(?:aria-label|title|placeholder|alt)="([^"]*)"/g))out.push(m[1])
  out.push(...text.replace(/<(script|style|svg)\b.*?<\/\1>|<(\w+) translate="no">.*?<\/\2>|<!--.*?-->/gs,'<br>').split(/<[^>]*>?/))
 }else out.push(text)
 return out.map(tidy).filter(t=>arabic.test(t))
}
export function script(source){
 const found=[],tables=[]
 const add=t=>{t=t.replace(/(\{\})+/g,'{}');if(!arabic.test(t))return;if(t.includes('\n')&&!/<[a-z]/i.test(t))tables.push(t);else found.push(...pieces(t))}
 // i+1 inside a sentence is a number, not text.
 const hasText=n=>n.type==='BinaryExpression'&&n.operator==='+'?hasText(n.left)||hasText(n.right):n.type==='TemplateLiteral'||n.type==='Literal'&&typeof n.value==='string'
 const chain=n=>{
  if(n.type==='BinaryExpression'&&n.operator==='+'){if(hasText(n))return chain(n.left)+chain(n.right);walk(n.left);walk(n.right);return '{}'}
  if(n.type==='Literal')return typeof n.value==='string'?n.value:n.value===null?'{}':String(n.value)
  if(n.type==='TemplateLiteral'){n.expressions.forEach(walk);return n.quasis.map(q=>q.value.cooked).join('{}')}
  walk(n);return '{}'
 }
 function walk(n){
  if(!n||typeof n!=='object')return
  if(Array.isArray(n))return n.forEach(walk)
  if(n.type==='BinaryExpression'&&n.operator==='+'||n.type==='TemplateLiteral'||n.type==='Literal'&&typeof n.value==='string')return add(chain(n))
  for(const [k,v] of Object.entries(n))if(k!=='key'||n.computed)if(v&&typeof v==='object'&&!(v instanceof RegExp))walk(v)
 }
 walk(parse(source,{ecmaVersion:'latest',sourceType:'module',allowReturnOutsideFunction:true}))
 return {found:[...new Set(found)],tables}
}
export const scripts=(dir='public')=>readdirSync(dir).filter(f=>f.endsWith('.js')&&!skip.includes(f)).sort()
export const pages=(dir='public')=>readdirSync(dir,{recursive:true}).map(f=>f.replaceAll('\\','/')).filter(f=>f.endsWith('.html')).sort()
export const load=(f,dir='public')=>readFileSync(dir+'/'+f,'utf8')
