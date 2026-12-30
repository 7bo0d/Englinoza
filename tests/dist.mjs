import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
const read=p=>readFileSync('dist/'+p,'utf8')
const pages=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'))
for(const p of pages){
 const html=read(p)
 const scripts=html.match(/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/g)||[]
 assert.equal(scripts.length,/^reading\/[^/]+\//.test(p)?1:0,p)
 assert.ok(html.indexOf("localStorage.whNight")<html.indexOf('</head>'),p)
 assert.ok(html.includes('id="mainContent"')&&html.includes('href="#mainContent"'),p)
 assert.equal(html.includes('id="stepBack"'),!/^(index|move\/index)\.html$/.test(p),'back button: '+p)
 for(const [,url] of html.matchAll(/(?:src|href)="(\/[^"?#]+\.(?:js|css|woff2|png|svg|webmanifest))"/g))assert.ok(existsSync('dist'+url),p+' '+url)
}
const bank=JSON.parse(read('bank.json'))
assert.equal(bank.tests.length,20)
assert.equal(Object.keys(bank.audio).length,925)
for(const f of Object.keys(bank.audio))assert.ok(existsSync('dist/audio/'+f+'.mp3'),f)
assert.ok(!read('sw.js').split('addAll(')[1].split(']).')[0].includes('/bank.json'),'heavy exam bank should load on demand')
assert.ok(read('ads.txt').includes('pub-2184848178220970'))
for(const p of ['profile','player','stats'])assert.ok(read(p+'/index.html').includes('name="robots" content="noindex"'),p)
console.log(pages.length+' pages; 20 tests; 925 recordings; ads isolated to reading pages; offline and SEO checks passed')
