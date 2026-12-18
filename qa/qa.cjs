const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{
const b=await chromium.launch({channel:'chrome'});try{
const p=await b.newPage({acceptDownloads:true,deviceScaleFactor:1});p.setDefaultTimeout(3500);
p.on('pageerror',e=>console.log('ERROR',e.message))
await p.route('https://**/*',r=>r.abort())
await p.goto(require('url').pathToFileURL(process.argv[2]||'Icon-Shelf-7.0.html').href)
await p.click('#local')
const check=async()=>p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('body *')].filter(x=>x.clientWidth&&((x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).textOverflow!='ellipsis'&&x.tagName!='INPUT')||(x.scrollHeight>x.clientHeight+2&&getComputedStyle(x).overflowY=='auto'))).map(x=>x.id||x.tagName)].slice(0,12))
for(let width of [1920,1440,1280,1024,820,768,390,320]){
await p.setViewportSize({width,height:width===1280?720:900})
await p.evaluate(()=>scrollTo(0,0))
console.log(width,await check())
if([1440,390].includes(width))await p.screenshot({path:'qa'+width+'.png'})
}

await p.click('.toEditor');await p.click('.toGrid')
await p.evaluate(()=>scrollTo(0,0))
const click=s=>p.locator(s).first().click()
for(let w of [320,390,801,1440]){
await p.setViewportSize({width:w,height:720})
for(let id of ['backup','plus6','past6','add6']){
await click('#'+id);console.log(w,id,await check());await click('#closeP')}
for(let i of [1,2,3,4,5,6]){
await click('#stylebar button:nth-child('+i+')')
await click('#iconTab')
let c=await check();if(c.length>1||c[0])console.log(w,i,c)
await click('#bgTab')
}
}
await click('#local');await click('#grid button:nth-child(2)');await click('#heart');console.log(await p.innerText('#fav'))
await click('#multi');await click('#grid button');await p.fill('#q','arrow');await p.waitForTimeout(400);await click('#grid button');console.log(await p.innerText('#basket'))
for(let id of ['zip','download','png','exportP']){
if(id==='exportP')await click('#backup')
let [d]=await Promise.all([p.waitForEvent('download'),click('#'+id)]);console.log(d.suggestedFilename(),require('fs').statSync(await d.path()).size)}

await click('#closeP')
await p.setViewportSize({width:1280,height:720})
await p.locator('#border').fill('2')
await p.evaluate(()=>scrollTo(0,1300))
console.log(await p.locator('#borderRow').getAttribute('style'),await p.locator('#png').boundingBox())

}finally{await b.close()}})()
