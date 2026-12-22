const streetShot=(()=>{
 const c=ctx, ink='#15223b', blue='#20415b', cream='#fff7c8', coral='#f14329'
 const wave=x=>Math.sin(x)*.5+.5
 const ease=t=>.5-.5*Math.cos(t*Math.PI/4)
 function rect(col,x,y,w,h){
  c.fillStyle=col
  c.fillRect(x,y,w,h)
 }
 function oval(col,x,y,w,h=w){
  c.fillStyle=col
  c.beginPath()
  c.ellipse(x,y,w,h,0,0,Math.PI*2)
  c.fill()
 }
 function line(col,width,...p){
  c.strokeStyle=col
  c.lineWidth=width
  c.beginPath()
  c.moveTo(p[0],p[1])
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
  c.stroke()
 }
 function band(y,b,a,z){
  const g=c.createLinearGradient(0,y,0,b)
  g.addColorStop(0,a)
  g.addColorStop(1,z)
  rect(g,-2500,y,6500,b-y)
 }
 function coast(t,sunset){
  band(-200,315,'#356aa1','#ffba87')
  rect('rgba(44,24,89,'+sunset*.8+')',-2500,-200,6500,515)
  const sun=126+225*sunset
  oval('#ffeda646',1040,sun,103)
  oval('#fff7c2',1040,sun,82)
  for(let i=0;i<26;i++){
   const x=((i*871+t*12)%3600)-1150,y=12+wave(i*44)*190
   for(let j=0;j<6;j++)oval('#fff8da5c',x+25*j,y-11*wave(i+j),20+j*6,3+j)
  }
  for(let i=-27;i<54;i++){
   const x=i*64,h=35+146*wave(i*56)*wave(i*4)*wave(i*.3+1)
   rect('#7e7186',x,315-h,66,h)
   rect('#d59987',x+51,315-h,13,h)
   if(i%4===0)rect('#7e7186',x+32,288-h,4,30)
   for(let j=10;j<h;j+=16)rect(wave(j+i)+sunset>1.22?'#ffe689':'#5d6178',x+6,315-h+j,37,4)
  }
  for(let i=0;i<5;i++){
   const x=535-i*55+t*37,y=79+i*13+7*Math.sin(i+t*2),dy=10*Math.sin(i+t*6)
   line(blue,3,x-15,y-dy,x,y+3,x+15,y-dy)
  }
  band(315,600,'#7bb7bb','#245472')
  for(let i=0;i<400;i++){
   const x=i*739%3400-900,y=320+i*131%160
   const near=Math.abs(x-1040)<105+65*wave(i)
   rect(near?'#ffe798':'#b4d9cf88',x+18*Math.sin(t*2+i),y,10+40*wave(i+t),2)
  }
 }
 function rail(offset){
  for(let i=-7;i<16;i++){
   const x=i*270+offset
   rect(blue,x,387,8,95)
   line(blue,3,x,391,x+270,480)
  }
  rect(blue,-2000,383,6000,10)
  rect('#ffd483',-2000,383,6000,2)
  rect(blue,-2000,450,6000,4)
 }
 function lamps(offset){
  for(let i=-5;i<8;i++){
   const x=i*860+offset+175
   if(x< -1200||x>2500)continue
   rect(ink,x,120,12,360)
   rect(ink,x-7,430,26,50)
   line(ink,10,x+6,157,x+60,96,x+114,96)
   line(ink,6,x+6,196,x+60,96)
   oval('#ffed954a',x+108,114,45)
   oval('#fff8c4',x+108,108,25,16)
   oval(ink,x+108,99,32,8)
   rect(coral,x+18,191,48,88)
   rect('#ffa840',x+18,269,48,10)
   oval(cream,x+42,219,13)
  }
 }
 function bike(t,x,velocity){
  c.save()
  c.translate(x,450)
  const phase=t*velocity/54
  const bob=4*Math.sin(phase*2)
  oval('#0c192a77',-38,56,206,9)
  for(const wheel of [-92,92]){
   oval(ink,wheel,0,58)
   oval('#eaf5e1',wheel,0,50)
   oval('#6b8a94',wheel,0,47)
   for(let j=0;j<12;j++){
    const a=j*Math.PI/6+phase
    line('#becac9',2,wheel,0,wheel+47*Math.cos(a),47*Math.sin(a))
   }
   oval(ink,wheel,0,8)
  }
  function leg(angle,col){
   const px=-7+28*Math.cos(angle),py=-14+28*Math.sin(angle)
   const kx=36+18*Math.cos(angle),ky=-72+15*Math.sin(angle)
   line(col,25,-31,-112+bob,kx,ky)
   line(col,17,kx,ky,px,py-7)
   line(cream,13,px-4,py-6,px+14,py-6)
   line(ink,5,px-9,py,px+17,py)
  }
  leg(phase+Math.PI,'#334166')
  line('#ffc349',9,-92,0,-7,-14,-38,-100,-92,0,-7,-14,54,-83,-32,-78)
  line(ink,9,92,0,44,-114,72,-117)
  line(ink,11,-59,-102,-20,-102)
  oval(ink,-7,-14,18)
  line(cream,5,-7,-14,-7+28*Math.cos(phase),-14+28*Math.sin(phase))
  leg(phase,ink)
  c.translate(0,bob)
  line('#c9302b',17,9,-164,40,-136,67,-117)
  line('#ffb083',18,19,-166,29,-193)
  oval('#ffbf8c',37,-202,21,25)
  oval(ink,55,-201,3)
  oval(ink,20,-206,15,22)
  line(ink,10,18,-207,1,-189,-38,-190+6*Math.sin(t*9))
  oval('#ffbc33',30,-218,30,16)
  line(ink,5,11,-212,66,-212)
  line(coral,54,-30,-128,9,-161)
  line('#ff672d',24,-50,-117,9,-163)
  for(let i=0;i<9;i++)line('#ffcf3d',11,-i*11,-174+5*Math.sin(i+t*8),-i*11-11,-174+5*Math.sin(i+1+t*8))
  line('#ec4129',21,2,-161,17,-123,57,-116)
  line('#ffce97',12,56,-116,68,-117)
  line('#fff3cc',5,-3,-160,2,-146)
  c.restore()
 }
 function scene(t,{x=160+t*280,velocity=280,pan=0,travel=0,tilt=0,zoom=1,push=0,roll=0,sunset=0,empty=false}={}){
  c.save()
  c.lineCap='round'
  c.lineJoin='round'
  c.translate(720,300+tilt-65*push)
  c.rotate(roll)
  c.scale(zoom,zoom)
  c.translate(-720-pan,-300)
  function layer(depth,paint){
   c.save()
   c.translate(720,315)
   const scale=1/(1-depth*push)
   c.scale(scale,scale)
   c.translate(-720-travel*depth,-315)
   paint()
   c.restore()
  }
  layer(.12,()=>coast(t,sunset))
  layer(.7,()=>rail(0))
  layer(.86,()=>lamps(0))
  layer(1,()=>{
   band(480,870,'#778395','#273855')
   rect('#f5c885',-2500,480,6500,6)
   for(let i=-9;i<19;i++)rect('#f0d897',i*240,551,126,6)
   if(!empty)bike(t,x,velocity)
  })
  c.restore()
 }
 const fps=['拍摄帧率','Frame rates'],moves=['运镜','Camera movement'],composition=['构图','Composition']
 function rates(t,rate){
  for(let i=0;i<2;i++){
   c.save()
   c.translate(720*i,150)
   c.scale(.5,.5)
   c.beginPath()
   c.rect(0,-300,1440,1200)
   c.clip()
   rect(ink,0,-300,1440,1200)
   c.beginPath()
   c.rect(0,0,1440,600)
   c.clip()
   scene(t*24/(i?rate:24),{x:165+t*132*24/(i?rate:24),velocity:132})
   c.restore()
   c.fillStyle=cream
   c.textAlign='center'
   c.font='bold 42px sans-serif'
   c.fillText((i?rate:24)+' → 24 fps',360+i*720,97)
   c.fillText((i?24/rate:1)+'×',360+i*720,538)
  }
  rect(cream,718,150,4,300)
 }
 lesson('overcrank',['升格','Overcranking'],fps,
 ['用比播放帧率更高的帧率拍摄，再逐帧按较低帧率播放，动作就会放慢。','Capture more frames per second than you play back. Showing every captured frame once slows the action.'],
 ['两边车手速度相同。右侧用 96 fps 拍摄，按 24 fps 播放，四秒只走完左侧四分之一的距离。','Both riders pedal equally fast. At 96 fps conformed to 24 fps, the rider on the right covers a quarter of the distance.'],
 ['固定机位拍骑行，左边 24 fps 拍四秒，右边 96 fps 拍一秒。逐帧按 24 fps 并排播放，不丢帧。','Lock the camera on the bike. Record four seconds at 24 fps and one second at 96 fps. Play both side by side at 24 fps using every frame.'],
 ['原速与慢放','1× vs 0.25×'],t=>rates(t,96))
 lesson('undercrank',['降格','Undercranking'],fps,
 ['拍摄帧率低于播放帧率。保留每个原始画面并逐帧播放，动作就会加快。','Shoot below the playback frame rate. Playing each recorded frame once at the higher rate speeds up motion.'],
 ['右侧每秒拍 12 帧，再按每秒 24 帧播放。相同播放时间内，右边的骑手走了两倍距离。','On the right, the rider filmed at 12 fps and played at 24 fps covers twice the distance.'],
 ['从同一起点拍骑行，分别用 24 fps 录四秒、12 fps 录八秒，均按 24 fps 逐帧播放。对齐起点并排展示。','Start at the same mark. Record four seconds at 24 fps and eight seconds at 12 fps. Align the starts and play each sequence frame for frame at 24 fps.'],
 ['原速与快放','1× vs 2×'],t=>rates(t,12))
 lesson('timelapse',['延时摄影','Time-lapse'],fps,
 ['每隔一段时间拍一张照片，再连续播放，把缓慢的变化压缩到几秒钟。','Take stills at regular intervals, then play them in sequence to compress gradual changes into seconds.'],
 ['固定机位看夕阳落到楼后。日落时每隔十秒拍一次，约十六分钟就能得到四秒画面。','The sun drops behind the skyline. One photo every ten seconds for about sixteen minutes yields four seconds of footage.'],
 ['固定海堤机位，每十秒拍一张日落，共 96 张。保持白平衡和焦点不变，按每秒 24 张合成。','Lock focus and white balance on a tripod by the sea. Take 96 sunset photos ten seconds apart and assemble at 24 fps.'],
 ['傍晚|入夜','Dusk|Nightfall'],t=>scene(t*9,{empty:true,sunset:t/4}))
 lesson('pan',['横摇','Pan'],moves,
 ['相机位置固定，向左或向右转动镜头。留意远处楼房和近处路灯一起移过画面。','Turn the camera left or right from a fixed position. Nearby lamps and distant buildings sweep across the frame together.'],
 ['从骑手出发的路口向右摇，带出前方的海岸线。','Pan right from the rider’s starting point to reveal the coast ahead.'],
 ['三脚架固定在海堤，四秒内向右平稳横摇。保持水平线高度不变，起止轻缓。','Pan right on a tripod over four seconds. Keep the horizon level and ease in and out.'],
 ['向右摇','Pan right'],t=>scene(t,{pan:600*ease(t)-300}))
 lesson('tilt',['纵摇','Tilt'],moves,
 ['机位不动，镜头向上或向下转动。向上摇时，地平线会在画面里下移。','Rotate the camera up or down from a fixed point. Tilting up moves the horizon down through the frame.'],
 ['先看车轮和路面，再顺着灯杆向上看到飞鸟。','Start on the wheels and pavement, then tilt up along a lamp to find the birds.'],
 ['固定机位，保持水平方向不变，四秒内从路面向上仰摇到天空。','Lock the camera position and pan angle. Tilt from the pavement to the sky over four seconds.'],
 ['路面|天空','Road|Sky'],t=>scene(t,{tilt:340*ease(t)-155}))
 lesson('truck',['横移','Truck'],moves,
 ['相机整体向侧面移动。近处物体比远景掠过得快，这种相对位移叫视差。','Move the entire camera sideways. Nearby objects slide past faster than distant ones, creating parallax.'],
 ['沿海堤向右横移，观察灯杆依次挡住远处不同的楼。','Move right along the promenade and watch each lamp cross several distant buildings.'],
 ['保持镜头朝向海面，四秒内沿岸向右移动。保留近景灯杆、中景骑手和远景楼群。','Face the sea and travel right along the shore for four seconds. Keep lamps, cyclist and skyline at distinct depths.'],
 ['向右移','Truck right'],t=>scene(t,{travel:520*(ease(t)-.5)}))
 lesson('tracking',['跟拍','Tracking Shot'],moves,
 ['相机跟随运动主体，尽量保持相对距离和主体在画面中的位置。','Move with a subject to keep its distance and position in the frame steady.'],
 ['车手一直在画面偏左处，向后掠过的护栏让人感到速度。','The cyclist stays left of center while the railing streams past, conveying speed.'],
 ['平行跟拍骑手四秒，匹配车速，将骑手稳定在左侧三分线，前方保留道路。','Track alongside the cyclist for four seconds at matching speed. Hold the rider on the left third with road space ahead.'],
 ['同步跟随','Follow'],t=>scene(t,{travel:160+t*280-480}))
 lesson('dolly-in',['推镜头','Dolly In'],moves,
 ['相机向主体靠近。主体逐渐变大，远方背景放大的幅度较小。','Move the camera toward the subject. The rider grows more than the distant background.'],
 ['骑手经过时向前推，车身明显放大，远处楼群的大小变化很小。','Move closer as the cyclist passes. The bike grows while the skyline barely changes size.'],
 ['平行跟拍中向骑手缓慢靠近，焦距固定，四秒内让车身放大到约 1.5 倍。','Track the rider and move closer at a fixed focal length. Increase the bike’s apparent size to about 1.5 times its starting size in four seconds.'],
 ['推近','Move closer'],t=>scene(t,{travel:160+t*280-720,push:.33*ease(t)}))
 lesson('dolly-out',['拉镜头','Dolly Out'],moves,
 ['相机远离主体，逐渐露出周围环境。注意主体和远景的大小比例如何变化。','Move away from the subject to reveal the surroundings. Watch the changing ratio between rider and skyline.'],
 ['从醒目的骑手拉开，露出两侧路灯和海边步道。','Pull back from the cyclist to reveal the street lamps and the seafront path.'],
 ['固定焦距，跟随车手同时向外拉远。四秒内由车身主导构图过渡到海岸环境。','Keep focal length fixed. Track the cyclist and pull back for four seconds to give the coast more space.'],
 ['拉远','Pull back'],t=>scene(t,{travel:160+t*280-720,push:.33*(1-ease(t))}))
 lesson('zoom-in',['变焦推近','Zoom In'],moves,
 ['在同一机位增大焦距，视野变窄。主体和背景一同放大，透视关系保持不变。','Increase focal length without moving the camera. The field of view narrows and all layers enlarge together.'],
 ['放大骑手时，远处建筑也同比放大。与推镜头对照，观察背景的变化。','The buildings enlarge in step with the rider. Compare the background with the dolly-in example.'],
 ['固定机位，骑手进入画面中央时逐渐把焦距从 35 毫米变到 56 毫米，构图中心保持不变。','Lock the camera position and zoom from 35 to 56 mm as the rider reaches the center. Keep the optical axis fixed.'],
 ['35 mm|56 mm','35 mm|56 mm'],t=>scene(t,{x:480+120*t,velocity:120,zoom:1+.6*ease(t),tilt:-60*ease(t)}))
 lesson('thirds',['三分法','Rule of Thirds'],composition,
 ['用两横两竖把画面均分成九格。试着把主体放在分割线或交点上。','Divide the frame into nine equal rectangles. Place the subject on a line or near an intersection.'],
 ['骑手从画面中央移到左下交点，右边留出一段海岸。','The rider moves from the center to the lower-left intersection, revealing the coast on the right.'],
 ['叠加九宫格，逐渐把骑手从居中调整到左侧三分线，让车架靠近下方交点。','Overlay a grid of thirds. Reframe the centered cyclist onto the left third with the bike frame near the lower intersection.'],
 ['居中|三分线','Center|Thirds'],t=>{
  scene(t,{travel:160+t*280-720+240*ease(t)})
  for(const k of [1,2]){
   line('#ffffffc9',3,k*480,0,k*480,600)
   line('#ffffffc9',3,0,k*200,1440,k*200)
  }
  oval('#ffcd3c',480,400,10)
 })
 lesson('lead-room',['运动留白','Lead Room'],composition,
 ['在主体运动的方向预留空间，让观众看到它将要去的地方。','Leave space in front of a moving subject so viewers can see where it is going.'],
 ['开始时车轮快要碰到右边框。把骑手移到左边，前方的路就清楚了。','The wheel nearly touches the right edge at first. Moving the cyclist left reveals the road ahead.'],
 ['拍摄向右骑行的人，前两秒让车头靠近右边缘，后两秒把人移到左侧，比较前方空间。','Follow a rider moving right. Frame the wheel near the right edge for two seconds, then position the rider left and compare the open space ahead.'],
 ['拥挤|留白','Tight|Space'],t=>{
  const x=t<2?1220:435
  scene(t,{travel:160+t*280-x})
  line(cream,5,x+165,417,1420,417,1405,405)
  line(cream,5,1420,417,1405,429)
 })
 lesson('dutch',['荷兰角','Dutch Angle'],composition,
 ['绕镜头光轴倾斜相机，让地平线变斜，营造不稳定的感觉。','Roll the camera around its optical axis to tilt the horizon and create unease.'],
 ['相同的海滨骑行，倾斜构图让平坦道路看起来像陡坡。','A tilted view makes the level seaside path look like a steep slope.'],
 ['跟拍骑手，前两秒保持水平，后两秒逆时针倾斜约 12 度。保持主体在画面中央。','Track the cyclist in the center. Hold the horizon level for two seconds, then roll the image counterclockwise by 12 degrees.'],
 ['水平|倾斜','Level|Tilted'],t=>scene(t,{travel:160+t*280-720,roll:t<2?0:-Math.PI/15}))
 return t=>scene(t)
})()
