{
 const sound=['声音剪辑','Sound editing']
 const amber='#ffcb6c',mint='#79e0c3',blue='#8dbafa',dark='#161925'
 const sat=x=>Math.max(0,Math.min(1,x))
 function rect(x,y,w,h,c){
  ctx.fillStyle=c;ctx.fillRect(x,y,w,h)
 }
 function label(value,x,y,size=34,color='white'){
  ctx.fillStyle=color;ctx.font='bold '+size+'px system-ui,sans-serif'
  ctx.fillText(value,x,y)
 }
 function tracks(t,lanes){
  ctx.save()
  ctx.beginPath();ctx.rect(0,0,1016,366);ctx.clip()
  ctx.translate(0,-29);ctx.scale(1016/1440,1016/1440)
  if(t<2)shot(t)
  else harbor(t-2)
  ctx.restore()
  rect(1016,0,424,366,dark)
  const audible=['j-cut','l-cut','sync-sound'].includes(active.id)
  label(audible?tr('声画时间线','Sound timeline'):tr('无声示意','Silent diagram'),1068,68,30,mint)
  label(t<2?tr('列车','Train'):tr('海港','Harbor'),1068,153,54)
  label(t.toFixed(2)+' s',1068,231,44,t<2?amber:blue)
  label(tr('画面切点  2.00 s','Picture cut  2.00 s'),1068,321,30,'#c9d4dd')
  rect(0,366,1440,234,'#0e121a')
  rect(230,382,590,5,amber);rect(820,382,590,5,blue)
  for(let i=0;i<2;i++){
   const y=443+i*99,[title,gain,color]=lanes[i]
   label(title,27,y+10,31,color)
   ctx.fillStyle='#1e2533'
   ctx.beginPath();ctx.roundRect(230,y-42,1180,84,10);ctx.fill()
   rect(230,y,1180,1,'#728196')
   for(let n=0;n<236;n++){
    const s=n/59,h=gain(s)*(20+17*Math.abs(Math.sin(n*.73)*Math.cos(n*.153)))
    ctx.globalAlpha=s<=t?1:.58
    if(h>0)rect(230+5*n,y-Math.min(h,40),3.3,Math.min(80,2*h),h>40?'#ff675f':color)
   }
   ctx.globalAlpha=1
  }
  rect(819,378,3,208,'#ffffff72')
  const head=230+t*295
  rect(head-2,372,4,214,'#fff9ea')
  ctx.fillStyle='#fff9ea';ctx.beginPath();ctx.moveTo(head-12,366);ctx.lineTo(head+12,366);ctx.lineTo(head,389);ctx.fill()
 }
 function split(t,cut){
  tracks(t,[[tr('列车声','Train'),s=>+(s<cut),amber],[tr('海浪声','Waves'),s=>+(s>=cut),blue]])
 }
 lesson('j-cut',['声音先入','J-Cut'],sound,
 ['下一场的声音先于画面出现。看蓝色波形开始时，画面还停留在列车上。','The next scene arrives in sound before the image changes. The blue waveform starts while the train is still on screen.'],
 ['旅行短片里，观众先听见海浪，再看见列车驶向的海港。','Let viewers hear the waves before revealing the harbor at the end of a train journey.'],
 ['前两秒放列车，后两秒放港口。将海浪声的入点提前到第 1 秒，替换最后一秒列车声，画面切点保持不动。','Use two seconds of train footage and two of the harbor. Replace the final second of train audio with waves starting at 1 s. Keep the picture cut at 2 s.'],
 ['列车|海港','Train|Harbor'],t=>split(t,1))
 lesson('l-cut',['声音延续','L-Cut'],sound,
 ['画面先切到下一场，上一个镜头的声音稍后才结束。黄色波形越过了画面切点。','The outgoing sound carries over the picture cut. Follow the yellow waveform into the harbor shot.'],
 ['切到码头后再留一秒车轮声，把刚结束的旅程带进新场景。','Keep the rhythm of the wheels for one more second over the dock to connect arrival with the journey.'],
 ['第 2 秒由列车切至海港，让列车声继续一秒，到第 3 秒才换成海浪声。','Cut from the train to the harbor at 2 s. Carry the train audio over the harbor for one second, then switch to waves at 3 s.'],
 ['列车|海港','Train|Harbor'],t=>split(t,3))
 lesson('sound-bridge',['声音桥','Sound Bridge'],sound,
 ['用同一个声音连接不同场景。画面和环境声都变了，下面的旋律仍然连续。','One sound connects separate scenes. Picture and ambience change together while a melody continues underneath.'],
 ['把列车广播里的旋律接到码头街头乐手的演奏上，暗示两地的联系。','Carry a tune from the train radio into a street performance at the dock to link the two places.'],
 ['在第 2 秒切换场景及环境声。在独立轨道铺一段四秒旋律，保持节拍和电平连续。','Switch locations and ambience at 2 s. Run a single four-second melody on a separate track without resetting its beat or level.'],
 ['列车|海港','Train|Harbor'],t=>tracks(t,[[tr('环境','Ambience'),s=>s<2?.95:.45,amber],[tr('旋律','Melody'),()=>.72,mint]]))
 lesson('audio-crossfade',['音频交叉淡化','Audio Crossfade'],sound,
 ['两段声音重叠时，一段渐弱，另一段渐强。两条波形在画面切点附近交接。','The outgoing sound drops as the incoming sound rises. Both waveforms overlap around the picture cut.'],
 ['车轮的节奏逐渐让位给潮水，避免两种底噪突然跳变。','Ease from wheels to surf to avoid a sudden jump between background sounds.'],
 ['在第 1 到第 3 秒让列车声线性降至零，海浪声同步由零升到原电平，画面仍在第 2 秒硬切。','From 1 to 3 s fade the train linearly to silence and bring waves from silence to full level. Hard cut the picture at 2 s.'],
 ['列车|重叠|重叠|海港','Train|Mix|Mix|Sea'],t=>tracks(t,[[tr('列车声','Train'),s=>sat((3-s)/2),amber],[tr('海浪声','Waves'),s=>sat((s-1)/2),blue]]))
 lesson('ducking',['自动闪避','Audio Ducking'],sound,
 ['旁白出现时自动压低背景音乐，停顿后再恢复。对照人声起点和音乐波形变细的时刻。','Ducking lowers music when narration starts and restores it after speech. Compare the voice onset with the dip below.'],
 ['车站播报夹在配乐中间，降低配乐可以让地名更清楚。','Dip the score under a station announcement so the destination is easy to hear.'],
 ['用第 1 到第 3 秒的旁白触发音乐闪避。用 0.1 秒把音乐振幅降至四分之一，人声结束后用半秒恢复。','Trigger ducking with narration from 1 to 3 s. Lower music amplitude to one quarter in 0.1 s, then restore it over half a second after speech.'],
 ['配乐|旁白|旁白|配乐','Score|Voice|Voice|Score'],t=>tracks(t,[[tr('旁白','Voice'),s=>+(s>=1&&s<3),mint],[tr('音乐','Music'),s=>1-.75*sat((s-1)*10)+.75*sat((s-3)*2),blue]]))
 lesson('gain',['音频增益','Audio Gain'],sound,
 ['增益按比例改变信号幅度。对照上下两轨，同一段声音的峰谷位置没有移动。','Gain scales the signal amplitude. Compare the peaks on both tracks. Their timing stays the same.'],
 ['外录环境声偏小，先整体提高电平，再和同期声混合。','Raise a quiet field recording before mixing it with production audio.'],
 ['将四秒录音复制到第二轨，振幅放大两倍，约增加 6 dB。保留峰值余量并对齐两轨起点。','Duplicate a four-second recording and double the amplitude on the copy, about +6 dB. Leave headroom and align both tracks.'],
 ['列车|海港','Train|Harbor'],t=>tracks(t,[[tr('原始','Original'),()=>.48,amber],['+6 dB',()=>.96,mint]]))
 lesson('audio-clip',['音频削波','Audio Clipping'],sound,
 ['信号超过可记录的上限时，峰顶会被截平。下轨的红色部分标出了失真的位置。','Peaks flatten when a signal exceeds the available range. Red marks the clipped peaks in the lower track.'],
 ['汽笛突响，录音电平过高。事后调低音量也无法还原被切掉的峰顶。','A loud horn overloads the recorder. Turning down playback cannot restore the missing peaks.'],
 ['复制列车与港口的环境声。保留上轨原电平，下轨将振幅翻倍并用硬削波截断超限样本，标红削波处。','Copy the location recording. Keep the upper track intact. Double the lower amplitude, hard clip samples above the limit and mark clipped regions red.'],
 ['列车|海港','Train|Harbor'],t=>tracks(t,[[tr('原始','Original'),()=>.85,mint],[tr('过载','Overload'),()=>1.7,amber]]))
 lesson('noise-gate',['噪声门','Noise Gate'],sound,
 ['低于阈值的片段会被衰减。对比人声间隙，看看下轨有哪些地方变成了平线。','A gate attenuates signals below a threshold. Look for flat sections in the pauses on the lower track.'],
 ['给旅行解说清理停顿里的空调声。门限太高也可能切掉轻声的尾字。','Gate air conditioner noise between sentences in a travel voice-over. A high threshold can also cut quiet syllables.'],
 ['用两段旁白和较弱的底噪作输入。将门限放在两种电平之间，仅在停顿时静音，显示处理前后的波形。','Use two speech phrases over a low noise floor. Set the threshold between those levels. Mute the gaps and compare input and output waveforms.'],
 ['列车|海港','Train|Harbor'],t=>{
  const voice=s=>s>.3&&s<1.6||s>2.1&&s<3.6
  tracks(t,[[tr('输入','Input'),s=>voice(s)?.92:.19,amber],[tr('输出','Output'),s=>voice(s)?.92:0,mint]])
 })
 lesson('sync-sound',['声画同步','Audio Sync'],sound,
 ['同一事件的声音和画面要在时间上对齐。这里借画面切点做标记，比较两次提示音的起点。','Sound and picture should agree on when an event happens. Use the picture cut as a cue and compare the timing of two beeps.'],
 ['剪旅行转场时，提示音晚了半秒，码头已经出现才听到响声。把波形向左移到切点。','A transition beep comes half a second after the dock appears. Slide its waveform left to the cut.'],
 ['以第 2 秒的画面切换为基准。原提示音在第 2.5 秒开始，将副本左移 12 帧，按每秒 24 帧检查起点。','Use the picture cut at 2 s as a cue. Move a copy of the beep from 2.5 s left by 12 frames at 24 fps. Check the new onset.'],
 ['列车|海港','Train|Harbor'],t=>tracks(t,[[tr('延迟','Late'),s=>+(s>=2.5&&s<2.8),amber],[tr('同步','Synced'),s=>+(s>=2&&s<2.3),mint]]))
 lesson('audio-fade',['音频淡入淡出','Audio Fades'],sound,
 ['让一段声音从安静中升起，在结束前逐渐回到静音。看下轨两端如何收窄。','Fades bring a clip up from silence and return it to silence. Notice the taper at both ends of the lower track.'],
 ['短片开头让主题曲慢慢响起，片尾给最后一个音留出消退的时间。','Ease the theme into the opening and leave space for its last note to fade at the end.'],
 ['将四秒配乐复制到下轨。首秒从零线性淡入，末秒线性淡出，中间两秒保持原电平。','Copy four seconds of music to the lower track. Fade in linearly over the first second and out over the last. Keep the middle two seconds unchanged.'],
 ['淡入|原声|原声|淡出','In|Full|Full|Out'],t=>tracks(t,[[tr('原始','Original'),()=>1,amber],[tr('淡化','Faded'),s=>Math.min(1,s,4-s),mint]]))
}
