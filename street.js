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
 ["以高于回放标准的帧率拍下更多画面，再按常规速度一张张放出来，动作就变慢了。留意画面里动作拉长的节奏和细节。","Recording at a higher frame rate than playback stretches every second of motion when each frame plays back one by one. Watch how the movement unfolds more gradually across the screen."],
 ["拍动作特写或游戏慢放常会用到。两位骑手速度一样，右边按 96 fps 拍完再以 24 fps 播放，四秒只跑完左边四分之一距离。","This technique is a staple for action close-ups and slow-motion game replays. Both riders move at the same pace, yet filming the right side at 96 fps and playing it back at 24 fps leaves that rider covering only a quarter of the left rider's distance in four seconds."],
 ["把机位钉死拍骑车画面，左侧用 24 fps 连拍四秒，右侧用 96 fps 拍满一秒。保留全部原始帧不跳帧，统一按 24 fps 左右同屏对比播放。","Keep the camera locked on the cycling scene. Capture four seconds at 24 fps for the left panel and one second at 96 fps for the right panel. Play both clips side by side at 24 fps without dropping a single frame."],
 ['原速与慢放','1× vs 0.25×'],t=>rates(t,96))
 lesson('undercrank',['降格','Undercranking'],fps,
 ["用低于正常回放的帧率拍摄，再把拍到的每一帧按常规速度连着放出来，动作就会变快。注意对比两侧人物推进的速度差。","Shooting at fewer frames per second than your playback speed makes motion accelerate when every captured frame plays back in order. Compare how quickly each side moves forward across the frame."],
 ["喜剧追逐或快进赶路段落常靠它提节奏。右边每秒只拍 12 帧再按 24 帧回放，同样播几秒，右边骑手冲出了两倍远的距离。","Comedy chases and travel montages often use this to pick up the pace. Recording the right side at 12 fps and playing it back at 24 fps sends that rider twice as far in the same playback time."],
 ["让骑手从同一条起跑线出发，一边以 24 fps 拍四秒，另一边以 12 fps 拍八秒。两段素材起点对齐，全部按 24 fps 不丢帧并排播放。","Film the cyclist departing from the same starting line, recording four seconds at 24 fps and eight seconds at 12 fps. Line up the start frames and play both clips side by side at 24 fps, displaying every recorded frame once."],
 ['原速与快放','1× vs 2×'],t=>rates(t,12))
 lesson('timelapse',['延时摄影','Time-lapse'],fps,
 ["按固定时间间隔一张张拍下静态照片，再顺着拼成视频播放，把漫长的过程缩进几秒。留意光线和太阳位置怎样快速滑过。","Capturing still photos at set intervals and playing them back in sequence condenses slow changes into a few seconds. Watch how the light and the sun's position sweep across the frame."],
 ["表现昼夜交替或城市转场时很管用。镜头定在海边看夕阳沉进楼后，每隔十秒拍一张，拍上约十六分钟就能凑出四秒成片。","It works well for showing time pass in scene transitions or day-to-night shifts. With the camera fixed as the sun sinks behind the skyline, snapping one still every ten seconds for roughly sixteen minutes builds a four-second clip."],
 ["在海堤架稳三脚架，锁死对焦和白平衡，每隔十秒拍一张日落照片，一共拍够 96 张，最后按每秒 24 帧合成连续影像。","Set a tripod steady along the seawall with focus and white balance locked. Capture 96 stills of the sunset at ten-second intervals, then stitch the sequence together at 24 fps."],
 ['傍晚|入夜','Dusk|Nightfall'],t=>scene(t*9,{empty:true,sunset:t/4}))
 lesson('pan',['横摇','Pan'],moves,
 ["机位留在原地不动，只把镜头朝左或朝右水平转动来扫视场景。仔细看近处路灯和远处大楼，它们会步调一致地滑过取景框。","The camera stays planted on one spot while rotating horizontally left or right to scan a scene. Notice how nearby street lamps and distant buildings glide across the frame in lockstep."],
 ["拍开场交代环境或游戏里原地环顾四周很常见。镜头从骑手起步的路口顺势往右转，原本藏在画外的整片海岸线就展露出来了。","Filmmakers use this to open a scene, much like looking around from a standstill in a game. Turning right from the junction where the cyclist sets off brings the coastline ahead smoothly into view."],
 ["把相机架在海堤的三脚架上保持原地不动，用四秒时间向右匀速横摇。全程稳住地平线高度不偏移，起步和停下都要柔和缓冲。","Mount the camera on a tripod along the seawall without moving its base. Pan smoothly to the right over four seconds, keeping the horizon at a steady height with gentle ease-in and ease-out."],
 ['向右摇','Pan right'],t=>scene(t,{pan:600*ease(t)-300}))
 lesson('tilt',['纵摇','Tilt'],moves,
 ["相机停在同一个点位，只让镜头朝上抬头或朝下低头转动。留意镜头往上仰的时候，地平线会顺着画面一路往下滑走。","From a fixed spot, the camera pivots up or down without changing position. Watch the horizon drop steadily toward the bottom of the frame as the lens pitches upward."],
 ["拍高楼或游戏里抬头打量高大目标时常这么运镜。画面先落向路面和车轮，再顺着灯杆往上摇，把视线引到半空的飞鸟。","This move works well for showing tall structures or looking up at a towering figure in a game. Starting low on the pavement and bike wheels, the lens climbs up a lamp post and lands on birds flying overhead."],
 ["锁死机位和左右朝向不发生横偏，用四秒时间把镜头从地面平稳向上仰摇，一直过渡到天空。","Keep the camera position and horizontal aim locked in place. Tilt steadily upward from the pavement to the sky over four seconds."],
 ['路面|天空','Road|Sky'],t=>scene(t,{tilt:340*ease(t)-155}))
 lesson('truck',['横移','Truck'],moves,
 ["整台相机带着机位往左或往右平移，不只是原地转镜头。盯住前后景的速度差，近处物体甩得更快，这就是立体感很强的视差。","Instead of swiveling in place, the whole camera glides sideways to the left or right. Watch the foreground rush past much faster than the background, creating the depth cue known as parallax."],
 ["横版卷轴游戏和电影长镜头都靠它做出层次感。机位沿着海堤一路向右平移，你会看到近处灯杆一根根错开并挡住远处不同的楼房。","Side-scrolling games and film tracking shots both rely on this for depth. As the camera slides right along the seafront, each nearby lamp post shifts across and briefly hides different buildings in the distance."],
 ["镜头始终正对海面方向，让相机在四秒内沿着海岸线向右平稳横移。画面里同步保留近景路灯、中景骑手以及远景楼群这三层空间。","Keep the lens pointed toward the sea while sliding the entire camera right along the shore for four seconds. Maintain clear depth separation across the foreground lamps, midground cyclist, and distant skyline."],
 ['向右移','Truck right'],t=>scene(t,{travel:520*(ease(t)-.5)}))
 lesson('tracking',['跟拍','Tracking Shot'],moves,
 ["相机跟着移动中的主角一起走，尽量稳住彼此的距离和主角在取景框里的落点。留意主角几乎没乱晃，倒是身后环境在飞速后退。","The camera travels alongside a moving subject to keep both distance and screen placement steady. Notice how the subject stays anchored in the frame while the surroundings rush backward."],
 ["赛车游戏侧视镜头和街拍奔跑戏都很常见。骑手一直稳稳留在画面偏左的位置，身旁不断往后退去的护栏直接把前冲的速度感带了出来。","You see this constantly in racing games and running scenes. Keeping the cyclist steady on the left side of the frame lets the railing streaming behind sell the sense of forward speed."],
 ["与骑手保持平行并以相同车速跟拍四秒，让骑手始终停在画面左侧三分线附近，右边前方留出足够的骑行道路空间。","Move parallel to the cyclist at matching speed for four seconds. Keep the rider anchored along the left-third line while leaving open road ahead in the frame."],
 ['同步跟随','Follow'],t=>scene(t,{travel:160+t*280-480}))
 lesson('dolly-in',['推镜头','Dolly In'],moves,
 ["把整台相机实地往主体方向推进，不用调焦距也能把人拍大。留意主角越变越显眼的同时，远方背景几乎没怎么跟着胀大。","Physically rolling the camera closer to a subject enlarges it without changing the lens focal length. Watch the subject grow rapidly in the frame while the distant background barely expands."],
 ["拍人物情绪收紧或游戏聚焦目标时常用。骑手经过时相机顺势往前凑，车身明显大了一圈，远处楼群的大小却几乎纹丝不动。","Directors use this to draw attention to a character's reaction or tighten focus on an objective in a game. Moving closer as the cyclist rides by makes the bike grow noticeably larger while the distant skyline stays almost the same size."],
 ["固定镜头焦距不变，在平行跟拍骑手的同时缓慢朝车身推近，用四秒把单车在画面中的视觉尺寸放大到起初的约 1.5 倍。","Lock the focal length while tracking beside the cyclist, then steadily move the camera closer so the bike grows to roughly 1.5 times its initial size over four seconds."],
 ['推近','Move closer'],t=>scene(t,{travel:160+t*280-720,push:.33*ease(t)}))
 lesson('dolly-out',['拉镜头','Dolly Out'],moves,
 ["保持焦距不变，让整台相机往后退离主体，把周边空间一点点展露出来。观察主角明显缩小时，远处楼群的尺寸变化却小得多。","Pulling the entire camera away from a subject at a fixed focal length gradually opens up the surrounding space. Watch how quickly the subject shrinks compared with the far background."],
 ["影片收尾或游戏过场切回大地图时很常用。镜头从占满视线的骑手往后退开，两旁的路灯和整段海边步道就顺理成章地露了出来。","This move is common at the end of a scene or when a game camera widens back out to show the area. Backing away from the prominent cyclist gradually brings the street lamps and seafront path into the shot."],
 ["锁住焦距不缩放，在跟随骑手前进的过程中持续往外退远。用四秒时间把画面从车身占主导，平滑过渡到以整片海岸环境为主。","Hold the focal length steady while tracking the cyclist and pulling the camera back over four seconds, shifting the frame from a bike-dominated composition to a wider view of the coast."],
 ['拉远','Pull back'],t=>scene(t,{travel:160+t*280-720,push:.33*(1-ease(t))}))
 lesson('zoom-in',['变焦推近','Zoom In'],moves,
 ["机位留在原地，靠调长镜头焦距来收窄视野、拉近画面。留意近处主体和远处背景会按同一比例一起放大，空间透视并不会变。","Increasing the focal length from a fixed spot narrows your field of view and magnifies the image. Watch both the subject and the distant background scale up at the exact same rate, keeping perspective unchanged."],
 ["射击游戏开镜瞄准或抓拍远处细节就是这种效果。把骑手拉近的同时，身后建筑也跟着同步变大，和推镜头对比一下背景最明显。","Aiming down a scope in a shooter or framing a distant detail behaves the same way. As the cyclist fills more of the screen, the distant buildings expand in lockstep, which stands out clearly when compared with a dolly-in."],
 ["保持相机位置和光轴中心都不移动，等骑手来到画面正中时，把焦距从 35 毫米平滑变焦至 56 毫米。","Keep both the camera position and optical center locked. As the cyclist reaches the middle of the frame, smoothly zoom the lens from 35 mm to 56 mm."],
 ['35 mm|56 mm','35 mm|56 mm'],t=>scene(t,{x:480+120*t,velocity:120,zoom:1+.6*ease(t),tilt:-60*ease(t)}))
 lesson('thirds',['三分法','Rule of Thirds'],composition,
 ["用两横两竖四条参考线把取景框等分成九宫格，再把主角放到线条或交点附近。留意偏离正中后，画面两边怎样保持耐看的平衡。","Splitting the frame with two horizontal and two vertical lines creates nine equal boxes, with natural resting spots along the lines and intersections. Watch how placing the subject off-center keeps the whole composition balanced."],
 ["手机随手拍和游戏拍照模式默认打开的九宫格就是它。骑手从正中间挪到左下交点后，画面右侧空出一片海岸，视线立刻舒展很多。","This is the same nine-box grid built into phone cameras and game photo modes. Shifting the cyclist from dead center to the lower-left intersection opens up a stretch of coastline on the right and gives the shot breathing room."],
 ["在画面上叠出三分九宫格参考线，将原本居中的骑手慢慢调整到左侧三分线上，使自行车车架正好贴近下方交点位置。","Display a rule-of-thirds grid overlay, then smoothly reframe the centered cyclist onto the left vertical third so the bike frame sits close to the lower intersection."],
 ['居中|三分线','Center|Thirds'],t=>{
  scene(t,{travel:160+t*280-720+240*ease(t)})
  for(const k of [1,2]){
   line('#ffffffc9',3,k*480,0,k*480,600)
   line('#ffffffc9',3,0,k*200,1440,k*200)
  }
  oval('#ffcd3c',480,400,10)
 })
 lesson('lead-room',['运动留白','Lead Room'],composition,
 ["顺着角色行进或视线朝向的前方多留一块空位，好让观众看清接下来要去哪。留意前头空间变窄时，画面会显得多局促。","Leaving extra open space ahead of where a subject is moving or looking lets viewers anticipate its path. Notice how cramped the shot feels whenever that front margin disappears."],
 ["动作和平台游戏里镜头总会自动往奔跑方向偏一点。开头车轮都快顶到右边框了，把骑手挪去左侧后，前方的海边道路一下子就敞亮了。","Platformer and action game cameras naturally shift ahead of a running player for this reason. At first the front wheel nearly hits the right border, yet moving the cyclist left immediately clears a view of the road ahead."],
 ["跟拍一名向右骑行的骑手，前两秒故意把车头贴近画面右边缘，后两秒再把骑手调到画面左侧，直观对照前方留白的变化。","Track a cyclist riding to the right. Hold the front wheel close to the right edge of the frame for the first two seconds, then reframe the rider onto the left side for the final two seconds to compare the open space ahead."],
 ['拥挤|留白','Tight|Space'],t=>{
  const x=t<2?1220:435
  scene(t,{travel:160+t*280-x})
  line(cream,5,x+165,417,1420,417,1405,405)
  line(cream,5,1420,417,1405,429)
 })
 lesson('dutch',['荷兰角','Dutch Angle'],composition,
 ["让相机绕着镜头正前方的轴线歪过去，刻意打破水平的地面线，画面立马透出不安或失衡感。盯住海平线斜掉后整个场景的倾斜感。","Rolling the camera around its lens axis knocks the horizon off level and injects immediate tension or disorientation. Watch how the whole scene feels off-balance once the waterline slants across the frame."],
 ["恐怖游戏遇险、角色晕眩或漫画分镜里常用它搅动情绪。同样一段平平整整的海边骑行，镜头一歪，大路瞬间看着像在爬陡坡。","Horror games and comic panels often tilt the frame when a character is dizzy or in danger. In the exact same seaside ride, slanting the camera suddenly makes a flat path look like a steep hill."],
 ["全程把骑手稳在画面正中央跟拍，前两秒保持地平线完全水平，后两秒把画面逆时针旋转倾斜约 12 度。","Track the cyclist centered in the frame throughout. Keep the horizon completely level for the first two seconds, then roll the camera counterclockwise by about 12 degrees for the remaining two seconds."],
 ['水平|倾斜','Level|Tilted'],t=>scene(t,{travel:160+t*280-720,roll:t<2?0:-Math.PI/15}))
 return t=>scene(t)
})()
