const $=id=>document.getElementById(id)
const nav=document.querySelector('nav')
const pad=n=>String(n).padStart(2,'0')
const tr=(zh,en)=>english?en:zh
let active,frame,start,copyTimer,english,promptIndex
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
try{$('language').value=localStorage.getItem('cut-terms-language')||'both'}catch{}

function promptText(){
 clearTimeout(copyTimer)
 $('promptLang').textContent=promptIndex?'中文':'EN'
 $('promptLang').setAttribute('aria-label',promptIndex?'切换为中文提示词':'Show English prompt')
 $('prompt').lang=promptIndex?'en':'zh-CN'
 $('prompt').textContent=active.prompt[promptIndex]
 $('copy').textContent=tr('复制提示词','Copy prompt')
}

function present(term,reset){
 active=term
 english=$('language').value==='en'
 promptIndex=Number(english)
 const both=$('language').value==='both'
 $('definition').textContent=tr(...active.definition)
 $('translation').textContent=both?active.definition[1]:''
 $('example').textContent=tr(...active.example)
 $('sampleEn').textContent=both?active.example[1]:''
 $('track').replaceChildren()
 for(const block of tr(...active.blocks).split('|')){
  $('track').appendChild(document.createElement('span')).textContent=block
 }
 $('voice').hidden=!['a-roll','b-roll'].includes(active.id)
 $('voice').textContent=tr('访谈音轨连续 · 无声演示','Interview continues · silent demo')
 canvas.setAttribute('aria-label',tr(...active.name)+' · '+tr('演示','Demo'))
 for(const [id,cn,en] of [['back','上一帧','Previous frame'],['forward','下一帧','Next frame'],['seek','拖动播放头','Scrub timeline']])$(id).setAttribute('aria-label',tr(cn,en))
 document.querySelector('section').setAttribute('aria-label',tr('演示监视器','Preview'))
 promptText()
 draw(reset?0:frame)
 run(playing)
}
function draw(n){
 const previous=frame
 frame=n
 ctx.save()
 ctx.beginPath()
 active.render(n/24)
 if(playing)window.fx.sync(active.id,n/24,previous/24)
 ctx.restore()
 document.querySelector('time').textContent='00:00:'+pad(Math.floor(n/24))+':'+pad(n%24)
 $('seek').value=n
 $('needle').style.left=n/96*100+'%'
}
function run(on){
 if(!on)window.fx.stop()
 playing=on
 start=performance.now()-frame*1000/24
 $('play').textContent=on?'Ⅱ':'▶'
 $('play').setAttribute('aria-label',on?tr('暂停','Pause'):tr('播放','Play'))
}
function tick(now){
 if(playing&&document.body.dataset.view!=="studio"){
  const n=Math.max(0,Math.floor((now-start)*24/1000))%96
  if(n!==frame)draw(n)
 }
 requestAnimationFrame(tick)
}
function move(n){
 run(false)
 draw((n+96)%96)
}
$('play').onclick=canvas.onclick=()=>run(!playing)
$('back').onclick=()=>move(frame-1)
$('forward').onclick=()=>move(frame+1)
$('seek').onpointerdown=()=>run(false)
$('seek').oninput=e=>move(+e.target.value)
$('promptLang').onclick=()=>{promptIndex=1-promptIndex;promptText()}
$('copy').onclick=async()=>{
 const text=$('prompt').textContent
 try{
  await navigator.clipboard.writeText(text)
 }catch{
  const range=document.createRange()
  range.selectNodeContents($('prompt'))
  const selection=window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
  if(!document.execCommand('copy')){
   $('copy').textContent=tr('请选中复制','Copy manually')
   return
  }
  selection.removeAllRanges()
 }
 if(text!==$('prompt').textContent)return
 $('copy').textContent=tr('复制成功','Copied!')
 clearTimeout(copyTimer)
 copyTimer=setTimeout(promptText,1700)
}
$('shareBtn').onclick=()=>{
 window.CutShare?.open({
  id:active.id,
  en:english,
  title:tr(...active.name),
  altTitle:active.name[english?0:1],
  category:tr(...active.category),
  indexLabel:pad(terms.indexOf(active)+1)+' / '+terms.length,
  definition:tr(...active.definition),
  subDefinition:$('language').value==='both'?active.definition[1]:'',
  sourceCanvas:canvas
 })
}
window.onkeydown=e=>{
 if(document.body.dataset.view==='studio'||$('shareDialog').open||e.target.matches('input,button,select,a')||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.key==='ArrowLeft')move(frame-1)
 if(e.key==='ArrowRight')move(frame+1)
 if(e.code==='Space'){e.preventDefault();run(!playing)}
}
english=$('language').value==='en'
function switchLanguage(){
 english=$('language').value==='en'
 try{localStorage.setItem('cut-terms-language',$('language').value)}catch{}
}
requestAnimationFrame(tick)
