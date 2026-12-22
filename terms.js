const terms=[]
function lesson(id,name,category,definition,example,prompt,blocks,render){
 terms.push({id,name,category,definition,example,prompt,blocks,render})
}
{
const cut=['镜头切换','Cuts'], fx=['画面转场','Transitions'], speed=['时间处理','Time effects']
lesson('match',['匹配剪辑','Match Cut'],cut,
 ['让两个镜头里的形状、位置或动作对齐。看第 2 秒太阳如何变成月亮。','Match a shape, position or movement across a cut. Watch the sun become the moon at two seconds.'],
 ['旅行短片中，列车持续向右行驶。落日变成满月，观众一眼就看出时间过去了。','A train continues to the right as the sun becomes a full moon. One cut takes the journey into night.'],
 ['把黄昏和夜间的列车各剪两秒。将太阳和月亮调到相同位置和大小，在第 2 秒直接切换，保持列车运动连续。','Use two seconds each of dusk and night footage. Align the sun and moon in size and position. Cut at two seconds, preserving the motion of the train.'],
 ['落日|满月','Sun|Moon'],t=>shot(t,+(t>=2)))
lesson('hard',['硬切','Hard Cut'],cut,
 ['前一帧结束，下一帧立即换镜头。注意车窗突然放大的瞬间。','One shot replaces another in a single frame. Watch the windows suddenly fill the screen.'],
 ['先交代列车过桥，再切近景让人看清车窗。','Show the train crossing the bridge, then cut closer to reveal the lit windows.'],
 ['第 2 秒从列车全景切到夜车近景，车窗保持在画面下半部，不加过渡帧。','At two seconds cut directly from a wide shot of the train to a closer night view. Keep the windows in the lower half. Use no transition frames.'],
 ['全景|近景','Wide|Close'],t=>{
  if(t<2)return shot(t)
  ctx.translate(-1040,-700)
  ctx.scale(2.5,2.5)
  shot(t,1)
 })
lesson('jump',['跳切','Jump Cut'],cut,
 ['从同一机位的连续镜头中剪掉几段时间，让主体的位置突然跳动。','Remove intervals from one continuous take so the subject jumps forward in the frame.'],
 ['压缩帆船驶过海湾的时间。留意灯塔不动，船每秒向前跳一次。','Shorten a trip across the bay. The lighthouse stays fixed while the boat jumps forward each second.'],
 ['选一段 8 秒的固定机位帆船素材，依次从第 0、2、4、6 秒开始各取一秒，直接拼接。','Use an eight-second locked shot of a sailboat. Keep one second starting at 0, 2, 4 and 6 seconds. Join the clips with hard cuts.'],
 ['01|03|05|07','01|03|05|07'],t=>harbor(t+Math.floor(t)))
lesson('parallel',['平行剪辑','Parallel Editing'],cut,
 ['交替展示两条叙事线。每次切回时，另一条线上的动作也在推进。','Alternate between two storylines. Each action progresses while the other is on screen.'],
 ['一人坐火车赶路，另一人乘船进港。两个方向的旅程交替出现。','One traveler takes the train as another sails into port. Cut between their journeys.'],
 ['列车和帆船每秒交替一次，各出现两次。切回时按实际经过的时间续接动作。','Alternate train and sailboat footage every second for four seconds. Advance both journeys in real time between appearances.'],
 ['列车|帆船|列车|帆船','Rail|Sail|Rail|Sail'],t=>Math.floor(t)%2?harbor(t):shot(t))
lesson('dissolve',['交叉溶解','Cross Dissolve'],fx,
 ['前一个镜头逐渐消失，同时后一个镜头逐渐显现。中间能看见两层画面。','Fade one shot out as the next fades in. At the midpoint you can see both images.'],
 ['用重叠的山脊和城市灯光表现时间流逝。','Overlap mountain ridges and city lights to suggest time passing.'],
 ['从第 1 秒到第 3 秒将夜景透明度从 0% 线性升至 100%，日景在底层保持不透明。','From one to three seconds, raise the opacity of the night shot linearly from 0% to 100% over an opaque daytime shot.'],
 ['日景|溶解|溶解|夜景','Day|Blend|Blend|Night'],t=>{
  shot(t)
  shot(t,1,overlay)
  ctx.globalAlpha=Math.min(1,Math.max(0,(t-1)/2))
  ctx.drawImage(overlay.canvas,0,0)
 })
lesson('fade',['淡出淡入','Dip to Black'],fx,
 ['先把第一个镜头压到全黑，再从黑场显出第二个镜头。','Fade the first shot to black before bringing up the second.'],
 ['用短暂黑场隔开白天出海和夜晚返港两个章节。','A moment of darkness separates a day at sea from a return to port at night.'],
 ['帆船日景在第 1 秒开始淡出，第 2 秒全黑，接着用一秒淡入灯塔夜景。','Fade the daylight sailboat shot out from one to two seconds. Reach full black before fading up the lighthouse at night over one second.'],
 ['日景|淡出|淡入|夜景','Day|Out|In|Night'],t=>{
  harbor(t,+(t>=2))
  ctx.fillStyle='rgba(0,0,0,'+Math.max(0,1-Math.abs(t-2))+')'
  ctx.fillRect(0,0,1440,600)
 })
lesson('wipe',['划像','Wipe'],fx,
 ['移动一条遮罩边界，让新镜头逐步覆盖旧镜头。两边的景物位置保持固定。','A moving mask reveals the next shot. Neither image slides across the frame.'],
 ['让夜色从左向右扫过海湾，观察灯塔亮起的时刻。','Sweep night across the bay from left to right. Watch when the beacon lights up.'],
 ['第 1 到 3 秒，用直线硬边遮罩从左向右揭开港口夜景。保持机位一致。','Between one and three seconds, reveal the night harbor with a hard vertical edge moving right. Keep both shots registered.'],
 ['日景|划像|划像|夜景','Day|Wipe|Wipe|Night'],t=>{
  harbor(t)
  ctx.beginPath()
  ctx.rect(0,0,Math.max(0,t-1)*720,600)
  ctx.clip()
  harbor(t,1)
 })
lesson('push',['推移转场','Push Transition'],fx,
 ['新画面从一边进入，把旧画面整体推出去。观察两幅画面如何同时移动。','The new image slides in and pushes the previous one out. Both shots move together.'],
 ['旅行视频里，从火车过桥推到帆船进港，换一个地点。','Slide from the railway bridge to a sailboat to change locations in a travel video.'],
 ['第 1 秒开始让海港从右侧推入，铁路同步向左移出，第 3 秒完成，两幅画面边缘始终紧贴。','From one to three seconds, slide the harbor in from the right while pushing the railway left. Keep the two edges touching.'],
 ['铁路|推移|推移|港口','Rail|Push|Push|Port'],t=>{
  ctx.translate(-Math.min(2,Math.max(0,t-1))*720,0)
  shot(t)
  ctx.translate(1440,0)
  harbor(t)
 })
lesson('freeze',['定格','Freeze Frame'],speed,
 ['重复显示同一帧。留意帆船、海鸟和水面一起停下的瞬间。','Hold one frame on screen. The boat, gulls and reflections all stop at once.'],
 ['船经过阳光倒影时停两秒，给片名留出展示时间。','Hold the boat in the sunlight for two seconds to leave room for a title.'],
 ['第 1 秒让帆船经过阳光倒影，定格两秒，第 3 秒从下一帧恢复播放。','Align the boat with the reflection at one second. Freeze for two seconds and resume on the following frame at three seconds.'],
 ['播放|定格|定格|播放','Play|Hold|Hold|Play'],t=>harbor(.55+(t<1?t:t<3?1:t-2+1/24)))
lesson('reverse',['倒放','Reverse'],speed,
 ['按相反顺序播放素材。主体的朝向没变，移动方向却反了。','Play the frames in reverse order. The subject moves backward without turning around.'],
 ['用海滨骑行的倒放镜头，做一个回到起点的开场。','Open a sports clip by sending the rider back to the starting point.'],
 ['反转四秒海滨骑行素材的帧序，保持原速，不做水平镜像。','Reverse the frames of a four-second cycling shot. Keep the original speed and do not mirror the picture.'],
 ['倒放 100%','Reverse 100%'],t=>streetShot(95/24-t))
lesson('ramp',['曲线变速','Speed Ramp'],speed,
 ['让速度连续变化。主体在中央放慢，再加速离开。','Change playback speed gradually. The rider slows in the center, then accelerates away.'],
 ['运动短片中，把最值得看的动作留在慢速区间。','Place the key action in the slow section of a sports clip.'],
 ['对四秒街景素材做对称变速。两端为 1.9 倍速，中间降到 0.1 倍速，用余弦曲线连接，保持总时长。','Retime four seconds of street footage with a cosine curve. Start and end at 1.9× and slow to 0.1× at the midpoint. Keep the duration unchanged.'],
 ['减速|加速','Slow down|Speed up'],t=>streetShot(t+1.8/Math.PI*Math.sin(t*Math.PI/2)))
lesson('loop',['往返循环','Ping-Pong Loop'],speed,
 ['先正放再倒放。重复播放时，主体的位置能连续衔接。','Play forward and then backward so the subject returns smoothly to the starting point.'],
 ['把一小段骑行画面做成可以循环播放的动态封面。','Turn a short ride into a looping cover for a video.'],
 ['24 fps 下，取运动镜头第 0 至 48 帧，再接第 47 至 1 帧倒放。首尾不重复，共 96 帧。','At 24 fps play frames 0 through 48, then 47 down to 1. Avoid duplicate end frames for a seamless 96-frame loop.'],
 ['正放|倒放','Forward|Reverse'],t=>streetShot(2-Math.abs(2-t)))
}
