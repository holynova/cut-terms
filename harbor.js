function harborPlate(night){
 const c=canvas.cloneNode().getContext('2d')
 let seed=23
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const ink=night?'#102343':'#154561', cream=night?'#bbd1e0':'#fff1cd'
 const rect=(color,...args)=>{c.fillStyle=color;c.fillRect(...args)}
 function grad(y,h,colors){
  const g=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  rect(g,0,y,1440,h)
 }
 function shape(color,points){
  c.fillStyle=color
  c.beginPath()
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.closePath()
  c.fill()
 }
 grad(0,386,night?['#111b41','#32517c','#ed9a90']:['#228ac3','#81d2da','#ffebb9'])
 if(night)for(let i=0;i<170;i++)rect('#fff5cd99',rand()*1440,rand()*300,2,2)
 c.beginPath()
 c.arc(448,night?108:218,night?45:73,0,Math.PI*2)
 c.shadowColor='#fff0b4';c.shadowBlur=54
 c.fillStyle='#fff4c6';c.fill()
 c.shadowBlur=0
 for(let i=0;i<20;i++){
  const x=rand()*1560-110,y=rand()*208+48
  for(let j=0;j<12;j++)rect(night?'#a796bd1f':'#fff8db42',x+rand()*110,y-rand()*j*1.8,rand()*135,3+rand()*4)
 }
 for(let i=0;i<3;i++){
  const color=(night?['#794e70','#4f4267','#202e51']:['#77afbb','#548ca7','#296889'])[i]
  for(let x=0;x<1440;x+=2){
   const h=Math.max(0,(Math.abs(x-493)/6+Math.sin(x/101+i)*38+Math.sin(x/30-i)*10+rand()*5)-i*29)
   rect(color,x,386-h,2,h+1)
  }
 }
 grad(386,214,night?['#444b79','#0a2343']:['#41b4bd','#095079'])
 for(let i=0;i<1500;i++){
  const x=rand()*1440,y=386+rand()*214
  rect(Math.abs(x-448)<rand()*(y-280)*.65?'#ffe2a689':'#c6ffff36',x,y,rand()*41+3,rand()*2+.3)
 }
 shape(ink,[825,427,900,393,947,341,1060,305,1190,315,1310,283,1440,308,1440,436])
 shape(night?'#335366':'#689855',[899,396,944,332,1070,301,1190,308,1300,270,1440,283,1440,310,1170,335,984,335])
 for(let i=0;i<90;i++){
  const x=930+rand()*500
  rect('#ffffff14',x,352+rand()*72,rand()*67,rand()*5)
 }
 shape(cream,[1031,318,1055,136,1111,136,1135,318])
 for(let y=161;y<310;y+=80){
  const a=(y-136)*.132
  shape('#d14a3d',[1055-a,y,1111+a,y,1116+a,y+38,1050-a,y+38])
 }
 shape('#08173644',[1090,136,1111,136,1135,318,1098,318])
 for(let y=210;y<290;y+=60)rect(ink,1076,y,13,20)
 rect(ink,1040,126,86,13)
 rect(ink,1052,83,62,44)
 rect(night?'#ffda7e':'#c2e9e1',1058,89,50,29)
 rect(ink,1081,86,4,36)
 rect(ink,1081,44,4,30)
 shape('#cb4432',[1038,83,1083,55,1128,83])
 for(let x=1230;x<1440;x+=28){
  const y=217+rand()*46
  shape(ink,[x-31,293,x,y-26,x+31,293])
 }
 return c.canvas
}
const coast=[harborPlate(false),harborPlate(true)]
function harbor(t,night=0){
 ctx.save()
 ctx.beginPath()
 ctx.rect(0,0,1440,600);ctx.clip()
 ctx.drawImage(coast[night],0,0)
 const fill=(color,points)=>{
  ctx.fillStyle=color;ctx.beginPath()
  for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1])
  ctx.closePath();ctx.fill()
 }
 if(night){
  const y=245+140*Math.sin(t*1.45)
  const light=ctx.createLinearGradient(1083,105,160,y)
  light.addColorStop(0,'#ffe8a7b0');light.addColorStop(1,'#ffe8a700')
  fill(light,[1080,94,100,y-94,100,y+96,1080,112])
 }
 for(let i=0;i<70;i++){
  ctx.fillStyle='rgba(255,245,195,'+(.28+.27*Math.sin(i*7+t*4))+')'
  ctx.fillRect(350+i*87%177,392+i*33%198,13+16*Math.sin(t+i),2)
 }
 for(let i=0;i<4;i++){
  const x=779-i*45-t*61,y=112+Math.sin(i*2)*30+t*11,w=8*Math.cos(t*5+i)
  ctx.beginPath();ctx.moveTo(x-16,y-w);ctx.lineTo(x,y+3);ctx.lineTo(x+16,y-w)
  ctx.strokeStyle='#173353';ctx.lineWidth=3;ctx.stroke()
 }
 ctx.translate(215+t*151,488+Math.sin(t*4)*4)
 ctx.rotate(.035*Math.sin(t*3))
 fill('#102640',[-100,-20,112,-20,87,3,-73,3])
 fill('#fbac60',[-100,-20,112,-20,106,-14,-94,-14])
 ctx.fillStyle='#152244';ctx.fillRect(-3,-199,5,180)
 fill(night?'#c9c1ba':'#fff3ce',[-8,-192,-8,-33,-87,-33])
 fill('#f25e43',[6,-177,6,-33,100,-33])
 fill('#ffd070',[0,-196,0,-180,-42,-189])
 for(let i=0;i<14;i++){
  ctx.fillStyle=i%3?'#eaf8e979':'#eaf8e9'
  ctx.fillRect(-91-((t*79+i*41)%132),i%5*3-2,31,2)
 }
 ctx.restore()
}
