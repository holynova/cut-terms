const {chromium}=require(process.env.PLAYWRIGHT||'playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const url=pathToFileURL(__dirname+'/index.html').href
async function verify(browser,width){
 const page=await browser.newPage({viewport:{width,height:900},offline:true,reducedMotion:'reduce'})
 page.setDefaultTimeout(3000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('requestfailed',r=>{
  if(!r.url().startsWith('https://cloud.umami.is/'))errors.push(r.url())
 })
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.copied=s}})
 })
 await page.goto(url+'#b-roll')
 assert.deepEqual(errors,[])
 const hashes=await page.locator('nav a').evaluateAll(links=>links.map(a=>a.hash))
 assert.equal(new Set(hashes).size,110)
 assert.match(await page.innerText('h1')+await page.innerText('#en'),/B.roll/i)
 const results=await page.evaluate(async hashes=>{
  const failures=[],titles=new Set(),prompts=new Set()
  const get=s=>document.querySelector(s),text=s=>get(s).innerText.trim()
  const set=(selector,value,event)=>{
   const el=get(selector)
   el.value=value
   el.dispatchEvent(new Event(event))
  }
  const img=document.createElement('canvas')
  img.width=144
  img.height=60
  const context=img.getContext('2d',{willReadFrequently:true})
  for(const hash of hashes){
   const change=new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}))
   location.hash=hash
   await change
   const check=(passed,msg)=>{if(!passed)failures.push(hash+' '+msg)}
   check(get('nav a[aria-current]').hash===hash,'selection')
   titles.add(text('h1'))
   const frames=new Set()
   for(const n of [0,11,23,24,36,47,48,54,64,72,86,95]){
    set('#seek',n,'input')
    context.drawImage(get('canvas'),0,0,144,60)
    frames.add(img.toDataURL())
   }
   check(frames.size>1,'no motion')
   if(hash==='#j-cut'||hash==='#l-cut'){
    const c=get('canvas').getContext('2d')
    const audible=(x,y)=>Math.max(...c.getImageData(x,y,1,1).data.slice(0,3))>150
    const second=230+5*90
    check(audible(second,434)===(hash==='#l-cut'),'train audio')
    check(audible(second,532)===(hash==='#j-cut'),'harbor audio')
   }
   check(text('time')==='00:00:03:23','scrub')
   get('#forward').click()
   check(text('time')==='00:00:00:00','step')
   get('#back').click()
   check(text('time')==='00:00:03:23','back')
   const en=text('#translation'),example=text('#sampleEn')
   check(en.length>12&&example.length>10,'translations')
   for(const language of ['zh','en','both']){
    set('#language',language,'change')
    check(document.documentElement.scrollWidth<=innerWidth,'overflow '+language)
    check(text('time')==='00:00:03:23','language reset')
    if(language==='en')check(en===text('#definition')&&example===text('#example'),'English')
    else check(/[\u3400-\u9fff]/.test(text('#definition')),'Chinese')
    if(language!=='both'){
     window.copied=null
     get('#copy').click()
     await Promise.resolve()
     check(window.copied===text('#prompt')&&window.copied.length>15,'copy')
     check(/[\u3400-\u9fff]/.test(window.copied)===(language==='zh'),'prompt language')
     prompts.add(window.copied)
    }
   }
  }
  return {failures,titles:titles.size,prompts:prompts.size}
 },hashes)
 assert.deepEqual(errors,[])
 assert.deepEqual(results,{failures:[],titles:110,prompts:220})
 if(width<801)await page.click('#menu')
 await page.fill('#search','broll')
 await page.locator('nav a[href="#b-roll"]').click()
 await page.waitForSelector('nav a[href="#b-roll"][aria-current]',{state:'attached'})
 assert.equal(await page.innerText('h1'),'辅助画面')
 await page.click('#promptLang')
 assert.doesNotMatch(await page.innerText('#prompt'),/[\u3400-\u9fff]/)
 if(width<801)await page.click('#menu')
 await page.selectOption('#filter','景别')
 await page.waitForFunction(()=>document.querySelector('#group').textContent==='景别')
 await page.click('#next')
 await page.click('#play')
 await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>1)
 await page.reload()
 assert.equal(await page.innerText('#group'),'景别')
 assert.equal(await page.getAttribute('#repoLink','href'),'https://github.com/holynova/cut-terms')
 assert.equal(await page.getAttribute('link[rel="icon"]','href'),'favicon.svg')
 await page.click('#shareBtn')
 await page.waitForSelector('#shareDialog[open]')
 await page.waitForFunction(()=>document.querySelector('#shareCanvas').width===1080&&!document.querySelector('#shareDownload').disabled)
 await page.click('#shareClose')
 assert.deepEqual(errors,[])
 await page.close()
 console.log(width,'PASS',results)
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{for(const w of [1440,360])await verify(b,w)}
 finally{await b.close()}
})()
