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
  writing('C A F É    L U N A',360,42,30,cream)
  for(let i=0;i<20;i++)rect(70+i*29,61,29,44+sin(t*3+i*.4),i%2?cream:'#d35337',[0,0,12,12])
  rect(0,271,720,29,'#e6976c')
  line(0,283,720,283,2,wood)
  plant(113,221,1.1);plant(605,233,.82)
  c.save();c.translate(360,154);c.rotate(.1*sin(4*t))
  rect(-40,-16,80,32,'#183543',3);writing('OPEN',0,7,19,cream);c.restore()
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
 function sequence(...shots){
  return t=>{
   c.save()
   c.scale(2,2)
   shots[Math.floor(t*shots.length/4)](t)
   c.restore()
  }
 }
 lesson('a-roll',['主画面','A-Roll'],story,
 ['承担主要叙事的素材。访谈里，讲故事的人通常就是主画面。','The footage that carries the story. In an interview this is usually the person speaking.'],
 ['咖啡师讲起开店第一天。让她完整说完一句话，再决定哪里需要补画面。','The barista recalls opening day. Keep one complete thought before deciding where to add supporting footage.'],
 ['保留咖啡师讲述开店经历的连续四秒，固定机位，保留眼神和自然停顿，暂时不插其他镜头。','Keep four continuous seconds of the barista recalling opening day. Hold the camera still and preserve her gaze and pauses.'],
 ['咖啡师讲述','Interview'],sequence(host))
 lesson('b-roll',['辅助画面','B-Roll'],story,
 ['用来补充主线的素材。咖啡师仍在讲述，画面切去展示她说的步骤。','Supporting footage illustrates the main story. The barista’s account continues while we see what she describes.'],
 ['开头和结尾是访谈，中间两秒用咖啡豆和倒咖啡的画面盖住访谈剪口。','The interview opens and closes the clip. Beans and pouring cover an edit in the middle.'],
 ['以咖啡师访谈为主线。第 1 秒切到落下的咖啡豆，第 2 秒切到倒咖啡，第 3 秒回到本人。访谈声音保持连贯。','Use the interview as the spine. At 1 s cut to falling beans, at 2 s to pouring and at 3 s back to the speaker. Keep her voice continuous.'],
 ['访谈|豆子|倒入|访谈','Talk|Beans|Pour|Talk'],sequence(host,beans,detail,host))
 lesson('montage',['蒙太奇','Montage'],story,
 ['让不同镜头相互关联，产生单个镜头没有的含义。这里用钟表与咖啡豆表现清晨的忙碌。','Juxtaposing shots creates meaning beyond any one image. The clock and cascading beans suggest a morning rush.'],
 ['开门营业、指针走动、咖啡豆落下、杯子装满。四个画面合在一起，像一间店醒来了。','An open sign, a ticking clock, a shower of beans and a full cup bring the café to life.'],
 ['依次剪入开店招牌、走动的时钟、落下的豆子、盛满的咖啡。每镜一秒，用连续的动势表现忙碌的早晨。','Cut from the open sign to a clock, falling beans and a steaming cup. Give each one second and link the motion to suggest a busy morning.'],
 ['开店|时钟|豆子|出杯','Open|Time|Beans|Cup'],sequence(street,clock,beans,filled))
 lesson('insert',['插入镜头','Insert Shot'],story,
 ['切近主动作里的一个细节，再回到原构图。注意杯口的液面。','A closer view isolates a detail within the main action. Watch the liquid at the rim before the wider shot returns.'],
 ['拍手冲教程时，把壶嘴和杯口单独放大，让人看清水流。','In a brewing tutorial, isolate the spout and cup so viewers can study the stream.'],
 ['先拍完整的倒咖啡动作，在第 1 至 3 秒换成壶嘴和杯口的细节，再回到原构图。保持水流和液面连续。','Start with the full pour. Insert a tighter shot of the spout and rim from 1 to 3 s, then return. Match the stream and fill level.'],
 ['倒入|细节|细节|倒入','Pour|Detail|Detail|Pour'],sequence(pour,detail,detail,pour))
 lesson('cutaway',['切出镜头','Cutaway'],story,
 ['暂时离开主动作，去看相关的另一件事。与插入镜头不同，时钟不属于倒咖啡的动作。','Briefly leave the main action for a related subject. Unlike an insert, the clock is outside the pouring action.'],
 ['咖啡还没倒完就切到墙上走动的秒针，暗示客人正在等。','The ticking clock interrupts the pour and hints that a customer is waiting.'],
 ['第 1 秒从倒咖啡切到墙上时钟，保持两秒，第 3 秒切回已装满的杯子。用秒针传达等待。','Leave the pour at 1 s. Hold on the ticking wall clock for two seconds, then return to the full cup to suggest waiting.'],
 ['倒入|等待|等待|出杯','Pour|Wait|Wait|Cup'],sequence(pour,clock,clock,filled))
 lesson('establishing',['建立镜头','Establishing Shot'],story,
 ['先告诉观众故事发生在哪里，再进入局部。店招和窗户交代了室内人物所处的环境。','Show where a scene takes place before going closer. The sign and windows establish the setting for the speaker inside.'],
 ['探店视频先拍门头和营业牌，再切到柜台后的咖啡师。','A café review opens on the storefront and open sign before introducing the barista.'],
 ['先用两秒展示咖啡店全貌，保留招牌和入口。再用两秒介绍柜台后的咖啡师，让两处的暖光一致。','Show the full storefront for two seconds with the sign and door visible. Then show the barista inside for two seconds in matching warm light.'],
 ['店铺外观|店内人物','Exterior|Interior'],sequence(street,host))
 lesson('action-cut',['动作衔接','Match on Action'],story,
 ['在动作进行中换镜头，让下一镜从同一动作阶段接上。逐帧查看第 2 秒的壶嘴角度。','Change shots mid-action and resume at the same phase. Step across two seconds to compare the angle of the spout.'],
 ['咖啡倒到一半时换构图。水流没断，壶也没有突然抬起。','The framing changes halfway through the pour. The stream continues without the pot jumping back.'],
 ['把倒咖啡的两个机位按壶嘴动作同步。在第 2 秒从局部切到完整动作，不重复或跳过动作帧。','Sync two views of the pour by the tilt of the spout. At 2 s cut from the detail to the full action without skipping or repeating frames.'],
 ['局部动作|接续动作','Detail|Continue'],sequence(detail,pour))
 lesson('sequence',['镜头段落','Sequence'],story,
 ['把几个镜头围绕一个小目标组织起来，形成有开始和结果的段落。','Organize shots around one small goal to form a passage with a beginning and an outcome.'],
 ['从进入咖啡店到拿到一杯咖啡，每一镜都让点单过程向前推进。','From arriving at the café to getting a drink, each shot advances the order.'],
 ['每镜一秒，依序拍店铺、咖啡师接单、倒咖啡、成品。按事件发生顺序连接，最后让观众看清拉花。','Use one second each for the shop, the barista taking an order, the pour and the finished latte. Follow story order and end on the foam pattern.'],
 ['到店|点单|制作|成品','Shop|Order|Pour|Latte'],sequence(street,host,pour,latte))
 lesson('ellipsis',['省略剪辑','Elliptical Editing'],story,
 ['跳过可推断的过程，只保留起因和结果。观众能自己补上缺失的时间。','Skip steps viewers can infer. The beginning and the outcome let them fill the missing time.'],
 ['咖啡豆刚落下，下一镜已经是完成的拉花，省去研磨、萃取和打奶泡。','Falling beans cut straight to finished latte art, skipping grinding, extraction and steaming.'],
 ['前两秒拍咖啡豆落下，直接切到两秒拉花成品。省去制作过程，用原料和成品交代时间已经过去。','Show falling beans for two seconds and cut directly to two seconds of finished latte art. Omit the preparation so the result implies elapsed time.'],
 ['原料|成品','Beans|Latte'],sequence(beans,latte))
 function memory(t){
   street(t);rect(0,0,720,300,'#ebad574d')
   rect(240,224,240,56,ink,6)
   writing(tr('开业那天','Opening day'),360,262,30,cream)
  }
 lesson('flashback',['闪回','Flashback'],story,
 ['从现在回到过去，再接回当前情境。这里用相同的访谈画面包住一段回忆。','Return to an earlier event, then resume the present. The interview frames a brief memory.'],
 ['咖啡师提起开业那天，画面闪回旧店门口，然后回到讲述现场。','The barista recalls opening day. We see the old storefront and return to the interview.'],
 ['用一秒访谈引出回忆，中间两秒给店铺外景加旧照片色调和开业日标记，最后一秒切回访谈。','Open with one second of interview. Give the storefront a faded tint and an opening-day label for two seconds. Return to the interview for the final second.'],
 ['现在|回忆|回忆|现在','Now|Past|Past|Now'],sequence(host,memory,memory,host))
 lesson('cold-open',['冷开场','Cold Open'],story,
 ['把一段有吸引力的内容放在片头之前，让观众先产生兴趣。','Place an engaging moment before the title so viewers have a reason to stay.'],
 ['先亮出完成的拉花，随后出现片名，再回到咖啡师的教程。','Reveal the finished latte before the title, then start the barista’s tutorial.'],
 ['先给成品拉花一秒。第 1 秒切到深色片名卡，停留一秒，再切到咖啡师开始讲解。','Lead with one second of finished latte art. Show a dark title card for one second, then cut to the barista starting the lesson.'],
 ['成品|片名|教程|教程','Hook|Title|Talk|Talk'],sequence(latte,t=>{
  rect(0,0,720,300,ink)
  writing(tr('一杯拿铁','Making a Latte'),360,166,52,cream)
  rect(286,199,148*(t-1),4,tan)
 },host,host))
 lesson('split-screen',['分屏','Split Screen'],story,
 ['把多个画面并排放在同一帧，让观众直接比较或同时跟随两个动作。','Place multiple views within one frame so viewers can compare them or follow simultaneous actions.'],
 ['左边看咖啡师讲解，右边同步看壶嘴和杯口，无需来回切换。','Watch the instructor on the left and the spout and cup on the right at the same time.'],
 ['把画面等分为左右两栏，左侧居中放咖啡师，右侧裁切倒咖啡的过程。保持同步和原始比例，中间留细分隔线。','Divide the frame equally. Center the barista on the left and crop the pour on the right. Keep both in sync without stretching, separated by a thin rule.'],
 ['讲解 ＋ 操作','Speaker + demo'],sequence(t=>{
  for(const [i,shot] of [host,pour].entries()){
   c.save();c.beginPath();c.rect(i*360,0,360,300);c.clip()
   c.translate(i*360-180,0);shot(t);c.restore()
  }
  rect(358,0,4,300,cream)
 }))
}
