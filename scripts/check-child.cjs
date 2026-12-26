const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const names=['game','bus','metro','boo','dino','music','draw','puzzle','poker']
const games=['kvlab-play','tiny-station','little-metro-driver','flip-boo','dino-truck-match','music-tap','rainbow-draw','block-puzzle','poker-math-games']
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const c=await b.newContext({ignoreHTTPSErrors:true,serviceWorkers:'block',hasTouch:true,viewport:{width:390,height:844},isMobile:true})
if(!process.argv.includes('--live'))await c.route('**/*',r=>{
 const u=new URL(r.request().url()),g=games[names.indexOf(u.hostname.split('.')[0])]
 const file=path.join(process.cwd(),'repos',g||'', 'dist',u.pathname==='/'?'index.html':decodeURIComponent(u.pathname))
 return g&&fs.existsSync(file)?r.fulfill({path:file}):r.abort()
})
let now=1900000000000
const open=async(name,query='')=>{
 const p=await c.newPage()
 p.setDefaultTimeout(15000)
 p.on('pageerror',e=>console.error(name,e.message))
 await p.addInitScript(time=>{if(top===window){window.time=time;Date.now=()=>window.time}},now)
 await p.goto('https://'+name+'.kvlab.cn/'+query,{waitUntil:'domcontentloaded'})
 console.log('open',name,query); await p.waitForSelector('#kv-time')
 return p
}
const tick=p=>p.evaluate(t=>{window.time=t;dispatchEvent(new Event('pageshow'));return document.querySelector('#kv-time').innerText},now)
const play=(p,n)=>p.evaluate(n=>{for(let i=0;i<n;i++){window.time+=4000;dispatchEvent(new Event('pageshow'))}return document.querySelector('#kv-time').innerText},n)
const game=p=>p.frameLocator('#kv-play')
let p=await open('bus','?route=329')
await game(p).locator('#routeButtons button[aria-pressed=true]').waitFor()
assert.equal(await game(p).locator('#routeSelect').inputValue(),'329')
await game(p).locator('#startBtn').tap()
await game(p).locator('#btnAccel').waitFor()
console.log('329',await play(p,150));now+=600000
await p.close()
p=await open('metro')
assert.match(await tick(p),/20:00/)
await game(p).locator('canvas').first().waitFor()
await p.reload()
const q=await open('bus')
await q.setViewportSize({width:1180,height:820})
await game(q).locator('#routeButtons button').first().waitFor()
assert.match(await play(p,150),/10:00/)
assert.match(await play(q,150),/10:00/)
assert.match(await play(p,150),/02:00:00/)
now+=1200000
assert.match(await tick(q),/02:00:00/)
for(const page of [p,q]){assert.equal(await page.locator('iframe').count(),0);await page.close()}
for(const name of names){
 const a=await open(name,'?kvFrame=1')
 assert.match(await tick(a),/02:00:00/)
 assert.equal(await a.locator('iframe').count(),0)
 await a.close()
}
now+=7199000
p=await open('bus','?route=329')
assert.match(await tick(p),/00:01$/)
now+=1000
assert.match(await tick(p),/30:00/)
await p.locator('button').tap()
await game(p).locator('#routeButtons button').first().waitFor()
console.log('lock, direct links, concurrent overlap, 119:59, 120:00 OK')
await play(p,15);now+=60000;await p.close()
p=await open('game')
now+=7199000;assert.match(await tick(p),/29:00/)
now+=1000;assert.match(await tick(p),/30:00/)
await p.close()
p=await open('puzzle')
await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))})
assert.match(await play(p,30),/30:00/);now+=120000
await p.close()
for(const name of names){
 const a=await open(name)
 assert.match(await tick(a),/30:00/)
 if(name==='game')await a.locator('h1').waitFor()
 else {
 await game(a).locator(name==='bus'?'#routeButtons button':name==='metro'?'canvas':'#root > *').first().waitFor({state:'attached'})
 const box=await a.locator('iframe').boundingBox()
 assert.ok(box.y>=26 && box.height>=700)
 }
 console.log(name,'OK')
 await a.close()
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
