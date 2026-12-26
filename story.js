{
 const c=ctx, story=['叙事剪辑','Story editing']
 const ink='#192829',cream='#ffefcf',tan='#ca9165'
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const writing=(text,x,y,size,col)=>{c.font='600 '+size+'px Georgia,serif';c.textAlign='center';c.fillStyle=col;c.fillText(text,x,y)}
 const plate=(name,i,z=1,x=.5,y=.5)=>Frames.cover(c,name,i,720,300,z,x,y)
 function steam(t,x,y,size){
  c.save();c.translate(x,y);c.scale(size,size);c.lineCap='round'
  for(let i=0;i<6;i++){
   const u=(t*.58+i/6)%1,a=9*Math.sin(4*i+t*3)
   c.strokeStyle='rgba(255,249,231,'+(.32*Math.sin(Math.PI*u))+')';c.lineWidth=1+3*u
   c.beginPath();c.moveTo(a+(i%3-1)*23,-u*103);c.bezierCurveTo(a+23,-u*104-9,a-17,-u*107-31,a+13,-u*112-46);c.stroke()
  }
  c.restore()
 }
 function street(t){
  plate('cafe',0,1.024,.46,.46)
  // The shop's unlettered brass disc hangs from the end of the bracket.
  c.save();c.translate(611,26);c.rotate(.059*Math.sin(4*t))
  c.strokeStyle='#443923';c.lineWidth=1.7;c.beginPath();c.moveTo(0,0);c.lineTo(0,25);c.stroke()
  const brass=c.createLinearGradient(-23,12,27,76)
  brass.addColorStop(0,'#754628');brass.addColorStop(.5,'#e1b267');brass.addColorStop(1,'#754728')
  c.fillStyle=brass;c.beginPath();c.arc(0,48,28,0,Math.PI*2);c.fill();c.stroke()
  c.fillStyle='#3e483e';c.beginPath();c.arc(0,48,21,0,Math.PI*2);c.fill()
  c.fillStyle='#f0d5a3';c.beginPath();c.ellipse(0,48,6,10,.6,0,Math.PI*2);c.fill()
  c.restore();dust(c,t,720,300)
 }
 function host(t){
  const u=t%2
  plate('greeting',u<.32?0:u<.59?1:u>1.38&&u<1.61?3:2,1,.5,.13)
  dust(c,t,720,300)
 }
 function clock(t){
  plate('props',2,1,.5,.42)
  c.save();c.translate(369,141);c.rotate(Math.floor(t)*Math.PI/30)
  c.fillStyle='#ab4026';c.fillRect(-.87,-102,1.74,123);c.beginPath();c.arc(0,0,4,0,Math.PI*2);c.fill()
  c.restore()
 }
 function beans(t){
  plate('props',3,1+.045*(t%2),.44,.64)
  for(let i=0;i<7;i++){
   const p=(t*.78+i*.19)%1
   c.save();c.translate(32+(i*123)%660,476*p*p-94);c.rotate(i+t*2)
   Frames.sprite(c,'objects',8,0,0,32+i*6,.5,.5);c.restore()
  }
 }
 function latte(t){
  plate('cafe',3,1+.025*Math.sin(2*t)**2,.62,.41)
  dust(c,t,720,300)
 }
 function note(t,flip=false){
  plate('props',1,1+.018*Math.sin(t)**2,.45,.36)
  c.save();c.translate(219,136);c.rotate(-.119)
  if(flip)c.scale(-1,1)
  c.fillStyle='#443326';c.textAlign='center';c.font=tr('500 45px STKaiti,KaiTi,serif','italic 36px Georgia')
  c.fillText(tr('老陈，照旧','Your usual, Chen'),0,11,313);c.restore()
  dust(c,t,720,300)
 }
 // Camera distance is independent from the liquid clock across a cut.
 function cup(t,{z=1,drop=0,flow=0,level=1,background=1}={}){
  plate('props',0,background,.48,.67)
  c.save();c.translate(360,197+Math.max(0,z-1)*53);c.scale(z,z);c.translate(0,-197)
  Frames.shadow(c,0,263,164,18,Math.max(.12,.82-drop*.006))
  c.translate(0,-drop)
  Frames.sprite(c,'objects',6,4,266,178)
  const top=119-4*level
  c.save();c.translate(-7,top)
  c.beginPath();c.ellipse(0,0,64+level*5,12+level*2,0,0,2*Math.PI);c.clip()
  const brew=c.createLinearGradient(0,-14,0,14)
  brew.addColorStop(0,'#30170e');brew.addColorStop(.55,'#6b321b');brew.addColorStop(1,'#ba7134')
  // Retain the painted meniscus and reflected window light around the stream.
  c.globalAlpha=.16*flow;c.fillStyle=brew;c.fillRect(-78,-15,156,31);c.globalAlpha=1
  for(let k=0;k<5;k++){
   const r=(t*1.7+k/5)%1
   c.beginPath();c.ellipse(8,0,75*r,13*r,0,0,Math.PI*2)
   c.strokeStyle='rgba(255,201,118,'+(.37*(1-r)*flow)+')';c.lineWidth=1.4;c.stroke()
  }
  c.restore()
  if(flow>.01){
   const w=4.1*flow,x=1+2*Math.sin(t*4),spout=35-78*(1-flow)
   c.save();c.translate(x,spout);c.rotate(-.31-.67*flow+.04*Math.cos(3*t))
   Frames.sprite(c,'objects',7,0,0,169,.033,.109)
   c.restore()
   const stream=c.createLinearGradient(x-w,0,x+w,0)
   ;['#703014','#d28a38','#7b3210','#34170d','#ad5a18'].forEach((s,i)=>stream.addColorStop(i/4,s))
   c.fillStyle=stream;c.beginPath();c.moveTo(x-w*1.25,spout-2);c.lineTo(x+w*1.25,spout-2)
   c.quadraticCurveTo(x+w*.6,72,x+w,top);c.lineTo(x-w,top);c.closePath();c.fill()
   for(let i=0;i<13;i++)rect(x-w*.67,spout+((t*245+i*11)%(top-spout)),.8,4,'#ffe6b186')
   glowAt(c,x,top,10,'#e9b45791')
  }
  steam(t,-7,top,.66)
  c.restore();dust(c,t,720,300)
 }
 const pour=t=>cup(t,{flow:1,level:(t%4)/4})
 const detail=t=>cup(t,{flow:1,level:t/4,z:1.92})
 const filled=t=>cup(t)
 function pouring(u,close){
  const z=close?1.85:1
  cup(4*u,{z,flow:ease01(u*11)*ease01((1-u)*9),level:u})
 }
 window.drawCup=u=>{c.save();c.scale(2,2);cup(u*4,{drop:112*(1-clamp01(u*2)**2)});c.restore()}
 window.cafeFrame=(i,u)=>{
  c.save();c.scale(2,2)
  const t=u*2
  switch(i){
   case 0:street(t);break
   case 1:host(t);break
   case 2:pouring(u,true);break
   case 3:cup(t,{z:.86+ease01(u)*.83,background:1+ease01(u)*.16});break
   case 4:latte(t);break
   case 5:clock(3*u);break
   case 6:pouring(u,u>=.5);break
   case 7:note(t);break
   case 8:filled(t);rect(0,0,720,300,'rgba(0,0,0,'+ease01((u-.28)/.72)+')');break
  }
  c.restore()
 }
 window.paintCafe=(i,t,flip=false)=>{
  c.save();c.scale(2,2)
  if(i===0)street(t)
  if(i===1)host(t)
  if(i===2)pouring((t%2)/2,true)
  if(i===3)note(t,flip)
  c.restore()
 }
 function sequence(...shots){
  return t=>{
   c.save()
   c.scale(2,2)
   shots[Math.floor(t*shots.length/4)](t)
   c.restore()
  }
 }
 lesson('a-roll',['主画面','A-Roll'],story,
 ["负责讲清故事主线的核心画面。在人物访谈里，通常就是正面对镜头说话的那个人，留意她连贯的神态与停顿。","This is the core footage driving the narrative forward. In interviews it is usually the person on camera, so watch their steady expression and natural pauses."],
 ["剪人物专访或游戏幕后纪录片时，就像这里先把咖啡师回忆开业的一整句留住，等主线站稳再决定哪里补画面。","Like in a developer behind-the-scenes or profile video, let the barista finish her whole thought about opening day before deciding where to add extra shots."],
 ["完整截取四秒咖啡师聊开店经历的画面，机位固定不动，留住她的眼神交流和自然停顿，这段先不切入其他素材。","Keep a continuous four-second shot of the barista talking about opening day. Lock the camera down, keep her eye contact and natural pauses intact, and hold off on cutting to anything else."],
 ['咖啡师讲述','Interview'],sequence(host))
 lesson('b-roll',['辅助画面','B-Roll'],story,
 ["穿插在主线里的补充镜头，把嘴上说的内容换成眼前可见的细节。看画面切到冲咖啡的步骤时，代表访谈声的绿条是否中断。","Extra footage layered over the main track to show what is being described. Watch the green interview track continue as the picture cuts to the brewing process."],
 ["剪 vlog 或探店片时，头尾留给本人出镜，中间两秒叠上落豆和倒咖啡，观众能看到细节，剪口也能顺手藏起来。","In a vlog or shop tour, bookend the clip with the speaker and drop two seconds of falling beans and pouring over the middle to show visual details and hide an edit."],
 ["以咖啡师访谈作主轨。第 1 秒切至落下的咖啡豆，第 2 秒换到倒咖啡画面，第 3 秒回到本人出镜，访谈音轨全程不断开。","Build the clip on the barista interview track. Cut to falling coffee beans at 1 s, switch to pouring coffee at 2 s, and return to the speaker at 3 s while keeping the interview track uninterrupted."],
 ['访谈|豆子|倒入|访谈','Talk|Beans|Pour|Talk'],sequence(host,beans,detail,host))
 lesson('montage',['蒙太奇','Montage'],story,
 ["把原本独立的镜头拼到一起，催生出单看一帧时没有的新意思。观察指针转动紧接落豆，清晨赶工的忙乱感一下就出来了。","Putting separate shots side by side builds a meaning none of them carries alone. Watch how the moving clock hands paired with falling beans immediately convey a morning rush."],
 ["像游戏过场里的快速备战一样，把营业招牌、走动时钟、倾泻豆子和满杯咖啡串起来，整间店立刻就有了苏醒的节奏。","Much like a quick prep montage in a game cutscene, stringing together the open sign, ticking clock, tumbling beans, and full cup makes the whole shop feel like it is waking up."],
 ["按顺序接上营业招牌、走动时钟、倾泻的咖啡豆和装满的咖啡，每个镜头各占一秒，靠前后连贯的动作势头带出清晨的紧凑节奏。","Sequence the open sign, ticking clock, falling beans, and full cup of coffee at one second per shot, carrying the motion across cuts to capture a busy morning pace."],
 ['开店|时钟|豆子|出杯','Open|Time|Beans|Cup'],sequence(street,clock,beans,filled))
 lesson('insert',['插入镜头','Insert Shot'],story,
 ["从主动作里临时切近一个局部细节，展示清楚后再退回原先的构图。重点盯住切入时杯口不断上升的液面变化。","A tight shot steps into one specific detail of the main action before returning to the original framing. Keep your eye on the coffee rising near the rim during the close view."],
 ["做手冲教学或拆箱视频时，单给壶嘴与杯口一个大特写，观众不用费劲眯眼也能看清注水粗细和落点。","When filming a pour-over guide or an unboxing, cutting tight to the spout and rim lets viewers read the stream width and flow without squinting at a wide frame."],
 ["先用完整构图拍倒咖啡动作，第 1 到第 3 秒切入壶嘴与杯口的局部特写，随后退回原始构图，前后水流状态和液面高度必须接顺。","Open on the full pouring action, cut to a close detail of the spout and cup rim from 1 to 3 s, then go back to the original framing while keeping the stream and liquid level matched."],
 ['倒入|细节|细节|倒入','Pour|Detail|Detail|Pour'],sequence(pour,detail,detail,pour))
 lesson('cutaway',['切出镜头','Cutaway'],story,
 ["短暂跳出眼前的主动作，转去拍同场景里相关的另一件事物。注意墙上时钟并不属于倒咖啡本身，这就是它和插入镜头的区别。","This shot steps away from the main action to show a related subject nearby. Notice that the wall clock is not part of the pour itself, which separates a cutaway from an insert."],
 ["咖啡刚倒到一半就切去看墙上走动的秒针，哪怕没拍排队的人，观众也会自然联想到外面有客人在等。","Leaving an unfinished pour to show a ticking clock lets viewers feel a customer waiting offscreen without ever having to film the queue."],
 ["第 1 秒从倒咖啡画面切向墙上时钟，停留两秒展示秒针走动，第 3 秒切回已经倒满的咖啡杯，借指针流逝交代等待感。","Cut away from the pour to the wall clock at 1 s, hold on the moving second hand for two seconds, then return at 3 s to the filled cup so the ticking conveys waiting."],
 ['倒入|等待|等待|出杯','Pour|Wait|Wait|Cup'],sequence(pour,clock,clock,filled))
 lesson('establishing',['建立镜头','Establishing Shot'],story,
 ["开场先用大景交代事情发生的大环境，再切进局部看人物或动作。留意先露出的店招和橱窗，它们帮观众立刻定位了室内位置。","An opening wide shot tells viewers where a scene happens before moving in closer. Look at the storefront sign and windows first so the indoor counter immediately makes geographic sense."],
 ["像游戏进入新地图先扫一眼全景那样，探店视频开头先带出店铺门头与营业牌，再切去柜台后的咖啡师，空间切换才不会突兀。","Like a game camera sweeping a new area before gameplay starts, a café video shows the storefront and open sign before cutting to the barista behind the counter so the space feels grounded."],
 ["前两秒拍咖啡店外部全貌，把招牌和入口完整装进画面，后两秒切到柜台后的咖啡师，保持内外两段画面的暖色光线统一。","Show the full café exterior for two seconds with both the sign and entrance clearly visible, then cut to the barista behind the counter for two seconds under matching warm light."],
 ['店铺外观|店内人物','Exterior|Interior'],sequence(street,host))
 lesson('action-cut',['动作衔接','Match on Action'],story,
 ["趁动作还没做完就切换机位，让新镜头从同一个动作进度无缝接下去。可以盯着第 2 秒切点前后的壶嘴倾角看是否对得上。","Cut to a new angle while a movement is still underway and pick up at the exact same moment. Watch the tilt of the spout across the 2 s cut to see how smoothly the motion carries over."],
 ["剪游戏打斗连招或倒咖啡片段时，动作做到一半换构图，水流顺着往下落，壶身没有回弹重来，剪口就像隐身了一样。","Just like cutting mid-swing in a game combo, switching angles halfway through a pour keeps the stream steady without the pot snapping back, making the edit nearly invisible."],
 ["依据壶嘴倾斜的节奏对齐两个倒咖啡机位，在第 2 秒从局部画面切到完整动作，切点前后不要漏帧，也别重复动作。","Align both pouring angles using the tilt of the spout, then cut from the tight detail to the full action at 2 s without repeating or dropping any frames of motion."],
 ['局部动作|接续动作','Detail|Continue'],sequence(detail,pour))
 lesson('sequence',['镜头段落','Sequence'],story,
 ["把一组镜头紧扣同一个小目标串成完整段落，让事情有头有尾。仔细看这四个画面怎样一步步把动作推向结果。","Group a handful of shots around one small goal so they read as a complete beat with a clear start and payoff. Watch how each of the four shots moves the process one step closer to the finish."],
 ["就像记录从推门进店到捧起热饮的完整点单流程，或者游戏里接任务到交付的过程，每一镜都只负责往前推进一格。","Whether you follow someone from stepping into a café to getting a drink or a player from accepting a quest to turning it in, every shot pushes the event one notch forward."],
 ["每个镜头给一秒，按时间先后依次接入店铺外景、咖啡师接单、倒咖啡和成品，结尾把清晰完整的拉花图案留给观众看。","Give one second each to the shop exterior, the barista taking the order, the pour, and the finished cup in chronological order, finishing with a clear look at the latte art."],
 ['到店|点单|制作|成品','Shop|Order|Pour|Latte'],sequence(street,host,pour,latte))
 lesson('ellipsis',['省略剪辑','Elliptical Editing'],story,
 ["把观众一想就能懂的中间步骤直接拿掉，只留开头和结果。留意前后两镜之间跳过了制作流程，大脑会自动把时间差补齐。","Cut out the middle steps that viewers can easily guess and keep only the cause and result. Notice how jumping past the brewing lets your brain fill in the missing time on its own."],
 ["做美食短片时，前面咖啡豆刚落进镜头，下一秒直接端出做好的拉花，省掉磨豆、萃取和打奶泡，节奏立刻轻快不少。","In a food clip, cutting straight from falling beans to finished latte art skips grinding, pulling the shot, and steaming milk so the pace stays snappy."],
 ["前两秒只放咖啡豆落下的画面，接着直接切到两秒拉花成品，完全省略中间冲煮步骤，靠原料和成品的对照体现时间流逝。","Hold on falling coffee beans for two seconds, then cut straight to two seconds of finished latte art, leaving out every prep step so the before-and-after contrast conveys elapsed time."],
 ['原料|成品','Beans|Latte'],sequence(beans,latte))
 function memory(t){
   street(t);rect(0,0,720,300,'#ebad574d')
   rect(240,224,240,56,ink,6)
   writing(tr('开业那天','Opening day'),360,262,30,cream)
  }
 lesson('flashback',['闪回','Flashback'],story,
 ["暂时从当前时间线退回过去的一幕，交代完再切回眼前。注意前后两段完全一致的访谈画面，像括号一样包住了中间那段回忆。","Step back from the present moment into an earlier event, then return to where you left off. Notice how the matching interview shots on both ends bracket the brief memory in between."],
 ["剧情片或游戏回忆杀常用这招，咖啡师一聊到开业那天，画面立刻闪回泛黄的旧店门口，说完马上拉回眼前的访谈现场。","Familiar from story cutscenes and documentaries, the clip jumps to a faded view of the old storefront the moment the barista mentions opening day, then returns straight to the interview."],
 ["开头放一秒访谈带出回忆，中间两秒展示加上褪色旧照色调与开业日标注的店铺外景，最后一秒再切回原本的访谈镜头。","Start with one second of the interview to cue the memory, cut for two seconds to the storefront with a faded vintage tint and an opening-day label, then spend the final second back on the interview."],
 ['现在|回忆|回忆|现在','Now|Past|Past|Now'],sequence(host,memory,memory,host))
 lesson('cold-open',['冷开场','Cold Open'],story,
 ["跳过常规片头，先把最抓人的一幕摆在最前面留住观众。留意画面先展示成品拉花，随后才切出正式片名卡。","Skip the usual intro and lead with an eye-catching moment to hook viewers right away. Notice how the clip shows the finished latte art first and only brings in the title card afterward."],
 ["拍手工教程或剪游戏高光集锦时，开头先亮出一秒精致拉花吊起胃口，再进深色片名，接着才回到咖啡师慢慢开讲。","For a craft tutorial or gameplay highlight, flashing the finished latte art before the dark title card gives viewers an immediate reason to stay as the barista starts teaching."],
 ["最前面先放一秒拉花成品，到第 1 秒切入深色片名卡并停留一秒，随后再切到咖啡师镜头正式展开讲解。","Open with one second of finished latte art, cut at 1 s to a dark title card held for one second, and then cut to the barista beginning the tutorial."],
 ['成品|片名|教程|教程','Hook|Title|Talk|Talk'],sequence(latte,t=>{
  rect(0,0,720,300,ink)
  writing(tr('一杯拿铁','Making a Latte'),360,166,52,cream)
  rect(286,199,148*(t-1),4,tan)
 },host,host))
 lesson('split-screen',['分屏','Split Screen'],story,
 ["在同一个画面框里并排摆进多个镜头，方便直接对比或同时盯住两处进展。观察中线两侧的动作如何同步往前走。","Show two or more shots side by side inside a single frame so viewers can compare them or track simultaneous actions. Watch how both sides of the dividing line stay locked in step."],
 ["像双人合作游戏同屏游玩或对比评测一样，左边留给咖啡师讲解，右边同步放壶嘴和杯口特写，不用来回切镜也能一眼看全。","Much like couch co-op or a side-by-side comparison video, putting the barista on the left and the pouring spout on the right lets viewers follow both at once without constant cuts."],
 ["把整幅画面均匀分成左右两栏，中间留一道细分隔线，左边居中排入咖啡师，右边裁出倒咖啡过程，两侧保持画面原始比例并同步播放。","Split the frame evenly into left and right panels separated by a thin dividing line, centering the barista on the left and cropping the pour on the right while keeping both synchronized at their original aspect ratios."],
 ['讲解 ＋ 操作','Speaker + demo'],sequence(t=>{
  for(const [i,shot] of [host,pour].entries()){
   c.save();c.beginPath();c.rect(i*360,0,360,300);c.clip()
   c.translate(i*360-180,0);shot(t);c.restore()
  }
  rect(358,0,4,300,cream)
 }))
}
