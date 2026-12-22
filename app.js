const $=id=>document.getElementById(id)
const nav=document.querySelector('nav')
const pad=n=>String(n).padStart(2,'0')
let active,frame,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
let start,copyTimer
function list(){
  const query=$('search').value.trim().toLowerCase()
  let category=''
  nav.replaceChildren()
  terms.forEach((term,i)=>{
    if(![term.cn,term.en,term.category,term.id].join(' ').toLowerCase().includes(query))return
    if(category!==term.category){
      category=term.category
      nav.appendChild(document.createElement('h3')).textContent=category
    }
    const link=document.createElement('a')
    link.href='#'+term.id
    link.onclick=()=>{if(term===active){ $('search').value=''; list() }}
    link.innerHTML='<span>'+pad(i+1)+'</span>'+term.cn
    if(term===active)link.setAttribute('aria-current','page')
    nav.append(link)
  })
  if(!nav.childElementCount)nav.textContent='未找到相关术语'
}
function show(){
  active=terms.find(term=>term.id===location.hash.slice(1))||terms[0]
  document.querySelector('h1').textContent=active.cn
  document.title=active.cn+' · 切点'
  for(const key of ['category','en','definition','example','prompt'])$(key).textContent=active[key]
  $('count').textContent=pad(terms.indexOf(active)+1)+' / '+terms.length
  $('track').innerHTML=active.blocks.split('|').map(block=>'<span>'+block+'</span>').join('')
  $('search').value=''
  $('copy').textContent='复制提示词'
  list()
  nav.querySelector('[aria-current]').scrollIntoView({block:'nearest',inline:'nearest'})
  draw(0)
  run(playing)
}
function draw(n){
  frame=n
  active.render(n/24)
  document.querySelector('time').textContent='00:00:'+pad(Math.floor(n/24))+':'+pad(n%24)
  $('seek').value=n
  $('needle').style.left=n/96*100+'%'
}
function run(on){
  playing=on
  start=performance.now()-frame*1000/24
  $('play').textContent=on?'Ⅱ':'▶'
  $('play').setAttribute('aria-label',on?'暂停':'播放')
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
  location.hash=terms[(terms.indexOf(active)+d+terms.length)%terms.length].id
}
$('play').onclick=canvas.onclick=()=>run(!playing)
$('prev').onclick=()=>change(-1)
$('next').onclick=()=>change(1)
$('back').onclick=()=>move(frame-1)
$('forward').onclick=()=>move(frame+1)
$('seek').onpointerdown=()=>run(false)
$('seek').oninput=e=>move(+e.target.value)
$('search').oninput=list
$('copy').onclick=async()=>{
  const term=active
  try{
    await navigator.clipboard.writeText(term.prompt)
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('prompt'))
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    if(!document.execCommand('copy')){
      $('copy').textContent='请手动复制'
      return
    }
    selection.removeAllRanges()
  }
  if(term!==active)return
  $('copy').textContent='已复制'
  clearTimeout(copyTimer)
  copyTimer=setTimeout(()=>$('copy').textContent='复制提示词',1700)
}
window.onhashchange=show
show()
requestAnimationFrame(tick)
