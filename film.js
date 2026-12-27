const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
function landscape(night) {
  const plate = document.createElement('canvas')
  plate.width = 1440
  plate.height = 600
  const c = plate.getContext('2d')
  let seed = night ? 810 : 393
  function rand() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  function gradient(y,h,colors){
    const g = c.createLinearGradient(0,y,0,y+h)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    c.fillStyle = g
    c.fillRect(0,y,1440,h)
  }
  gradient(0,410,night?['#071029','#234583','#73c6d5']:['#953955','#fc8152','#ffdc83'])
  for(let i=0;i<450;i++){
    c.fillStyle=night?'#ffffff99':'#ffda9b28'
    c.fillRect(rand()*1440,rand()*310,night?rand()*3:rand()*180,rand()*2)
  }
  c.fillStyle=c.shadowColor=night?'#d9faff':'#fff6be'
  c.shadowBlur=65
  c.beginPath()
  c.arc(925,183,89,0,Math.PI*2)
  c.fill()
  c.shadowBlur=0
  const layers=night?['#4875a5','#304e83','#1a335e','#101e42']:['#f19155','#d06446','#9c4050','#58283f']
  layers.forEach((col,i)=>{
    c.fillStyle=col
    let drift=0
    for(let x=0;x<1440;x++){
      drift=drift*.987+(rand()-.5)*6
      const y=294+i*47-Math.abs(x-925)*.18+drift+30*Math.sin(x/87+i*17)+9*Math.cos(x/15+i)
      c.fillRect(x,y,1,450-y)
    }
  })
  if(night){
    for(let i=0;i<125;i++){
      const x=rand()*1440, y=380-rand()*130*(.2+Math.abs(x-925)/600)
      c.fillStyle='#122547'
      c.fillRect(x,y,32,420-y)
      c.fillRect(x+13,y-14,2,16)
      c.fillStyle='#ffdfa9'
      for(let j=y+5;j<410;j+=8) if(rand()>.5)c.fillRect(x+rand()*25,j,4,3)
    }
  }
  gradient(410,190,night?['#5379a0','#0b1634']:['#fda65b','#58283f'])
  for(let i=0;i<2300;i++){
    const x=rand()*1440,y=410+rand()*190
    c.fillStyle=Math.abs(x-910)<rand()*(y-230)*.46?'#fffcd9aa':rand()>.5?'#ffffff33':'#160d3322'
    c.fillRect(x,y,1+rand()*43,rand()*3)
  }
  const grain = c.getImageData(0,0,1440,600)
  for(let i=0;i<grain.data.length;i+=4){
    const v=(rand()-.5)*18
    for(let j=0;j<3;j++)grain.data[i+j]+=v
  }
  c.putImageData(grain,0,0)
  return plate
}
const plates=[landscape(false),landscape(true)]
const overlay=canvas.cloneNode().getContext('2d')
function shot(t, night=0, ctx=canvas.getContext('2d')){
  ctx.save()
  ctx.beginPath()
  ctx.rect(0,0,1440,600)
  ctx.clip()
  ctx.drawImage(plates[night],0,0)
  const ink=night?'#070b1a':'#29192b'
  ctx.fillStyle=ink
  ctx.fillRect(0,481,1440,18)
  for(let x=36;x<1440;x+=216){
    ctx.fillRect(x,497,23,112)
    ctx.fillRect(x-12,497,47,16)
    ctx.fillRect(x+21,354,4,127)
    ctx.fillRect(x+9,364,28,4)
    ctx.beginPath()
    ctx.moveTo(x+23,364)
    ctx.quadraticCurveTo(x+131,386,x+239,364)
    ctx.strokeStyle=ink
    ctx.lineWidth=2
    ctx.stroke()
  }
  ctx.fillRect(0,365,60,2)
  for(let i=0;i<7;i++){
    const x=436+t*247-168*i
    ctx.fillStyle=ink
    ctx.beginPath()
    ctx.roundRect(x,426,165,52,[7,i?7:45,4,4])
    ctx.fill()
    ctx.fillRect(x+8,421,94,6)
    ctx.fillRect(x+12,477,131,6)
    ctx.fillStyle=night?'#ffc960':'#ffcc86'
    for(let j=0;j<(i?7:6);j++)ctx.fillRect(x+9+j*21,437,15,16)
    ctx.fillRect(x,461,160,2)
  }
  for(let i=0;i<8;i++){
    const x=195+i*44+t*56,y=150+Math.sin(i*7)*37-t*14
    const flap=7*Math.sin(t*7+i)
    ctx.beginPath()
    ctx.moveTo(x-13,y-flap)
    ctx.lineTo(x,y+3)
    ctx.lineTo(x+12,y-flap)
    ctx.stroke()
  }
  ctx.restore()
}
