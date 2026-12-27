{
 const edit=['导演练习','Directing']
 const cut=(id,t)=>terms.find(x=>x.id===id).render(t)
 const stages=[['店外','Exterior'],['咖啡师','Barista'],['倒咖啡','Pour'],['留杯','Reserved']]
 function cafe(i,t,flip=false){
  ctx.save()
  if(i===0)cut('establishing',t%2)
  if(i===1)cut('a-roll',t)
  if(i===2)cut('insert',1+t%2)
  if(i===3){
   cut('sequence',3+t%1)
   ctx.translate(685,338);ctx.rotate(-.09)
   ctx.fillStyle='#3d211b44';ctx.fillRect(-268,-78,560,180)
   ctx.fillStyle='#ffebbb';ctx.fillRect(-280,-90,560,180)
   ctx.textAlign='center';ctx.fillStyle='#48282a';ctx.font='bold 68px serif'
   if(flip)ctx.scale(-1,1)
   ctx.fillText(tr('老陈，照旧','Your usual, Chen'),0,22)
  }
  ctx.restore()
 }
 window.paintCafe=cafe
 function panel(i,t,x,y,w,h){
  ctx.save()
  ctx.translate(x,y);ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()
  const scale=Math.max(w/1440,h/600)
  ctx.translate((w-1440*scale)/2,(h-600*scale)/2)
  ctx.scale(scale,scale)
  cafe(i,t)
  ctx.restore()
 }
 function label(x,y,s,fg='#fff5d4',size=34){
  ctx.fillStyle=fg;ctx.font='600 '+size+'px system-ui';ctx.fillText(s,x,y)
 }
 const blocks=['店外|人物|动作|留言','Shop|Person|Action|Note']
 lesson('storyboard',['分镜','Storyboard'],edit,
 ['把故事画成几幅关键画面。按顺序看这四格，最后一格才揭晓这杯咖啡留给谁。','Plan a story in pictures. Only the last panel reveals who the coffee is for.'],
 ['如果最后只拍拉花，观众看到的是制作过程。换成「老陈，照旧」的字条，观众就认识了一位没出场的熟客。','Latte art ends a recipe. A note reading “Your usual, Chen” introduces a regular we never see.'],
 ['为「清晨给熟客留一杯咖啡」画四格分镜。第一格是刚开门的店，第二格是柜台后的咖啡师，第三格是水流落入青瓷杯，第四格是杯边写着「老陈，照旧」的纸条。保持清晨暖光和同一只杯子。','Storyboard four panels. The café opens, a barista stands behind the counter, coffee streams into a teal cup, then a note says “Your usual, Chen”. Keep the same cup and warm morning light.'],blocks,t=>{
  ctx.fillStyle='#111';ctx.fillRect(0,0,1440,600)
  stages.forEach((s,i)=>{
   const x=i%2*724,y=Math.floor(i/2)*304,on=Math.floor(t)===i
   panel(i,t,x,y,716,296)
   ctx.fillStyle=on?'#ffcf46':'#151519cf';ctx.fillRect(x+14,y+14,205,53)
   label(x+28,y+52,'0'+(i+1)+'  '+tr(...s),on?'#151519':'#fff',31)
   if(on){ctx.strokeStyle='#ffcf46';ctx.lineWidth=10;ctx.strokeRect(x+5,y+5,706,286)}
  })
 })
 lesson('shot-list',['镜头清单','Shot List'],edit,
 ['逐镜写清景别、动作、结束状态和时长。需要返工时就能单独改一镜。','List framing, action, end state and duration so one shot can be revised independently.'],
 ['把倒咖啡单独列出来，检查壶嘴方向和杯子的颜色。','Isolate the pour so you can verify the spout direction and cup color.'],
 ['把咖啡店短片列成四个独立镜头。逐行写出景别、主体、动作起点、结束状态和时长。各用一秒。最后一镜保留写给熟客的便签。','List four one-second shots. Specify framing, subject, action, and ending pose per shot. Hold on the handwritten note for the last shot.'],blocks,t=>{
  const i=Math.floor(t)
  panel(i,t,0,0,930,600)
  ctx.fillStyle='#202024';ctx.fillRect(930,0,510,600)
  stages.forEach((s,j)=>label(970,120+j*120,'0'+(j+1)+'   '+tr(...s)+'    1s',j===i?'#ffcf46':'#aaa',40))
 })
 lesson('locked',['固定镜头','Locked Camera'],edit,
 ['机位、朝向和焦距保持不变。骑手穿过画面时，路灯始终停在原处。','Position, angle and focal length stay fixed as the cyclist passes the lamps.'],
 ['需要看清骑手走了多远，先找一根路灯当参照。','Use a lamp to judge how far the cyclist travels.'],
 ['海边公路固定机位拍四秒。骑手从左向右穿过画面。保持焦距、地平线和路灯位置不变，不跟拍。','Lock the camera on the coast for four seconds. Let the rider cross left to right. Keep focal length, horizon and lamps fixed.'],['固定机位','Locked'],streetShot)
 lesson('blocking',['主体调度','Blocking'],edit,
 ['安排人物从哪里来、在哪里停、什么时候离开。机位固定，骑手在画面中央停一拍。','Plan an entrance, pause and exit. The rider stops at the center while the camera holds.'],
 ['先确定停止的位置，再让第二个人从画外进入。','Mark the stopping point before another character enters.'],
 ['相机固定。骑手从左入画，用一秒半抵达中线，停留一秒，再继续向右骑行。前后背景保持一致。','Hold the camera. Ride in from the left, reach center at 1.5 seconds, pause for one second, then continue right.'],['进入|停留|离开','Enter|Hold|Exit'],t=>{
  const d=t<1.5?t:t<2.5?1.5:t-1
  streetShot(d,{x:120+d*400,velocity:400})
 })
 lesson('angle',['拍摄角度','Camera Angle'],edit,
 ['平视看杯身，俯拍看杯中。改变机位高度和朝向，会让观众看到不同的信息。','Eye level reveals the cup body. A high angle reveals its contents.'],
 ['想让观众看清拉花，试着把机位升高，朝下拍。仰拍则适合强调人物高度。','Move above the cup to show the pattern. A low angle can emphasize a person’s height.'],
 ['同一杯咖啡拍两个静态机位。先在桌面高度平视杯身，再从正上方垂直俯拍拉花。保持杯把朝右。','Shoot the cup at table level, then cut to an overhead shot of the latte art. Keep the handle on the right.'],['平视|俯拍','Level|Overhead'],t=>t<2?window.drawCup(.5+t/4):cut('sequence',3+t%1))
 lesson('continuity',['连戏','Continuity'],edit,
 ['同一个动作切换景别时，道具的状态要接得上。看第 2 秒，杯把突然换了边。','Watch the handle change sides at two seconds. Props need to retain their state across cuts.'],
 ['在剪辑台把杯把方向对齐，再比较一次。','Match the handle in the editor and compare the cut.'],
 ['补生成倒咖啡的特写。沿用前一镜的青瓷杯，杯把在右，水流与杯口相交的位置保持一致。只替换错误的特写。','Regenerate only the pour close-up. Keep the same teal cup with handle right, and match the stream at the rim.'],['杯把向右|穿帮','Right|Mismatch'],t=>{
  if(t>=2){ctx.translate(1440,0);ctx.scale(-1,1)}
  cut('action-cut',t)
 })
 lesson('direction',['画面运动方向','Screen Direction'],edit,
 ['切换景别后，骑手仍从画面左侧往右走。方向相同，观众就容易认出是同一段路。','The rider continues to the right across the cut. Consistent direction helps link the shots.'],
 ['剪一段赶路的戏，让不同地点的人物都朝同一侧前进。','Connect different locations by keeping travel in the same direction.'],
 ['第 2 秒切到更近的侧面机位。骑手始终由左向右，保持踩踏节奏，不镜像画面。','Cut closer from the side at two seconds. Preserve left-to-right movement and pedaling cadence. Do not mirror.'],['远|近','Wide|Tight'],t=>streetShot(t,{zoom:t<2?1:1.45,travel:t<2?0:260,tilt:t<2?0:-110}))
 lesson('pacing',['剪辑节奏','Pacing'],edit,
 ['两版都是四秒。上排每镜一秒，下排缩短前面的交代，把两秒留给留言。','Both cuts last four seconds. The lower version saves two seconds for the note.'],
 ['第一遍就能读完字条吗？在剪辑台调整每镜时长。','Can you read the note on the first pass? Change shot lengths in the editor.'],
 ['总时长保持四秒，店外和咖啡师各半秒，倒咖啡一秒，留言两秒。保持动作原速，只改剪切点。','Keep four seconds. Give the shop and barista half a second each, the pour one second, then the note two. Trim without retiming.'],blocks,t=>{
  for(const i of [0,1]){
   const y=i*300
   ctx.fillStyle='#202024';ctx.fillRect(0,y,1440,300)
   panel(i?(t<.5?0:t<1?1:t<2?2:3):Math.floor(t),t,0,y,720,300)
   label(785,y+105,i?tr('多留一秒','Longer hold'):tr('平均分配','Even cuts'))
   let x=785
   for(const s of i?[.5,.5,1,2]:[1,1,1,1]){ctx.fillStyle='#6d747a';ctx.fillRect(x,y+148,s*145-6,36);x+=s*145}
   ctx.fillStyle='#ffcf46';ctx.fillRect(785+t*145,y+138,5,56)
  }
 })
 for(const audio of [false,true])lesson(audio?'foley':'ambience',audio?['拟音','Foley']:['环境声','Ambience'],edit,
 audio?['为画面中的动作补录声音。打开试听，留意杯子在第 2 秒触桌的瞬间。','Recreate a physical action in sound. Listen for the cup touching down at two seconds.']:['环境声交代空间。打开试听，听咖啡店里持续的机器声。','Listen to the steady sound of a café machine that anchors the space.'],
 ['同一画面先听底声，再加一次杯子触桌的轻响。','Listen to the room alone, then add a single clink.'],
 audio?['保持咖啡店底声，在杯底触桌时加一次短促的陶瓷轻响，余音自然消失。','Keep the café room tone. Add one short ceramic clink on contact and let it decay.']:['铺一层低音量的咖啡店环境声，让远处咖啡机的声音贯穿镜头，保持音量平稳。','Add quiet café ambience with a distant machine running steadily throughout the shot.'],['靠近桌面|落桌','Lower|Contact'],t=>{
  window.drawCup(t/4)
 })
}
