{
 const effects=['合成与动画','Compositing & animation']
 const timeline=['时间线编辑','Timeline editing']
 const ink='#0d1b32',white='#fffcde',yellow='#ffcf46',aqua='#6ae6d7'
 const progress=n=>Math.max(0,Math.min(1,n))
 const smooth=n=>n*n*(3-2*n)
 function rect(x,y,w,h,color,r=0){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r)
  ctx.fillStyle=color;ctx.fill()
 }
 function line(x,y,u,v,color,width=4){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v)
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 function caption(x,y,text,color=white,size=34){
  ctx.font='700 '+size+'px system-ui,sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle=color;ctx.fillText(text,x,y)
 }
 function badge(x,y,text,color=yellow){
  ctx.font='700 34px system-ui,sans-serif'
  const w=ctx.measureText(text).width+48
  rect(x-w/2,y-31,w,62,ink,12)
  caption(x,y,text,color)
 }
 function balloon(x,y,scale=1){
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
  for(const sign of [-1,1])line(43*sign,119,22*sign,179,ink,4)
  rect(-27,169,54,35,'#743224',5);rect(-31,165,62,10,'#ce8047',4)
  for(const [w,color] of [[142,'#a02b3b'],[119,'#fc7148'],[81,'#ffdf9c'],[39,'#ed4935']]){
   ctx.beginPath()
   ctx.moveTo(-w*.28,133)
   ctx.bezierCurveTo(-w*.49,70,-w,-7,-w,-63)
   ctx.bezierCurveTo(-w,-140,-w*.61,-196,0,-196)
   ctx.bezierCurveTo(w*.61,-196,w,-140,w,-63)
   ctx.bezierCurveTo(w,-7,w*.49,70,w*.28,133)
   ctx.fillStyle=color;ctx.fill()
  }
  rect(-41,125,82,14,ink,4)
  ctx.restore()
 }
 lesson('mask',['蒙版','Mask'],effects,
 ['蒙版限定一层画面的可见区域。圆内显示夜景，圆外保留白天的港口。','A mask limits where a layer is visible. The night shot shows through a circle over the daytime harbor.'],
 ['旅游片里让观众透过一扇圆窗，提前看到灯塔入夜后的样子。','A round window in a travel film offers a glimpse of the lighthouse after dark.'],
 ['把同机位夜景叠在日景上。给上层加半径 210 像素的圆形蒙版，四秒内从左向右移到灯塔。','Align night footage over the daytime shot. Mask the top layer with a 210 px circle and move it right to the lighthouse over four seconds.'],
 ['港口|灯塔','Harbor|Beacon'],t=>{
  harbor(t)
  ctx.beginPath();ctx.arc(235+848*t/4,264,210,0,Math.PI*2);ctx.clip()
  harbor(t,1)
 })
 lesson('feather',['蒙版羽化','Mask Feathering'],effects,
 ['羽化让蒙版边界逐渐变透明。留意日景和夜景的分界线怎样从硬边变成渐变带。','Feathering softens the edge of a mask. Watch a sharp border between day and night spread into a gradient.'],
 ['合成两次曝光的海面时，适度羽化能让接缝不那么明显。','When combining two exposures of the sea, feather the seam to make the join less obvious.'],
 ['对齐两段港口素材，夜景只占右侧。保持分界中心不动，把边缘过渡带从零拓宽到 600 像素。','Align two harbor takes and mask night onto the right half. Keep the center fixed and widen the feather from zero to 600 pixels.'],
 ['硬边|柔边','Sharp|Soft'],t=>{
  harbor(t,1)
  overlay.drawImage(canvas,0,0)
  harbor(t)
  const w=600*smooth(progress(t/3.9))
  const g=ctx.createLinearGradient(0,0,1440,0)
  g.addColorStop(.5-w/2880,'#0000');g.addColorStop(.5+w/2880,'#000')
  ctx.save();ctx.fillStyle=g;ctx.globalCompositeOperation='destination-out';ctx.fillRect(0,0,1440,600)
  ctx.globalCompositeOperation='destination-over';ctx.drawImage(overlay.canvas,0,0);ctx.restore()
  badge(720,530,Math.round(w)+' px')
 })
 lesson('chroma-key',['绿幕抠像','Chroma Key'],effects,
 ['按背景颜色生成透明区域，再把另一段素材放在下方。看气球吊篮的缝隙里何时露出海面。','A color key turns a selected hue transparent. Look for the sea appearing between the basket ropes.'],
 ['在绿幕前拍气球模型，再把它放进海边的实景镜头。','Film a miniature balloon against green and place it over a coastal landscape.'],
 ['前两秒展示绿色背景上的气球，第二秒末移除绿色并换成港口。保留吊绳细节和连续的升空动作。','Show the balloon on green for two seconds. Key out the green at the cut to reveal the harbor. Keep the thin ropes and the rising motion intact.'],
 ['绿幕|合成','Green|Keyed'],t=>{
  if(t<2)rect(0,0,1440,600,'#18bb65')
  else harbor(t)
  balloon(515+62*t,393-t*39)
 })
 lesson('keyframe',['关键帧','Keyframe'],effects,
 ['关键帧记录指定时刻的参数值。这里设置三个位置，软件会补出它们之间的移动轨迹。','Keyframes store values at chosen times. The software fills in the motion between these three positions.'],
 ['给气球设置出发点、最高点和落点，三个位置就能画出一条折线路径。','Place a balloon at its launch point, peak and landing point to create a path with two straight legs.'],
 ['在第 0、2、4 秒分别把气球放在左下、上方中央和右下。位置用线性插值，叠加关键帧菱形标记。','Set balloon positions at lower left, top center and lower right at 0, 2 and 4 seconds. Use linear interpolation and show diamond markers.'],
 ['上升|下降','Rise|Fall'],t=>{
  harbor(t,1)
  for(const x of [180,1260])line(x,435,720,155,white)
  for(const [x,y] of [[180,435],[720,155],[1260,435]]){
   ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);rect(-14,-14,28,28,yellow);ctx.restore()
  }
  balloon(180+270*t,155+140*Math.abs(2-t),.68)
 })
 lesson('easing',['缓入缓出','Ease In / Out'],effects,
 ['相同距离和时长下，缓入缓出让物体慢慢启动、途中加速、接近终点再放慢。对比上下两行。','With equal travel and duration, easing starts slowly, accelerates and settles gently. Compare the two rows.'],
 ['给标题做横移动画时，缓动能让它在落位前自然减速。','Ease a title into place so it slows before coming to rest.'],
 ['两个气球在四秒内横移相同距离。上排匀速，下排用平滑 S 曲线缓入缓出，同时出发并同时到达。','Move two balloons the same distance in four seconds. Use constant speed above and a smooth S curve below. Start and finish together.'],
 ['起步|加速|减速|到达','Start|Gain|Ease|End'],t=>{
  harbor(t,1);rect(0,0,1440,600,'#0816366b')
  for(const [y,p,title] of [[150,t/4,tr('匀速','Linear')],[445,smooth(t/4),tr('缓动','Eased')]]){
   badge(132,y,title);line(315,y,1320,y,white,3)
   balloon(315+p*1005,y,.61)
  }
 })
 lesson('motion-tracking',['运动跟踪','Motion Tracking'],effects,
 ['从连续画面里找出目标的位置变化，带着图文一起移动。看标签与桅杆之间的距离。','Tracking measures a feature across frames to drive an overlay. Watch the gap between the label and the mast.'],
 ['帆船赛直播中，把船号固定在移动的帆船上方。','In sailing coverage, attach each race number just above its boat.'],
 ['跟踪桅杆顶部的黄色旗帜。让 07 号标签保持在旗帜上方 90 像素，用引线连接，保留船身起伏。','Track the yellow flag at the masthead. Pin the 07 label 90 px above the flag with a leader line, following the bob of the boat.'],
 ['锁定|跟随','Lock|Follow'],t=>{
  harbor(t)
  const a=.035*Math.sin(3*t),x=215+t*151+190*Math.sin(a),y=488+4*Math.sin(t*4)-190*Math.cos(a)
  line(x,y,x,y-90,ink,5);badge(x,y-90,'07')
  ctx.strokeStyle=yellow;ctx.lineWidth=6;ctx.strokeRect(x-31,y-25,62,50)
 })
 lesson('opacity',['不透明度','Opacity'],effects,
 ['不透明度决定图层遮住下方画面的程度。气球从完全透明变为实心，背景保持原样。','Opacity controls how much of the background a layer covers. The balloon goes from invisible to solid over an unchanged backdrop.'],
 ['把水印放到旅行视频上，逐步提高不透明度，检查它会不会挡住景物。','Raise the opacity of a travel watermark to find the point where it obscures too much scenery.'],
 ['固定港口背景，只把气球层的不透明度从 0% 线性调到 100%。用数字显示当前值。','Keep the harbor unchanged and animate only balloon opacity from 0% to 100% at a constant rate. Show the current percentage.'],
 ['透明|实心','Clear|Solid'],t=>{
  const layer=balloonPlate()
  harbor(t)
  ctx.save();ctx.globalAlpha=progress(t/3.9);ctx.drawImage(layer,0,0);ctx.restore()
  badge(720,543,Math.round(progress(t/3.9)*100)+'%')
 })
 let plate
 function balloonPlate(){
  if(!plate){
   plate=canvas.cloneNode()
   const c=plate.getContext('2d')
   ctx.clearRect(0,0,1440,600);balloon(720,270);c.drawImage(canvas,0,0)
  }
  return plate
 }
 lesson('blend-mode',['滤色混合','Screen Blend'],effects,
 ['滤色叠加亮部，纯黑部分不会改变底图。看黑底光斑切换混合模式后怎样融进夜空。','Screen lightens the image while pure black leaves it unchanged. Watch the black backing vanish around the flares.'],
 ['在夜景里加黑底光晕素材，让光斑透出下面的海岸线。','Layer flares filmed against black over the coast and let the shoreline show through.'],
 ['将黑底暖色光斑叠在灯塔夜景上。前两秒保持普通模式，随后切换为滤色，光斑轨迹连续。','Overlay warm flares on black over the night beacon. Switch from Normal to Screen at two seconds without interrupting flare movement.'],
 ['普通|滤色','Normal|Screen'],t=>{
  harbor(t,1)
  ctx.save()
  if(t>=2)ctx.globalCompositeOperation='screen'
  rect(0,0,1440,600,'black')
  for(let i=0;i<24;i++){
   const x=(113*i+93*t)%1620-90,y=273+245*Math.sin(i*12+t*.6),r=40+i%5*18
   const g=ctx.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'#ffd580cc');g.addColorStop(.83,'#ed694f77');g.addColorStop(1,'#ed694f00')
   rect(x-r,y-r,r*2,r*2,g)
  }
  ctx.restore()
  badge(720,536,t<2?tr('普通','Normal'):tr('滤色','Screen'))
 })
 lesson('stabilization',['画面防抖','Stabilization'],effects,
 ['防抖通过补偿相机抖动稳定画面，通常要裁掉部分边缘。对比左右两边的灯塔。','Stabilization offsets camera shake and usually crops the edges. Compare the two lighthouses.'],
 ['手持拍海边时地平线来回晃动。稳像后边缘少了一圈，船依然在动。','A handheld horizon wobbles. Stabilizing trims the edges while the boat keeps moving.'],
 ['左右并排放同一段灯塔素材，左侧保留手持抖动，右侧抵消抖动并放大 12% 填满边缘。','Show matching views of the lighthouse side by side. Keep handheld shake at left, compensate it at right and zoom in 12% to fill the edges.'],
 ['左右对照','Side by side'],t=>{
  for(let i=0;i<2;i++){
   ctx.save();ctx.beginPath();ctx.rect(i*720,0,720,600);ctx.clip()
   ctx.translate(360+i*720,300)
   if(!i){ctx.translate(15*Math.sin(18*t),13*Math.sin(27*t));ctx.rotate(.028*Math.sin(21*t))}
   const z=i?1.232:1.1
   ctx.scale(z,z);ctx.translate(-970,-300);harbor(t)
   ctx.restore()
   badge(360+i*720,530,i?tr('防抖后','Stabilized'):tr('手持','Handheld'))
  }
  line(720,0,720,600,white,6)
 })
 lesson('picture-in-picture',['画中画','Picture in Picture'],effects,
 ['把另一段视频缩小放进主画面，两个视角同时播放。小窗出现后，大画面里的帆船还在前进。','A smaller video plays over the main view. Watch the sailboat keep moving when the inset appears.'],
 ['旅行日记用港口做主画面，在角落补一段来时的列车影像。','Keep the port full screen and inset the train journey in a corner of the travel diary.'],
 ['全屏播放港口。第 1 秒把列车视频缩放到原宽的 36%，放在左上角，加细白边并保留底层运动。','Play the harbor full screen. At one second, add a train inset at 36% width in the upper left with a thin white border. Keep both clips moving.'],
 ['主画面|小窗|小窗|小窗','Main|Inset|Inset|Inset'],t=>{
  harbor(t)
  if(t>=1){
   const z=.36*smooth(progress((t-1)/.32))
   if(!z)return
   ctx.translate(48,44);ctx.scale(z,z);rect(-10,-10,1460,620,white)
   ctx.beginPath();ctx.rect(0,0,1440,600);ctx.clip();shot(t-1)
  }
 })
 const source=[coast[0],plates[0],coast[1],plates[1]]
 const tint=['#71decd','#ffaf79','#abb3ff','#ff7996']
 const base=[[0,0,3],[1,3,3],[2,6,3]]
 const X=s=>144+116*s
 function clip(y,[id,x,len,offset=0]){
  const left=X(x),w=len*116
  ctx.save()
  rect(left+3,y,w-6,145,tint[id],13);ctx.clip()
  const start=offset*116
  for(let i=Math.floor(offset);i<offset+len;i++){
   const px=left+116*i-start
   ctx.drawImage(source[id],(i%6)*160,0,600,600,px,y+5,116,103)
   rect(px+1,y+5,3,103,ink)
   rect(px+5,y+8,43,36,ink,6)
   caption(i+1,px+26,y+26,white,25)
  }
  caption('ABCD'[id],left+w/2,y+126,ink,30)
  ctx.restore()
 }
 function edit(t,clips,edge,action){
  rect(0,0,1440,600,'#101827')
  for(let i=0;i<11;i++){
   const x=X(i)
   line(x,73,x,551,'#2b3950',2)
   caption(i+'s',x,46,'#a2b7cf',27)
  }
  for(const y of [89,367]){
   rect(125,y-8,1210,161,'#202d42',12)
   caption(y===89?tr('原始','Before'):tr('编辑','After'),65,y+69,y===89?white:aqua,27)
  }
  for(const c of base)clip(89,c)
  for(const c of clips)clip(367,c)
  const x=X(edge)
  line(x,337,x,542,yellow,7)
  ctx.fillStyle=yellow;ctx.fill(new Path2D('M'+(x-15)+' 334h30l-15 20Z'))
  const cursor=Math.max(244,Math.min(1200,x))
  badge(cursor,300,action)
  line(144,565,1304,565,'#40516b',6)
  line(144,565,144+1160*t/4,565,aqua,6)
 }
 const animate=t=>smooth(progress((t-.48)/2.8))
 lesson('trim',['修剪','Trim'],timeline,
 ['拖动片段的入点或出点，决定保留哪一段素材。这里缩短 A 的尾部，后面的镜头留在原位。','Move a clip edge to choose what stays. Here A ends earlier while later clips stay in place.'],
 ['删掉港口镜头末尾一秒的晃动，先留出空隙，之后再补一张字幕卡。','Trim a shaky second from the port shot, leaving room for a title card later.'],
 ['将 A 的出点从第 3 秒移到第 2 秒，不联动后续片段。保持 B 从第 3 秒开始，显示一秒空隙。','Trim the end of A from 3 to 2 seconds without rippling. Keep B at 3 seconds and show the one-second gap.'],
 ['出点|空隙','End|Gap'],t=>{
  const x=3-animate(t)
  edit(t,[[0,0,x],base[1],base[2]],x,tr('缩短尾部','Trim end'))
 })
 lesson('ripple',['波纹编辑','Ripple Edit'],timeline,
 ['改变一个片段的长度时，后面的片段一起移动，保持首尾相接。看 C 的结束位置。','Changing a clip length shifts everything downstream to keep the sequence continuous. Watch the end of C.'],
 ['从开场删掉一秒空等，后面的列车和夜景都提前一秒出现。','Remove one second of waiting so both the train and the night scene begin one second earlier.'],
 ['将 A 从三秒缩至两秒，B、C 各向左平移一秒。两段素材自身的长度和内容保持不变。','Shorten A from three to two seconds. Shift B and C one second earlier with no change to their content or length.'],
 ['缩短|联动','Trim|Shift'],t=>{
  const x=3-animate(t)
  edit(t,[[0,0,x],[1,x,3],[2,x+3,3]],x,tr('后续前移','Ripple left'))
 })
 lesson('roll',['滚动编辑','Rolling Edit'],timeline,
 ['移动两个相邻镜头的共同切点。一个多留一秒，另一个就少一秒，总时长不变。','Move the shared cut between two shots. Adding a second to one takes a second from the other without changing total duration.'],
 ['让观众多看一秒港口，略过列车镜头的第一秒，夜景仍按原时刻登场。','Hold the harbor one second longer, skip the train’s first second and keep the night shot on cue.'],
 ['将 A 和 B 之间的切点向右滚动一秒。延长 A 尾部，裁掉 B 开头一秒，锁定 C 的位置。','Roll the A/B cut one second later. Extend the tail of A and trim the head of B by the same amount. Keep C fixed.'],
 ['切点|右移','Cut|Roll'],t=>{
  const d=animate(t)
  edit(t,[[0,0,3+d],[1,3+d,3-d,d],base[2]],3+d,tr('移动切点','Roll cut'))
 })
 lesson('slip',['滑移素材','Slip Edit'],timeline,
 ['片段在时间线上的位置和长度都不动，只改变所用的源素材区间。观察 B 内的编号。','The clip stays put and keeps its duration. Only the source range changes. Follow the numbers inside B.'],
 ['列车入画太晚，把三秒窗口改用素材后面的一段，让车头更早出现。','The train enters late. Choose a later three-second source range so its nose appears earlier in the edit.'],
 ['锁定 B 在时间线上的两端，将源入点和出点同时向后移两秒，让编号从 1–3 变为 3–5。','Lock both timeline edges of B. Advance the source in and out by two seconds so tiles 1–3 become 3–5.'],
 ['原内容|新内容','Old|New'],t=>{
  const d=2*animate(t)
  edit(t,[base[0],[1,3,3,d],base[2]],3,tr('滑移素材','Slip source'))
 })
 lesson('slide',['滑动片段','Slide Edit'],timeline,
 ['整段素材沿时间线平移，左右邻居随之伸缩。注意 B 的内容和长度都没变。','Move a whole clip along the timeline while its neighbors resize. B keeps its content and duration.'],
 ['把列车镜头延后一秒，前面的港口多留一秒，后面的夜景从更晚的位置开始。','Delay the train by a second, extending the harbor and trimming the beginning of the night shot.'],
 ['把三秒长的 B 向右滑动一秒，保持源区间不变。A 延长一秒，C 开头缩短一秒，整段仍为九秒。','Slide the three-second B one second right without changing its source range. Extend A and trim the head of C equally to keep nine seconds total.'],
 ['平移|邻接','Slide|Fit'],t=>{
  const d=animate(t)
  edit(t,[[0,0,3+d],[1,3+d,3],[2,6+d,3-d,d]],3+d,tr('整段右移','Slide right'))
 })
 lesson('insert-edit',['插入编辑','Insert Edit'],timeline,
 ['在播放头处加入新素材，后面的片段整体让位。看粉色 D 如何挤进 A 与 B 之间。','Insert material at the playhead and push later clips down the timeline. Pink D opens a space between A and B.'],
 ['在日景之后插入一秒夜车预告，原来的镜头全部保留，成片多出一秒。','Add a one-second night train teaser after the day shot. Keep all original footage and gain a second.'],
 ['第 3 秒插入一秒长的 D，将 B 和 C 整体后移一秒，序列长度从九秒变为十秒。','Insert one second of D at 3 seconds. Move B and C one second later so the sequence grows from nine to ten seconds.'],
 ['插入|后移','Insert|Shift'],t=>{
  const d=animate(t)
  edit(t,[base[0],[1,3+d,3],[2,6+d,3],...(d>.06?[[3,3,d]]:[])],3+d,tr('插入 D','Insert D'))
 })
 lesson('overwrite',['覆盖编辑','Overwrite Edit'],timeline,
 ['新素材替换时间线同一位置的画面，后续片段保持原位。留意 B 的第一秒。','New footage replaces material at the same timeline position. Later clips stay put. Watch the first second of B.'],
 ['把列车开头失焦的一秒换成清楚的夜景，成片依然是九秒。','Replace a blurry second of train footage with a sharp night shot and keep the nine-second runtime.'],
 ['从第 3 秒开始用 D 覆盖 B 的第一秒。保留 B 后两秒和整段 C，禁止后移或延长。','Overwrite the first second of B with D at the three-second mark. Keep the last two seconds of B and all of C in place.'],
 ['定位|覆盖','Cue|Replace'],t=>{
  const d=animate(t)
  edit(t,[base[0],[1,3+d,3-d,d],base[2],...(d>.06?[[3,3,d]]:[])],3+d,tr('用 D 覆盖','Overwrite'))
 })
 lesson('razor',['剃刀分割','Razor Cut'],timeline,
 ['在指定时刻把一个片段分成两段，内容连续，总时长不变。两段现在可以分别修改。','Split one clip into two at a chosen frame. Playback stays continuous and you can edit the pieces independently.'],
 ['准备单独给列车镜头后两秒调色，先把这部分切出来。','Split off the final two seconds of the train shot so you can grade them separately.'],
 ['播放头移到第 4 秒时切开 B，左段一秒，右段两秒。保持编号连续，不删除帧，也不移动邻居。','Move the playhead to four seconds and split B into one and two seconds. Keep the frames continuous and the neighbors fixed.'],
 ['定位|分割','Cue|Split'],t=>{
  edit(t,t<2?base:[base[0],[1,3,1],[1,4,2,1],base[2]],3+smooth(progress(t/2)),t<2?tr('定位','Cue'):tr('切开 B','Split B'))
 })
 lesson('marker',['时间线标记','Timeline Marker'],timeline,
 ['给某个时刻加上定位点，方便回看或交接。播放头继续向前，标记留在原处。','Mark an instant for review or handoff. The playhead keeps moving while the markers stay put.'],
 ['初剪时标出两处需要加字幕的时间，稍后直接跳回这些位置。','Flag two moments for subtitles on the rough cut so you can revisit them later.'],
 ['让播放头扫过九秒素材，在第 2 秒和第 6 秒分别放置标记。保留两个标记，不分割任何片段。','Scrub through nine seconds. Drop persistent markers at 2 and 6 seconds without splitting any clips.'],
 ['标记一|标记二','Mark 1|Mark 2'],t=>{
  const pos=9*t/4
  edit(t,base,pos,tr('添加标记','Mark'))
  for(const s of [2,6])if(pos>=s){
   line(X(s),354,X(s),530,'#f44369',7)
   rect(X(s)-24,327,48,33,'#f44369',6)
  }
 })
 lesson('snapping',['磁吸对齐','Snapping'],timeline,
 ['拖动片段靠近参考点时，边缘会自动贴齐。观察 B 何时跳到 A 的末尾。','An edge snaps to a nearby guide while you drag a clip. Watch B jump to the end of A.'],
 ['手动拖回列车镜头时，利用磁吸消除接缝处几帧的黑场。','Snap the train clip against the previous shot to close a tiny black gap.'],
 ['让 B 与 C 成组向左移动，距离 A 末端不足 0.2 秒时立即对齐。高亮接缝，避免重叠或空帧。','Drag B and C left as a group. Snap to the end of A when the gap is below 0.2 seconds. Highlight the join and leave no gap or overlap.'],
 ['靠近|贴齐','Drag|Snap'],t=>{
  const gap=1-animate(t),x=gap<.2?3:3+gap
  edit(t,[base[0],[1,x,3],[2,x+3,3]],x,x===3?tr('已贴齐','Snapped'):tr('向左拖动','Drag left'))
  line(X(3),336,X(3),535,aqua,4)
 })
}
