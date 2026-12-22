const terms=[]
function term(id,cn,en,category,definition,example,instruction,blocks,render){
  const prompt='请将给定素材剪成 4 秒、24 fps 的无字幕短片。'+instruction
  terms.push({id,cn,en,category,definition,example,prompt,blocks,render})
}
const cut='镜头切换', fx='画面转场', speed='时间处理'
term('match','匹配剪辑','Match Cut',cut,'让两个镜头里的形状、位置或动作对齐。这里的太阳和月亮在切换时恰好重合。','旅行短片里，落日瞬间变成满月。列车继续向右行驶，观众跟着它从黄昏进入夜晚。','前两秒用黄昏列车，后两秒用夜间列车。将太阳与月亮调到相同位置和大小，在第 48 帧直接切换，保持车头运动连续。','落日|满月',t=>shot(t,+(t>=2)))
term('hard','硬切','Hard Cut',cut,'一帧结束，下帧立即换镜头。留意远景突然切成车窗近景的瞬间。','用远景交代列车经过大桥，再切近景让人看清亮起的车窗。','第 2 秒直接从列车全景切到夜车车窗特写，车窗保持在画面下半部，不添加过渡帧。','全景|近景',t=>{
  if(t<2)return shot(t)
  ctx.save()
  ctx.translate(-1040,-700)
  ctx.scale(2.5,2.5)
  shot(t,1)
  ctx.restore()
})
term('jump','跳切','Jump Cut',cut,'从同一机位的连续镜头中剪掉几段时间，让主体的位置突然跳动。','压缩漫长的过桥过程。背景固定，车头每隔一秒就向前跳一段。','选一段 8 秒固定机位的列车素材，依次保留从第 0、2、4、6 秒开始的各一秒，直接拼接。','01|03|05|07',t=>shot((t+Math.floor(t))*.46))
term('parallel','平行剪辑','Parallel Editing',cut,'交替展示两条叙事线。每次切回时，另一条线上的动作也在推进。','把黄昏出发的旅人和夜里返程的旅人交替剪在一起，两列火车朝相反方向开。','日景与夜景两条列车素材每秒交替一次，各出现两次。日车向右，夜车向左，切回时按实际经过的时间续接。','日|夜|日|夜',t=>{
  const night=Math.floor(t)%2
  ctx.save()
  if(night){ctx.translate(1440,0);ctx.scale(-1,1)}
  shot(t,night)
  ctx.restore()
})
term('dissolve','交叉溶解','Cross Dissolve',fx,'前一个镜头逐渐消失，同时后一个镜头逐渐显现。中间能看见两层画面。','用重叠的山脊和城市灯光表现同一地点的时间流逝。','从第 1 秒到第 3 秒将夜景按线性透明度从 0 混至 100%，底层保持日景，避免中间变暗。','日景|溶解|溶解|夜景',t=>{
  shot(t)
  shot(t,1,overlay)
  ctx.globalAlpha=Math.min(1,Math.max(0,(t-1)/2))
  ctx.drawImage(overlay.canvas,0,0)
  ctx.globalAlpha=1
})
term('fade','淡出淡入','Dip to Black',fx,'先把第一个镜头压到全黑，再从黑场逐渐显出第二个镜头。','旅程章节之间留一口气。夕阳暗下去，夜车从黑暗里浮现。','在第 1 秒开始用一秒淡出至纯黑，第 2 秒起用一秒淡入夜景。两段画面不要重叠。','日景|淡出|淡入|夜景',t=>{
  shot(t,+(t>=2))
  ctx.fillStyle='rgba(0,0,0,'+Math.max(0,1-Math.abs(t-2))+')'
  ctx.fillRect(0,0,1440,600)
})
term('wipe','划像','Wipe',fx,'移动一条遮罩边界，让新镜头逐步覆盖旧镜头。两边的景物位置保持固定。','昼夜对比片里，让夜色从左侧扫过整座城。','从第 1 秒到第 3 秒以直线硬边遮罩从左向右揭开夜景。保持两个镜头坐标固定。','日景|划像|划像|夜景',t=>{
  shot(t)
  ctx.save()
  ctx.beginPath()
  ctx.rect(0,0,Math.max(0,t-1)*720,600)
  ctx.clip()
  shot(t,1)
  ctx.restore()
})
term('push','推移','Push',fx,'新画面从一边进入，把旧画面整体推出去。观察太阳和月亮怎样一起移动。','城市巡游视频里，用水平推移把观众带到下一站。','第 1 秒开始让夜景从右侧推入，日景同步向左移出，第 3 秒完成，两幅画面边缘始终紧贴。','日景|推移|推移|夜景',t=>{
  ctx.save()
  ctx.translate(-Math.min(2,Math.max(0,t-1))*720,0)
  shot(t)
  ctx.translate(1440,0)
  shot(t,1)
  ctx.restore()
})
term('freeze','定格','Freeze Frame',speed,'把某一帧重复显示一段时间。留意列车和飞鸟一起停下的瞬间。','在车头经过太阳正下方时停两秒，给片名留出展示时间。','第 1 秒让车头到达太阳正下方，定格两秒，第 3 秒从下一帧恢复正常播放。','播放|定格|定格|播放',t=>shot(.32+(t<1?t:t<3?1:t-2)))
term('reverse','倒放','Reverse',speed,'按照相反顺序播放素材。车头朝右，列车却往左退。','在回忆段落里让夜车倒着回到起点，天上的鸟也向后飞。','取夜车驶过大桥的完整四秒素材，反转视频帧顺序，保持原速和画面方向，不做镜像。','◀　倒放  100%',t=>shot(4-t,1))
term('ramp','曲线变速','Speed Ramp',speed,'让速度连续变化。列车先减速，在中央短暂停留般缓慢移动，再加速离开。','运动剪辑里，主体进入关键位置时放慢，离开时迅速恢复节奏。','对四秒素材做对称变速，两端为 1.9 倍速，中间降到 0.1 倍速，按余弦曲线平滑连接，保持总时长。','减速|加速',t=>shot(t+1.8/Math.PI*Math.sin(t*Math.PI/2)))
term('loop','往返循环','Ping-Pong Loop',speed,'先正放再倒放，终点回到起点。重复时没有位置跳跃。','用来做一张动态封面，列车在桥上来回穿梭。','取列车前进两秒的素材，后接相同素材的倒放版本。转折处去掉重复端点帧，做成无缝循环。','正放|倒放',t=>shot(2-Math.abs(2-t)))
