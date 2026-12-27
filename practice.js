;(()=>{
 const original=()=>[0,1,2,3].map((id,i)=>({id,duration:[1,1,1.5,2][i],push:false,flip:false}))
 const store='cut-edit-v1'
 function load(){
  try{
   const saved=JSON.parse(localStorage.getItem(store))
   if(Array.isArray(saved)&&saved.length===4&&saved.every(s=>Number.isInteger(s.id)&&s.id>=0&&s.id<=5&&Number.isFinite(s.duration)&&s.duration>=.5&&s.duration<=5))return saved
  }catch{}
  return original()
 }
 window.mountPractice=(root,en,chapter)=>{
  let shots=load(),index=[0,3,1,2,3,3,3][chapter],clock=0,playing=false,last=0,raf
  const t=(zh,eng)=>en?eng:zh
  const names=t(['店外全景','咖啡师','倒咖啡','熟客留言','拉花','杯子落桌'],['Café exterior','Barista','Pour','Note','Latte art','Cup landing'])
  const details=t(['清晨，咖啡店门口挂着营业牌','中景，咖啡师在柜台后抬眼','特写，咖啡倒进青瓷杯','俯拍，杯边的纸条写着「老陈，照旧」','俯拍青瓷杯里的拉花','平视，杯子在镜头中段轻放到桌面'],['Wide shot of the open café in morning light','Medium shot of the barista behind the counter','Close-up of coffee pouring into a teal cup','Overhead view of the note “Your usual, Chen”','Overhead view of the latte art','Side view of the cup touching the table halfway through the shot'])
  root.innerHTML=`<div class="coffee">
   <canvas width="1440" height="600" aria-label="${t('短片预览','Short film')}"></canvas>
   <div class="tools"><button data-do="play"></button><button data-do="start">↺</button><input class="position" type="range" min="0" step=".01" aria-label="${t('播放位置','Playhead')}"><output></output></div>
   <div class="strip"></div>
   <div class="tools"><b class="num"></b><select aria-label="${t('画面','Shot')}">${names.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select>
   <button data-do="left">${t('前移','Earlier')}</button><button data-do="right">${t('后移','Later')}</button>
   <label>${t('时长','Duration')} <input class="duration" type="range" min=".5" max="5" step=".5"><span></span></label></div>
   <div class="tools"><label><input type="checkbox" class="push">${t('缓慢放大','Slow zoom')}</label>
   <label><input type="checkbox" class="flip">${t('杯把朝左','Left handle')}</label>
   <button data-do="room">${t('环境声','Room tone')}</button><button data-do="cup">${t('落杯声','Cup sound')}</button>
   <button data-do="reset">${t('恢复示例','Reset')}</button></div>
   <p class="advice"></p>
   <div class="tools"><b>${t('我的镜头清单','My shot list')}</b><button data-do="copy">${t('复制给 AI','Copy for AI')}</button></div>
   <pre></pre></div>`
  const $=q=>root.querySelector(q),btn=name=>$('[data-do="'+name+'"]')
  const draw=$('canvas').getContext('2d'),seek=$('.position'),strip=$('.strip')
  const total=(n=shots.length)=>shots.slice(0,n).reduce((a,s)=>a+s.duration,0)
  let room=false,clink=false
  function paint(out,s,u){
   ctx.save()
   if(s.push){
    const z=1+u*.22
    ctx.translate(720,300);ctx.scale(z,z);ctx.translate(-720,-300)
   }
   const flip=s.flip&&s.id>=2
   if(flip){ctx.translate(1440,0);ctx.scale(-1,1)}
   if(s.id===5)window.drawCup(u)
   else if(s.id===4)terms.find(x=>x.id==='sequence').render(3+u*.98)
   else window.paintCafe(s.id,u*1.9,flip)
   ctx.restore()
   out.drawImage(canvas,0,0,out.canvas.width,out.canvas.height)
  }
  function controls(){
   const s=shots[index]
   text('.num','0'+(index+1))
   $('select').value=s.id
   $('.duration').value=s.duration
   text('.tools label span',s.duration+' s')
   $('.flip').checked=s.id>=2&&s.flip
   $('.flip').disabled=s.id<2
   $('.push').checked=s.push
   btn('left').disabled=index===0;btn('right').disabled=index===3
   for(const [i,b] of [...strip.children].entries())b.setAttribute('aria-pressed',i===index)
  }
  function text(selector,str){$(selector).textContent=str}
  function drawAt(time){
   clock=Math.max(0,Math.min(time,total()))
   const i=shots.findIndex((_,i)=>clock<total(i+1))
   const next=i<0?3:i
   if(index!==next){index=next;controls()}
   paint(draw,shots[index],(clock-total(index))/shots[index].duration)
   seek.value=clock
   text('output',clock.toFixed(1)+' / '+total().toFixed(1)+' s')
  }
  function rebuild(){
   try{localStorage.setItem(store,JSON.stringify(shots))}catch{}
   strip.replaceChildren()
   shots.forEach((s,i)=>{
    const b=document.createElement('button')
    b.innerHTML='<canvas width="324" height="135"></canvas><span>0'+(i+1)+' · '+s.duration+'s</span>'
    b.title=names[s.id]
    paint(b.firstChild.getContext('2d'),s,.6)
    b.onclick=()=>{pause();drawAt(total(i))}
    strip.append(b)
   })
   seek.max=total()
   controls();drawAt(total(index))
   let msg=t('从下拉菜单换镜头，点缩略图选择要编辑的片段。','Pick a thumbnail and change its shot using the menu.')
   if(new Set(shots.filter(s=>s.id>=2).map(s=>s.flip)).size>1)msg=t('连戏检查 · 杯把在镜头之间换了边。','Continuity check · The handle changes sides.')
   else if(!shots.some(s=>s.id===3))msg=t('现在看不见留言了。还能猜到这杯咖啡是给谁的吗？','Without the note, can you tell who the coffee is for?')
   else if(shots.some(s=>s.id===3&&s.duration<1.5))msg=t('留言停留不到 1.5 秒，正常播放时能读完吗？','The note lasts under 1.5 seconds. Can you read it?')
   text('.advice',msg)
   updateSound()
  }
  function updateSound(){
   btn('room').setAttribute('aria-pressed',room)
   btn('cup').setAttribute('aria-pressed',clink)
   const lines=shots.map((s,i)=>'0'+(i+1)+' · '+s.duration+'s  '+details[s.id]+' · '+(s.push?t('缓慢放大','slow zoom'):t('固定机位','locked'))+(s.id>=2?(s.flip?t('，杯把朝左',', handle left'):t('，杯把朝右',', handle right')):''))
   text('pre',[t('按以下顺序剪一支短片，保持清晨暖光。','Edit these shots in order. Keep warm morning light.'),...lines,room?t('保持咖啡店底声。','Keep café ambience.'):'',clink&&shots.some(s=>s.id===5)?t('杯子触桌时加一声轻响。','Add a clink when the cup lands.'):''].filter(Boolean).join('\n'))
  }
  function pause(){
   playing=false;cancelAnimationFrame(raf);window.fx.stop()
   btn('play').textContent=t('▶ 播放','▶ Play')
  }
  function frame(now){
   const prev=clock
   drawAt(clock+(now-last)/1000);last=now
   if(clink)shots.forEach((s,i)=>{
    const hit=total(i)+s.duration*.5
    if(s.id===5&&prev<hit&&clock>=hit)window.fx.hit()
   })
   if(clock>=total())pause()
   else raf=requestAnimationFrame(frame)
  }
  function play(){
   if(playing){pause();return}
   if(clock>=total())drawAt(0)
   playing=true;last=performance.now()
   if(room)window.fx.bed('room')
   btn('play').textContent=t('Ⅱ 暂停','Ⅱ Pause')
   raf=requestAnimationFrame(frame)
  }
  btn('play').onclick=play
  draw.canvas.onclick=play
  btn('start').onclick=()=>{pause();drawAt(0);play()}
  btn('start').title=t('从头播放','Play from start')
  seek.oninput=()=>{pause();drawAt(+seek.value)}
  for(const [key,delta] of [['left',-1],['right',1]])btn(key).onclick=()=>{
   pause()
   const other=index+delta
   ;[shots[other],shots[index]]=[shots[index],shots[other]]
   index=other;rebuild()
  }
  $('select').onchange=e=>{pause();shots[index].id=+e.target.value;rebuild()}
  $('.duration').oninput=e=>{pause();shots[index].duration=+e.target.value;rebuild()}
  for(const k of ['push','flip'])$('.'+k).onchange=e=>{pause();shots[index][k]=e.target.checked;rebuild()}
  btn('room').onclick=()=>{
   room=!room;window.fx.enable()
   if(room&&!playing)play()
   else if(room)window.fx.bed('room')
   else window.fx.stop()
   updateSound()
  }
  btn('cup').onclick=()=>{
   clink=!clink;window.fx.enable()
   if(clink){
    pause()
    if(!shots.some(s=>s.id===5)){window.fx.hit();text('.advice',t('试听落杯声。选择「杯子落桌」镜头后，声音会在触桌时自动响起。','Choose a Cup landing shot to sync this sound to the picture.'));updateSound();return}
    drawAt(total(shots.findIndex(s=>s.id===5)));play()
   }
   updateSound()
  }
  btn('reset').onclick=()=>{pause();shots=original();index=0;room=clink=false;rebuild()}
  btn('copy').onclick=async()=>{
   try{await navigator.clipboard.writeText($('pre').textContent);btn('copy').textContent=t('已复制','Copied')}
   catch{const r=document.createRange();r.selectNodeContents($('pre'));getSelection().removeAllRanges();getSelection().addRange(r);btn('copy').textContent=t('已选中，请复制','Selected for copying')}
   setTimeout(()=>{if(root.contains(strip))btn('copy').textContent=t('复制给 AI','Copy for AI')},1600)
  }
  pause();rebuild()
  return pause
 }
})()
