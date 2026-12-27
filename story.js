{
 const c=ctx, story=['叙事剪辑','Story editing']
 const ink='#271f2c', dark='#3d2830', wood='#914837', tan='#d48450', cream='#ffe5b6', mint='#96cab5', jade='#237471'
 const {sin,cos,PI}=Math
 function rect(x,y,w,h,col,r=0){
  c.fillStyle=col
  if(!r)return c.fillRect(x,y,w,h)
  c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function oval(x,y,w,h,col,a=0){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI);c.fill()
 }
 function path(d,col){
  c.fillStyle=col;c.fill(new Path2D(d))
 }
 function line(x,y,u,v,w,color){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function gradient(y,h,a,b){
  const g=c.createLinearGradient(0,y,0,y+h)
  g.addColorStop(0,a);g.addColorStop(1,b)
  return g
 }
 function writing(text,x,y,size,col){
  c.font='700 '+size+'px Georgia, serif';c.textAlign='center';c.fillStyle=col;c.fillText(text,x,y)
 }
 function lights(t){
  for(let i=1;i<=46;i++){
   oval((i*167+t*9)%720,(i*53+310-t*6)%310,i%3+.3,i%3+.3,'#fff3bc48')
  }
 }
 function plant(x,y,s){
  c.save();c.translate(x,y);c.scale(s,s)
  for(let j=-3;j<=3;j++){
   line(0,0,j*16,-89+j*j*6,3,'#174242')
   oval(j*16,-89+j*j*6,12,39,j%2?'#2f6e59':'#164742',j*.35)
   oval(j*16-3,-86+j*j*6,2,30,'#88aa64',j*.35)
  }
  rect(-36,-9,72,55,wood,10);rect(-40,-10,80,12,tan,4)
  c.restore()
 }
 function windowLight(){
  rect(0,0,720,300,gradient(0,255,'#efa971','#fff4bf'))
  for(let j=0;j<3;j++){
   for(let i=0;i<22;i++)rect(i*38-12*j,74+j*45+sin(i*38+j)*38,43,230,['#f5be82','#d28a65','#996152'][j])
  }
  oval(525,80,39,39,'#fff5c8')
  for(let x=20;x<720;x+=110)rect(x,0,8,300,dark)
  rect(0,105,720,7,dark)
 }
 function street(t){
  windowLight()
  rect(0,0,720,263,'#56343a')
  for(let i=0;i<13;i++)for(let j=0;j<17;j++)rect(j*48-i%2*24,i*20,46,18,'#a15a45')
  rect(92,59,536,213,ink)
  for(const x of [104,436]){
   rect(x,63,180,184,gradient(63,184,'#553134','#faab60'))
   for(let i=0;i<3;i++)rect(x+i*61,74,5,175,ink)
   for(const k of [41,134]){
    line(x+k,87,x+k,137,2,ink)
    oval(x+k,144,9,9,'#fffbbb');oval(x+k,138,20,7,dark)
   }
   rect(x,204,180,43,wood)
   path('M'+(x+60)+' 75h75l-97 170h-35z','#ffeebe22')
  }
  rect(295,61,130,211,jade);rect(305,76,110,133,ink)
  rect(310,81,100,122,'#c07a50')
  rect(403,181,6,28,cream)
  rect(83,0,554,61,'#123d40')
  writing(tr('月 光 咖 啡 馆','C A F É    L U N A'),360,42,30,cream)
  for(let i=0;i<20;i++)rect(70+i*29,61,29,44+sin(t*3+i*.4),i%2?cream:'#d35337',[0,0,12,12])
  rect(0,271,720,29,'#e6976c')
  line(0,283,720,283,2,wood)
  plant(113,221,1.1);plant(605,233,.82)
  c.save();c.translate(360,154);c.rotate(.1*sin(4*t))
  rect(-40,-16,80,32,'#183543',3);writing(tr('营业中','OPEN'),0,7,19,cream);c.restore()
  lights(t)
 }
 function bench(){
  windowLight()
  rect(0,0,276,300,gradient(0,300,ink,wood))
  for(let k=0;k<3;k++){
   for(let j=0;j<5;j++){
    const x=j*53+10,y=51+k*74
    rect(x,y-34,36,39,[tan,cream,jade][(j+k)%3],5)
    rect(x,y-36,36,5,dark);rect(x+7,y-19,22,8,dark)
   }
   rect(0,57+k*74,276,9,'#b26340')
  }
  plant(640,215,1.25)
 }
 function counter(){
  rect(0,241,720,59,gradient(240,60,'#efaa6b','#b56343'))
  for(let i=0;i<9;i++)rect(i*97%550,243+i*7,156,1,'#69394166')
  rect(0,288,720,12,dark)
 }
 function mug(x,y,s,t,level=1){
  c.save();c.translate(x,y);c.scale(s,s)
  oval(-21,3,76,8,'#57243077')
  oval(45,-37,23,22,cream);oval(45,-37,15,14,wood)
  oval(0,0,61,8,'#b3d7bb');oval(0,-3,63,7,'#fff2c8')
  path('M-46 -64 Q-45 -6 -21 -4 H21 Q45 -6 46 -64 Z',gradient(-64,62,'#87cabe',jade))
  path('M-43 -62 Q-38 -15 -21 -8 H-11 Q-32 -29 -30 -62 Z','#c9e6c6')
  oval(0,-64,46,9,cream);oval(0,-64,42,6,'#96b8a1')
  if(level>.05)oval(0,-63,41,5*level,'#542924')
  if(level>.8)for(let k=0;k<3;k++)for(let j=0;j<14;j++){
   oval(k*14-13+4*sin(t*4+j*.36+k),-72-j*4,3+j*.22,4,'rgba(255,245,210,'+(.3-j*.02)+')')
  }
  c.restore()
 }
 window.drawCup=u=>{
  c.save()
  c.scale(2,2);bench();counter()
  mug(350,276-140*Math.max(0,1-2*u)**1.6,2.1,u)
  c.restore()
 }
 function host(t){
  bench()
  const bob=sin(t*5)*2
  c.save();c.translate(357,124+bob)
  oval(-16,-39,69,71,ink);oval(-68,-80,32,31,ink)
  path('M-140 159 L-115 74 Q-111 54 -41 39 H42 Q107 56 112 74 L144 159 Z',cream)
  rect(-31,13,62,55,'#ba5c44',18)
  rect(-86,89,170,79,jade,8)
  for(const x of [-74,58]){
   rect(x,47,16,71,jade,5);oval(x+8,102,4,4,cream)
  }
  oval(-49,-8,15,17,tan);oval(-51,5,5,7,'#ffdd61')
  rect(-46,-89,102,132,'#f3a769',[45,45,53,56])
  path('M-56 -12 Q-33 -19 5 -69 Q46 -43 61 -54 Q36 -120 -17 -95 Q-67 -88 -56 -12',ink)
  for(let j=0;j<4;j++)oval(-40+j*10,-79-j*4,3,14,'#86504a',.7)
  for(const x of [-15,34]){
   const h=Math.abs(t-1.58)<.07?1:7
   oval(x,-14,5,h,ink)
   line(x-9,-30,x+8,-31+sin(6*t)*2,4,dark)
   oval(x,3,11,5,'#e08158')
  }
  path('M10 -12 L18 3 H9','#c2694e')
  oval(9,17,11,2+Math.abs(sin(t*13))*6,dark)
  rect(0,14,17,3,cream,2)
  c.restore()
  counter();mug(492,262,.97,t)
  lights(t)
 }
 function pour(t,close=false,full=false){
  c.save()
  if(close){c.translate(340,180);c.scale(1.8,1.8);c.translate(-340,-180)}
  bench();counter()
  const f=full?1:Math.min(1,t/3.2)
  mug(335,267,1.65,t,f)
  if(!full){
   c.save();c.translate(335,75);c.rotate(-.15+.15*sin(t*2))
   path('M0 0 L101 -10 L101 -61 H250 L229 40 Q218 66 147 60 L93 28 Z',gradient(-55,122,'#344956',ink))
   rect(112,-49,9,76,'#94a397',3);rect(96,-67,159,10,ink,5)
   line(246,-42,293,-36,18,ink);line(293,-36,270,21,18,ink);line(270,21,234,24,18,ink)
   c.restore()
   rect(330,75,10,86,'#76351e')
   for(let i=0;i<4;i++)rect(331,75+(t*200+i*22)%80,3,8,'#d88742')
   oval(335,161,19+5*sin(t*34),3,'#c27b46')
  }
  lights(t);c.restore()
 }
 function clock(t){
  rect(0,0,720,300,gradient(0,300,'#103c42','#30756a'))
  for(let i=0;i<23;i++)rect(i*33,0,2,300,'#0b3b3b66')
  plant(87,293,1.68)
  oval(352,159,133,133,ink)
  oval(360,150,132,132,tan)
  oval(360,150,124,124,cream)
  c.save();c.translate(360,150)
  for(let i=0;i<60;i++){rect(-1,-114,i%5?2:5,i%5?6:15,ink);c.rotate(PI/30)}
  line(0,0,58,-42,11,ink);line(0,0,-88,-20,6,ink)
  c.rotate(t*PI/30);rect(-1,-100,3,120,'#b5311c');oval(0,0,7,7,wood)
  c.restore();lights(t)
 }
 function bean(x,y,s,a){
  c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)
  oval(0,3,25,16,ink);oval(0,0,24,16,wood)
  oval(-6,-8,13,4,tan,-.2)
  path('M-24 2 C-9 -11 11 11 24 -3 C7 17 -2 -7 -24 2',dark)
  c.restore()
 }
 function beans(t){
  rect(0,0,720,300,gradient(0,300,'#ffd88f','#da6c3d'))
  for(let i=0;i<24;i++)bean(i*163%780-30,(i*79+t*(92+i%4*48))%430-65,.6+i%6*.4,i+t*(i%4-1))
 }
 function latte(t){
  rect(0,0,720,300,gradient(0,300,'#bd6846','#e4a462'))
  for(let i=0;i<50;i++)rect(i*68%720,i*79%300,166,2,'#873f3338')
  for(let i=0;i<8;i++)bean(70+i*127%180,i*93%300,.8+i%2*.4,i)
  const x=390+15*cos(t)
  oval(x-16,162,154,145,'#6b3329aa');oval(x,150,149,149,cream)
  oval(x,150,136,136,'#e8c28c')
  rect(x+80,127,100,45,jade,20);rect(x+90,137,78,25,cream,14)
  oval(x,150,121,121,jade);oval(x,150,114,114,cream)
  oval(x,150,108,108,'#87432e');oval(x,150,98,98,'#cc7641')
  c.save();c.translate(x,150);c.rotate(.15*sin(t*2))
  for(let i=0;i<5;i++)for(const k of [-1,1]){
   oval(k*(36-i*5),33-i*20,48-i*6,10,cream,-k*.45)
  }
  oval(0,-61,13,19,cream)
  path('M-5 -46 L0 83 L6 -46 Z',cream)
  c.restore()
 }
 function detail(t){pour(t,true)}
 function filled(t){pour(t,false,true)}
 window.cafeFrame=(i,progress)=>{
  c.save();c.scale(c.canvas.width/720,c.canvas.height/300)
  let t=progress*3.2
  if(i===0)street(t)
  if(i===1)host(t)
  if(i===2)detail(t)
  if(i===3){
   const z=1+.72*(.5-.5*cos(PI*progress))
   c.save();c.translate(344,197);c.scale(1+(z-1)*.43,1+(z-1)*.43);c.translate(-344,-197);bench();c.restore()
   c.translate(344,197);c.scale(z,z);c.translate(-344,-197);counter();mug(344,259,1.66,t)
  }
  if(i===4)latte(t)
  if(i===5)clock(t)
  if(i===6)pour(t,progress>=.5)
  if(i===7){
   latte(t)
   c.save();c.translate(331,165);c.rotate(-.11)
   rect(-142,-40,290,97,'#4c1e2966');rect(-146,-48,290,96,'#fff0c4')
   c.fillStyle='#41291b';c.textAlign='center';c.font='bold '+tr(34,27)+'px serif';c.fillText(tr('老陈，照旧','Your usual, Chen'),0,10);c.restore()
  }
  if(i===8){filled(t);rect(0,0,720,300,'rgba(0,0,0,'+Math.max(0,Math.min(1,(progress-.24)/.73))+')')}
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
