const terms=[]
function lesson(id,name,category,definition,example,prompt,blocks,render){
 terms.push({id,name,category,definition,example,prompt,blocks,render})
}
{
const cut=['镜头切换','Cuts'], fx=['画面转场','Transitions'], speed=['时间处理','Time effects']
lesson('match',['匹配剪辑','Match Cut'],cut,
 ["把前后两个画面里的形状、位置或运动方向对上，切镜头时就会显得特别顺。盯着第 2 秒，看夕阳怎么直接变成满月。","Line up a shape, spot, or motion across two shots so the edit feels seamless. Keep an eye on the two-second mark as the setting sun turns straight into a full moon."],
 ["剪旅行片或游戏过场时，列车一直往右开，天上的落日切一刀就成了满月，不用加字幕，观众一眼就知道天黑了。","In a travel vlog or game cutscene, the train keeps rolling right while the sunset flips into a full moon. Without a single title card, you immediately feel the jump to night."],
 ["分别裁出黄昏和夜间的列车素材各 2 秒，把太阳和月亮的大小与画面坐标完全对齐，在第 2 秒硬切，让列车向右的行驶节奏连贯不中断。","Trim two seconds from the dusk train clip and two from the night clip. Match the sun and moon in both scale and screen position, then cut straight at two seconds while keeping the train moving continuously."],
 ['落日|满月','Sun|Moon'],t=>shot(t,+(t>=2)))
lesson('hard',['硬切','Hard Cut'],cut,
 ["上一帧刚播完，下一帧马上接新镜头，中间什么过渡效果都不加。留意车窗一下子放大占满视线的那个瞬间。","One shot ends and the next takes over on the very next frame, with zero transition in between. Notice the split second when the train windows suddenly jump closer."],
 ["做剧情动画或剪旅行短片时，先用远景交代列车正在过桥，接着直接切到亮着灯的近景车窗，视线一下子就被拉进车厢里。","In a short film or story sequence, open wide on a train crossing a bridge, then cut straight to the glowing windows up close to pull viewers right into the carriage."],
 ["在第 2 秒把列车全景直接切到夜车近景，让车窗区域始终留在画面下半部，前后两个镜头紧挨着拼接，不插入任何过渡帧。","Cut straight from the wide train shot to the closer night shot right at two seconds. Place the windows in the lower half of the frame and leave out all transition frames."],
 ['全景|近景','Wide|Close'],t=>{
  if(t<2)return shot(t)
  ctx.translate(-1040,-700)
  ctx.scale(2.5,2.5)
  shot(t,1)
 })
lesson('jump',['跳切','Jump Cut'],cut,
 ["机位完全不动，直接从一条连贯素材里抠掉中间几段再接上，主体就会突然往前窜。看灯塔稳稳不动，帆船却每秒往前跳一截。","Keep the camera locked down and snip pieces out of a single continuous shot so the subject jerks ahead. Watch how the lighthouse never budges while the sailboat hops forward every second."],
 ["剪日常 vlog 或游戏实况时，想把帆船慢慢过海湾的过程压短，抠掉中间几段后不仅能看清路线，整体节奏也干脆多了。","When editing a vlog or gameplay clip, cutting slices out of a slow crossing keeps the route easy to follow while tightening the pace right away."],
 ["取一段 8 秒的固定机位帆船镜头，分别从第 0、2、4、6 秒起各截出 1 秒片段，去掉其余部分后直接硬切相连。","Start with an eight-second locked-off clip of the sailboat. Extract one-second segments beginning at 0, 2, 4, and 6 seconds, then butt them together with hard cuts."],
 ['01|03|05|07','01|03|05|07'],t=>harbor(t+Math.floor(t)))
lesson('parallel',['平行剪辑','Parallel Editing'],cut,
 ["把两条同时发生的故事来回切着放，你看着这边时，另一边的动作也在暗中往前走。留意每次切回去，船和火车都已经前进了一段。","Bounce back and forth between two events happening at the same time, so each one keeps moving off-screen. Notice that every time you cut back, both the train and the boat have moved further along."],
 ["做双主角游戏剧情或旅行短片时，一个人坐火车赶路，另一个人开帆船进港，来回切换画面，观众自然觉得两人正同时往目的地赶。","In a dual-protagonist game story or travel edit, alternating between one person riding a train and another sailing into harbor makes both trips feel simultaneous."],
 ["总时长 4 秒，让列车和帆船镜头每隔 1 秒交替切一次，两条线各出现 2 次，每次切回都要跳过中间耗掉的时间，按真实进度续接动作。","Across four seconds, switch between the train and sailboat shots every single second so each appears twice. Advance both clips in real time while they are off-screen before cutting back."],
 ['列车|帆船|列车|帆船','Rail|Sail|Rail|Sail'],t=>Math.floor(t)%2?harbor(t):shot(t))
lesson('dissolve',['交叉溶解','Cross Dissolve'],fx,
 ["旧画面慢慢变淡退场，新画面同时一点点浮上来，过渡中间会叠出一层半透明的重影。看山脊轮廓和城市夜景怎么融在一起。","The outgoing shot fades away while the incoming shot rises in at the same time, blending both images halfway through. Watch the daytime ridges and night city lights overlap in the middle."],
 ["剪风景短片或游戏里的昼夜更替时，让白天的山峦叠进夜晚亮灯的城市，不用硬切，观众就能顺滑地感受到时间慢慢走过。","For a scenic edit or a day-to-night cycle in a game, blending sunlit hills into glowing city lights lets time pass softly without a jarring jump."],
 ["把日景放在底层并保持 100% 不透明，从第 1 秒到第 3 秒把上层夜景的不透明度从 0% 线性拉到 100%。","Keep the daytime shot fully opaque on the bottom layer, then animate the night shot above it linearly from 0% to 100% opacity between one and three seconds."],
 ['日景|溶解|溶解|夜景','Day|Blend|Blend|Night'],t=>{
  shot(t)
  shot(t,1,overlay)
  ctx.globalAlpha=Math.min(1,Math.max(0,(t-1)/2))
  ctx.drawImage(overlay.canvas,0,0)
 })
lesson('fade',['淡出淡入','Dip to Black'],fx,
 ["先把当前镜头一路压暗到全黑，再从黑屏里把新镜头慢慢点亮。留意第 2 秒彻底黑掉的那一刻，前后两个画面不会重叠。","Dim the first shot all the way to solid black, then bring the next shot up from darkness. Watch the two-second mark hit full black so the two images never overlap."],
 ["做游戏章节切换或长视频分段时，在白天出海和夜晚返港之间加一小段黑场，就像给故事翻过一页，让人知道新段落开始了。","When splitting chapters in a game or long video, dipping to black between a daytime sail and a night return acts like turning a page to start a fresh scene."],
 ["让白天的帆船镜头从第 1 秒开始淡出，到第 2 秒降到全黑，随后从第 2 秒到第 3 秒用 1 秒时间淡入灯塔夜景。","Fade the daylight sailboat shot down from one to two seconds until it hits solid black, then fade the nighttime lighthouse up over one second from two to three seconds."],
 ['日景|淡出|淡入|夜景','Day|Out|In|Night'],t=>{
  harbor(t,+(t>=2))
  ctx.fillStyle='rgba(0,0,0,'+Math.max(0,1-Math.abs(t-2))+')'
  ctx.fillRect(0,0,1440,600)
 })
lesson('wipe',['划像','Wipe'],fx,
 ["用一条移动的边界线把新画面一点点揭出来，盖住原来的画面。注意线两边海湾和灯塔都站在原地没动，动起来的是那道分界线。","A moving boundary sweeps across the screen to uncover the new shot over the old one. Notice that the bay and lighthouse stay locked in place while only the dividing edge moves."],
 ["做美术改图对比或游戏场景演示时，让夜色从左往右扫过同一片海湾，边界线刚越过灯塔灯光就亮起来，昼夜差别一下就看清了。","For before-and-after art reels or game environment showcases, sweeping night from left to right across the bay lights up the beacon the instant the line passes it, making the contrast obvious."],
 ["保持日夜两段港口素材机位完全重合，在第 1 秒到第 3 秒之间，用垂直直线硬边遮罩从左向右逐步揭开港口夜景。","Keep both harbor shots locked in the exact same alignment. Between one and three seconds, sweep a hard vertical mask edge from left to right to uncover the night harbor."],
 ['日景|划像|划像|夜景','Day|Wipe|Wipe|Night'],t=>{
  harbor(t)
  ctx.beginPath()
  ctx.rect(0,0,Math.max(0,t-1)*720,600)
  ctx.clip()
  harbor(t,1)
 })
lesson('push',['推移转场','Push Transition'],fx,
 ["新镜头从屏幕边缘滑进来，像推木板一样把旧镜头整张顶出画面。和划像不同，这里两幅画面里的景物都在跟着一起平移。","The incoming shot slides in from one side and shoves the outgoing shot straight off the screen. Unlike a wipe, both pictures travel across the frame together."],
 ["剪旅行游记或做游戏关卡切换时，用海港画面把铁路大桥一路推走，观众不用动脑就能明白地点换了，画面流向也很利落。","In a travel video or game stage switch, sliding the harbor in to push the railway bridge out signals a change of location right away with clean directional momentum."],
 ["从第 1 秒开始，让海港画面从右侧滑入，同时把铁路桥画面整体向左推出，到第 3 秒完全切换到位，整个过程两图边缘紧贴不留缝。","Starting at one second and finishing at three, slide the harbor clip in from the right edge while pushing the railway clip off to the left. Keep the two frame edges pressed flush together the whole time."],
 ['铁路|推移|推移|港口','Rail|Push|Push|Port'],t=>{
  ctx.translate(-Math.round(Math.min(2,Math.max(0,t-1))*720),0)
  shot(t)
  ctx.translate(1440,0)
  harbor(t)
 })
lesson('freeze',['定格','Freeze Frame'],speed,
 ["把某一个画面抽出来反复播同一帧，让整张影像像照片一样刹住。看帆船、飞鸟和水面波光同时定住的那一下。","Repeat a single frame over and over so the whole clip locks into a still photo. Catch the instant the sailboat, seabirds, and water reflections all stop dead together."],
 ["做片头或游戏角色登场介绍时，趁帆船刚好经过阳光倒影时停住 2 秒，就能稳稳摆出片名文字，画面也不会晃。","For an opening title or a game character intro, freezing right as the boat hits the sunlit reflection gives you two steady seconds to display text cleanly."],
 ["让帆船在第 1 秒正好行进到阳光倒影处，重复该帧定格 2 秒，到了第 3 秒直接从紧接着的下一帧恢复正常播放。","Time the sailboat to cross the sunlit reflection at one second, hold that exact frame frozen for two seconds, and pick up normal playback on the very next frame at three seconds."],
 ['播放|定格|定格|播放','Play|Hold|Hold|Play'],t=>harbor(.55+(t<1?t:t<3?1:t-2+1/24)))
lesson('reverse',['倒放','Reverse'],speed,
 ["把视频里的每一帧倒着排回来播，时间就像往回拧了一样。留意骑车人面朝的方向根本没换，整个人却倒着往后退。","Play every frame in backward order so time runs in reverse. Notice how the cyclist still faces forward even while gliding backward along the path."],
 ["做运动短片开场或游戏时间回溯演出时，把海边骑行素材倒着播，让车手一路退回出发位置，马上就能带出时光倒流的感觉。","To open a sports video or show a rewind mechanic in a game, playing a seaside bike ride backward sends the rider back to the start and sells the time-reversal feel right away."],
 ["把这段 4 秒的海滨骑行素材完全反转帧序播放，速度保持原始倍率不变，画面不要做水平翻转或镜像处理。","Reverse the frame order of the four-second coastal cycling clip from end to start. Keep playback at original speed and leave the image unmirrored."],
 ['倒放 100%','Reverse 100%'],t=>streetShot(95/24-t))
lesson('ramp',['曲线变速','Speed Ramp'],speed,
 ["用平滑曲线让播放速度顺着变化，而不是生硬地切进慢动作。看骑车人经过画面正中时缓缓放慢，接着又加速离开。","Ease playback speed up and down along a smooth curve instead of snapping straight into slow motion. Watch the rider glide slowly through the middle of the frame before accelerating away."],
 ["剪极限运动或游戏动作集锦时，把最精彩的过弯或挥刀卡在最慢的那一段，前后用快放带过，动作张力立刻就出来了。","In an action sports edit or game highlight reel, parking the key move inside the slowest part of the curve while speeding through the approach and exit gives the moment real punch."],
 ["对 4 秒街景素材做对称曲线变速，头尾两端设为 1.9 倍速，正中间降到 0.1 倍速，用余弦曲线平滑衔接，并保持总时长仍为 4 秒。","Apply a symmetrical speed ramp to four seconds of street footage using a cosine curve. Run both ends at 1.9×, dip down to 0.1× at the midpoint, and keep the total four-second duration unchanged."],
 ['减速|加速','Slow down|Speed up'],t=>streetShot(t+1.8/Math.PI*Math.sin(t*Math.PI/2)))
lesson('loop',['往返循环','Ping-Pong Loop'],speed,
 ["让素材先从头正放一遍，到尾后马上原路倒放回来，循环播起来不会突然跳回起点。留意骑车人在两端折返时衔接得很顺。","Play a clip forward to the end, then immediately run it backward so it loops without snapping back to frame one. Notice how smoothly the rider turns back at each end."],
 ["做短视频动态封面、表情包或游戏主界面背景时，拿一小段骑行素材来回循环，就算原片很短也能一直播下去不穿帮。","When building a video cover, reaction GIF, or game menu backdrop, bouncing a brief cycling clip back and forth lets a short piece of footage loop forever without a visible jump."],
 ["在 24 fps 帧率下，先正序播放运动镜头的第 0 到第 48 帧，再紧接倒序播放第 47 到第 1 帧，去掉首尾重复帧，组成总计 96 帧的无缝循环。","At 24 fps, play frames 0 through 48 forward, then follow with frames 47 down to 1 in reverse. Skip duplicate turning frames at both ends to build a seamless 96-frame loop."],
 ['正放|倒放','Forward|Reverse'],t=>streetShot(2-Math.abs(2-t)))
}
