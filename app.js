const $=id=>document.getElementById(id)
const nav=document.querySelector('nav')
const pad=n=>String(n).padStart(2,'0')
const tr=(zh,en)=>english?en:zh
const norm=s=>s.toLowerCase().replace(/[\s‐‑–—-]/g,'')
const categories=new Map(terms.map(t=>[t.category[0],t.category]))
let active,frame,start,copyTimer,english,promptIndex
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
try{$('language').value=localStorage.getItem('cut-terms-language')||'both'}catch{}

function collection(){
 const category=$('filter').value
 return category?terms.filter(term=>term.category[0]===category):terms
}
function revealCurrent(){
 const current=nav.querySelector('[aria-current]')
 if(!current)return
 if(matchMedia('(max-width:820px)').matches){
  nav.scrollLeft=current.offsetLeft-(nav.clientWidth-current.offsetWidth)/2
 }else{
  nav.scrollTop=current.offsetTop-(nav.clientHeight-current.offsetHeight)/2
 }
}
window.addEventListener('resize',revealCurrent)
function list(){
 const query=norm($('search').value)
 let category=''
 nav.replaceChildren()
 for(const term of collection()){
  if(query&&![...term.name,...term.category,term.id,...term.definition].some(word=>norm(word).includes(query)))continue
  if(category!==term.category[0]){
   category=term.category[0]
   nav.appendChild(document.createElement('h3')).textContent=tr(...term.category)
  }
  const link=document.createElement('a')
  link.href='#'+term.id
  link.innerHTML='<span>'+pad(terms.indexOf(term)+1)+'</span>'+tr(...term.name)
  if(term===active)link.setAttribute('aria-current','page')
  nav.append(link)
 }
 if(!nav.childElementCount)nav.textContent=tr('暂无相关术语，试试「特写」','No matches found. Try “close-up”.')
 if(!query)revealCurrent()
}
function promptText(){
 clearTimeout(copyTimer)
 $('promptLang').textContent=promptIndex?'中文':'EN'
 $('promptLang').setAttribute('aria-label',promptIndex?'切换为中文提示词':'Show English prompt')
 $('prompt').lang=promptIndex?'en':'zh-CN'
 $('prompt').textContent=active.prompt[promptIndex]
 $('copy').textContent=tr('复制提示词','Copy prompt')
}
function describe(){
 const both=$('language').value==='both'
 const name=tr(...active.name)
 document.querySelector('h1').textContent=name
 document.title=name+' · '+tr('切点','Cutpoint')
 $('en').textContent=active.name[english?0:1]
 $('category').textContent=tr(...active.category)
 $('definition').textContent=tr(...active.definition)
 $('translation').textContent=both?active.definition[1]:''
 $('example').textContent=tr(...active.example)
 $('sampleEn').textContent=both?active.example[1]:''
 $('sampleTitle').textContent=tr('应用实例','Example')
 $('count').textContent=pad(terms.indexOf(active)+1)+' / '+terms.length
 $('track').replaceChildren()
 for(const block of tr(...active.blocks).split('|')){
  $('track').appendChild(document.createElement('span')).textContent=block
 }
 $('voice').hidden=!['a-roll','b-roll'].includes(active.id)
 $('voice').textContent=tr('访谈音轨连续 · 无声演示','Interview continues · silent demo')
 canvas.setAttribute('aria-label',name+' · '+tr('演示','Demo'))
 promptText()
 list()
}
function language(){
 english=$('language').value==='en'
 promptIndex=Number(english)
 document.documentElement.lang=tr('zh-CN','en')
 $('book').textContent=tr('视频术语图鉴　 /　 ','Video glossary  /  ')
 $('search').placeholder=tr('输入中英文搜术语','Search EN / Chinese')
 const filter=$('filter'), selected=filter.value
 filter.replaceChildren(new Option(tr('全部分类','All')+' · '+terms.length,''))
 for(const [key,label] of categories)filter.add(new Option(tr(...label),key))
 filter.value=selected
 for(const [id,cn,en] of [
  ['prev','上一词','Previous term'],['next','下一词','Next term'],
  ['back','上一帧','Previous frame'],['forward','下一帧','Next frame'],
  ['seek','拖动播放头','Scrub timeline'],['filter','分类','Category'],['search','搜索术语','Search terms']
 ])$(id).setAttribute('aria-label',tr(cn,en))
 $('shareBtn').textContent=tr('分享词条','Share')
 nav.setAttribute('aria-label',tr('词条','Terms'))
 document.querySelector('section').setAttribute('aria-label',tr('演示监视器','Preview'))
}
function show(){
 active=terms.find(term=>term.id===location.hash.slice(1))||terms.find(term=>term.id==='b-roll')||terms[0]
 if(!collection().includes(active))$('filter').value=''
 $('search').value=''
 describe()
 draw(0)
 run(playing)
}
function draw(n){
 frame=n
 ctx.save()
 ctx.beginPath()
 active.render(n/24)
 ctx.restore()
 document.querySelector('time').textContent='00:00:'+pad(Math.floor(n/24))+':'+pad(n%24)
 $('seek').value=n
 $('needle').style.left=n/96*100+'%'
}
function run(on){
 playing=on
 start=performance.now()-frame*1000/24
 $('play').textContent=on?'Ⅱ':'▶'
 $('play').setAttribute('aria-label',on?tr('暂停','Pause'):tr('播放','Play'))
}
function tick(now){
 if(playing){
  const n=Math.max(0,Math.floor((now-start)*24/1000))%96
  if(n!==frame)draw(n)
 }
 requestAnimationFrame(tick)
}
function move(n){
 run(false)
 draw((n+96)%96)
}
function change(d){
 const options=collection()
 location.hash=options[(options.indexOf(active)+d+options.length)%options.length].id
}
$('language').onchange=()=>{
 try{localStorage.setItem('cut-terms-language',$('language').value)}catch{}
 language()
 describe()
 draw(frame)
 run(playing)
}
$('filter').onchange=()=>{
 $('search').value=''
 if(!collection().includes(active))location.hash=collection()[0].id
 else list()
}
$('play').onclick=canvas.onclick=()=>run(!playing)
$('prev').onclick=()=>change(-1)
$('next').onclick=()=>change(1)
$('back').onclick=()=>move(frame-1)
$('forward').onclick=()=>move(frame+1)
$('seek').onpointerdown=()=>run(false)
$('seek').oninput=e=>move(+e.target.value)
$('search').oninput=list
nav.onclick=e=>{
 const link=e.target.closest('a')
 if(link&&link.hash===location.hash){$('search').value='';list()}
}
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
 if($('shareDialog').open||e.target.matches('input,button,select')||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.key==='ArrowLeft')move(frame-1)
 if(e.key==='ArrowRight')move(frame+1)
 if(e.code==='Space'){e.preventDefault();run(!playing)}
}
window.onhashchange=show
language()
show()
requestAnimationFrame(tick)
