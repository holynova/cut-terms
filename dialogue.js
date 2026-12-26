{
 const sizes=['景别','Shot sizes'], conversation=['人物对话','Dialogue']
 const c=ctx
 function rooftop(t){
  Frames.cover(c,'vista',3,1440,600,1,.5,1)
  gulls(c,t,905+70*t,134,4,.58)
 }
 function standing(t,x,size,blue=true){
  Frames.shadow(c,x,548,size*.31,11)
  Frames.sprite(c,'station',blue?1:2,x,548,size,blue?.68:.52)
  dust(c,t)
 }
 function single(t,size,blue=true){
  if(size<1.5){rooftop(t);standing(t,580,505);return}
  const zoom=1+.028*ease01(t/4)
  if(!blue)Frames.cover(c,'actors',2,1440,600,1.4*zoom,1,.2)
  else if(size>4){
   const i=t<2.28?0:t<2.42?1:t<2.87?2:3
   Frames.cover(c,'reply',i,1440,600,1.16*zoom,.43,.25)
  }else if(size===3.4)Frames.cover(c,'reply',t<.93?0:t<1.08?1:2,1440,600,zoom,.48,.16)
  else Frames.cover(c,'actors',1,1440,600,zoom,.55,.03)
  dust(c,t)
 }
 function pair(t,reverse=false,size=2.2){
  if(size<1.5){rooftop(t);standing(t,401,440);standing(t,1040,498,false);return}
  c.save()
  if(reverse){c.translate(1440,0);c.scale(-1,1)}
  Frames.cover(c,'actors',0,1440,600,size>3?1.12:1,.5,.19)
  c.restore()
  // Draw the eye to the current speaker, without moving either actor across the axis.
  if(active.id==='two-shot'){
   const g=c.createLinearGradient(0,0,1440,0)
   const u=ease01((t-1.78)/.44)
   g.addColorStop(0,'rgba(19,19,37,'+.34*u+')')
   g.addColorStop(.5,'rgba(19,19,37,0)')
   g.addColorStop(1,'rgba(19,19,37,'+.34*(1-u)+')')
   c.fillStyle=g;c.fillRect(0,0,1440,600)
  }
  dust(c,t)
 }
 lesson('extreme-wide',['远景','Extreme Wide Shot'],sizes,
 ["把大片环境装进画框，人物小到只剩一道轮廓。看画面时先注意城市占了多少空间，再去找那个小小的身影。","The environment takes over almost the entire frame, shrinking the person into a tiny silhouette. Notice how much room the city claims before your eyes even find that small figure."],
 ["拍旅行开场或游戏过场时，先亮出黄昏下的整座城市，观众扫视天际线后，才会慢慢发现天台边等人的女孩。","In a travel vlog opener or a game cutscene, showing the whole dusk skyline first lets viewers take in the setting before spotting the girl waiting on the roof."],
 ["架好固定机位拍摄黄昏城市与落日，让女孩站在画面左侧三分线上，全身高度控制在画面五分之一左右，天空里安排飞鸟横穿而过。","Keep the camera locked off on the sunset city skyline. Position the girl along the left third so her full height takes up roughly one fifth of the frame, with birds gliding across the sky."],
 ['城市天台','Rooftop'],t=>{
   rooftop(t);standing(t,480,107)
 })
 lesson('full-shot',['全景','Full Shot'],sizes,
 ["把人从头顶到鞋底完整装进画框，站姿、动作和周围空间都能同时看清。留意上下边缘，头顶和脚底都没有被切掉。","The whole body fits inside the frame from head to toe, showing posture, movement, and nearby space together. Check the top and bottom edges to see how both the head and shoes stay uncut."],
 ["拍朋友在天台挥手打招呼，或者展示游戏角色待机站姿时，用全景能同时交代穿搭、体态和脚下所处的位置。","When filming a friend waving hello on a roof or previewing a game character's idle stance, a full shot displays their outfit, posture, and footing all at once."],
 ["用全身景别拍摄女孩侧身说话，头顶上方与脚底下方各留出少量余量，当她抬手比画时确保整只手都留在画框内。","Frame the girl speaking in full-body profile, leaving a thin margin above her head and beneath her shoes so her raised gesturing hand stays completely inside the shot."],
 ['全身','Head to toe'],t=>single(t,1.14,true,{talk:true}))
 lesson('medium-shot',['中景','Medium Shot'],sizes,
 ["画面大致切在人物腰部附近，脸上的神态和上半身动作都能兼顾。多留意她说话时挥手的区域，距离看着很自然。","The shot crops right around the waist so facial expressions and upper-body gestures read equally well. Watch the space around her hands as she talks, which keeps the framing comfortable and natural."],
 ["拍朋友聊旅途见闻，或者做游戏里的站桩对话时，留出腰部以上的空间，就能把她比画路线的小动作一起收进去。","While filming a friend share travel stories or staging a standing NPC chat in a game, framing from the waist up leaves enough room to capture her hands tracing out the route."],
 ["从腰部以上取景，把说话的人放在画面左侧并朝向右侧，完整记录她讲述过程中的手势动作和自然停顿。","Shoot from the waist up with the speaker positioned on the left side facing right, capturing her hand gestures and natural pauses as she speaks."],
 ['腰部以上','Waist up'],t=>single(t,2.18,true,{talk:true}))
 lesson('medium-close',['近景','Medium Close-Up'],sizes,
 ["镜头进一步收紧到胸口上方，观众的视线会自然落在肩颈和脸部神情上。注意脸前留出的空隙，能让人物看起来更舒展。","Tightening the frame above the chest draws attention straight to the shoulders, neck, and facial cues. Notice the breathing room left in front of her face so the shot never feels cramped."],
 ["录人物访谈或剧情对话时，受访者刚听完提问，微微抬起下巴准备作答，这种细微的起势在近景里一眼就能捕捉到。","In an interview or story dialogue, when someone takes in a question and tilts her chin slightly before replying, a medium close-up picks up that subtle beat right away."],
 ["构图定在胸口以上的采访近景，在人物视线前方留出适当空白，让她先静听一秒钟，随后再开口说话。","Frame a chest-up interview shot with extra space in front of the speaker's gaze. Have her listen quietly for one second before she begins speaking."],
 ['倾听|回答|回答|回答','Listen|Reply|Reply|Reply'],t=>single(t,3.14,true,{talk:t>=1,look:.25*Math.sin(t*2)}))
 lesson('close-up',['特写','Close-Up'],sizes,
 ["让整张脸几乎填满画框，哪怕是极轻的表情波动都能直接传递心境。盯着眉眼和嘴角看，情绪转折全写在那里。","Filling almost the entire frame with the face lets even the smallest shift in expression carry emotional weight. Keep your eyes on the brows and mouth corners where the change in mood plays out."],
 ["拍朋友得知喜讯，或是游戏角色过关后的瞬间，不需要任何台词，光看眉毛轻轻扬起、嘴角慢慢弯起，观众就懂了。","When a friend hears great news or a game character clears a tough moment, you need no dialogue at all as lifted brows and a slow smile tell viewers everything."],
 ["拍摄人物面部特写，确保双眼和嘴角都清晰入画，前两秒维持平静神情，后两秒让笑容逐渐展开。","Shoot a tight facial close-up with both eyes and the mouth clearly in focus. Keep her expression neutral for the first two seconds, then let a smile form over the next two seconds."],
 ['平静|微笑','Neutral|Smile'],t=>single(t,4.65,true,{smile:Math.min(1,Math.max(0,t-2)*2)}))
 lesson('extreme-close',['大特写','Extreme Close-Up'],sizes,
 ["把画框缩到单只眼睛之类的局部，用一处极小的细节直接推进剧情。盯着瞳孔的转动和眨眼频率，张力马上就出来了。","Cropping down to a single feature like an eye puts the whole story beat onto one tiny detail. Watch the quick shift of the pupil and the timing of a blink to feel the tension right away."],
 ["在短片或叙事游戏里，角色等消息时一言不发，只给眼睛一个大特写，眼珠一偏加上轻轻眨眼，心里的不安就露出来了。","In a short film or narrative game where a character waits silently for news, isolating just one eye lets a sideways glance and a subtle blink give away her unease."],
 ["将镜头推近到只容纳一只眼睛和眉毛，保持机位与构图固定，让眼珠自然转向右侧并保留正常眨眼。","Tighten the shot down to a single eye and eyebrow with a locked composition, letting the pupil glance toward the right while keeping natural blinks."],
 ['眼部细节','Eye detail'],t=>{
   const u=t%2
   Frames.cover(c,'reply',u>1.02&&u<1.17?1:u>1.17?2:0,1440,600,3.04,.53,.27)
   dust(c,t)
 })
 lesson('two-shot',['双人镜头','Two-Shot'],conversation,
 ["把两个人同时留在同一画框里，不用来回切镜就能呈现互动。看画面时可以自由扫视两边，同时留意说话者和听众的状态。","Framing both characters together shows their interaction without cutting back and forth. Your eyes are free to move across the screen and read both the speaker and the listener at the same time."],
 ["拍天台重逢或双人对手戏时，蓝衣女孩先开口，红衣朋友马上接话，同框画面让两人之间的距离感和互动节奏都很清楚。","During a rooftop reunion or any two-character exchange, keeping both friends in one frame as the girl in blue speaks and her friend in red replies makes their spacing and timing immediately clear."],
 ["用单个固定双人镜头拍完两人轮流对话，蓝衣人物安排在画面左侧，红衣人物安排在右侧，两人之间留出交流呼吸的空间。","Stay on one locked two-shot as both characters take turns talking, placing the person in blue on the left and the person in red on the right with room between them."],
 ['蓝衣说|红衣答','Blue|Red'],t=>pair(t))
 lesson('axis',['180 度规则','180-Degree Rule'],conversation,
 ["在两个角色之间划一条看不见的连线，所有机位都守在这条线的同一侧。切换景别时核对站位，两人的左右方向始终一致。","Draw an invisible line between two characters and keep every camera on the same side of it. When the shot cuts closer, check their spots on screen to see how their left-right order stays steady."],
 ["剪辑对话戏或编排游戏过场时，从双人全身切进近景，蓝衣女孩还在左边往右看，红衣朋友也保持在右边回望，空间关系一眼就稳。","When editing a conversation or setting up game cutscene cameras, cutting from a full shot to a closer view keeps the girl in blue looking right from the left while her friend in red faces back from the right, so the space stays anchored."],
 ["前两秒拍摄双人全景，两秒节点从轴线同一侧切入双人近景，确保切换前后两人的左右银幕位置完全不变。","Hold a two-person full shot for the first two seconds, then cut at the two-second mark to a tighter two-shot from the same side of the axis while preserving both characters' left-and-right screen positions."],
 ['全景|同侧','Full|Same side'],t=>pair(t,false,t<2?1.12:3.1))
 lesson('cross-axis',['越轴','Crossing the Line'],conversation,
 ["机位一旦跨过两人连线跳到对面，画面里的左右站位和朝向就会立刻对调。盯着切镜那一瞬，你会觉得空间突然翻转了。","Moving the camera across the invisible line between two characters instantly flips their screen positions and facing directions. Watch the exact cut to feel how jarring that sudden spatial reversal can be."],
 ["新手拍双人聊天常踩这个坑，演到第二秒时，两位角色一步没动，蓝衣女孩却凭空从左侧跳到了右侧，观众很容易一下看懵。","It is a classic beginner slip when filming a chat. At the two-second mark, neither character takes a step, yet the girl in blue jumps from left to right and momentarily throws viewers off."],
 ["开场拍摄蓝衣在左、红衣在右的双人镜头，到第二秒时维持相同景别直接切到轴线对面，让蓝衣落到画面右侧。","Start with a two-shot placing blue on the left and red on the right. At two seconds, keep the exact same shot size and cut straight to the opposite side of the axis so blue lands on the right."],
 ['蓝左红右|红左蓝右','Blue left|Red left'],t=>pair(t,t>=2))
 lesson('reverse-shot',['正反打','Shot / Reverse Shot'],conversation,
 ["在对话双方之间来回切换单人镜头，并让两人的目光一左一右对上。留意切镜时眼睛所在的高度，平齐才像在面对面聊天。","Cutting back and forth between two solo angles lets opposite eyelines connect across the edit. Watch where each person's eyes sit vertically, since matching eye height sells the feeling of a face-to-face talk."],
 ["电影里的问答戏和 RPG 里的剧情对话最常用这招，先看女孩朝右侧抛出问题，下一镜切给朋友朝左侧接话，节奏干净利落。","A staple of film interviews and RPG dialogue scenes, this cut shows the girl looking right to ask her question before flipping to her friend looking left to answer, keeping the back-and-forth crisp."],
 ["用两个景别一致的胸部以上镜头拍摄问答对话，在两秒处切给回应的一方，确保两人视线处于同一水平高度且朝向相反。","Film the Q&A with two matching chest-up shots, cutting to the answering character at the two-second mark while keeping both eyelines level and pointed in opposite directions."],
 ['正打|反打','Shot|Reverse'],t=>single(t,3.1,t<2,{talk:true}))
 lesson('over-shoulder',['过肩镜头','Over-the-Shoulder Shot'],conversation,
 ["把镜头架在一位角色的肩后去拍对面的人，前景里的肩膀能稳住两人的空间联系。留意左侧入画的肩背，画面立刻有了前后层次。","Shooting past one character's shoulder toward the other anchors both people in the same physical space. Notice how the shoulder tucked along the left edge adds instant depth between foreground and subject."],
 ["拍双人交谈或设计第三人称游戏对话视角时，镜头贴在蓝衣女孩身后，观众就像站在她肩旁看着红衣朋友回答，代入感很强。","In a film exchange or a third-person game dialogue, placing the camera just behind the girl in blue lets viewers look past her shoulder as her friend in red responds, pulling them right into the scene."],
 ["将机位设在蓝衣女孩身后拍摄红衣朋友，左侧保留蓝衣的后脑与肩膀作为前景，右侧完整清晰地露出说话人的正脸。","Position the camera behind the girl in blue to film her friend in red, framing the back of the blue-clad girl's head and shoulder in the left foreground while keeping the speaker's full face clear on the right."],
 ['过肩对话','Reply'],t=>{
   Frames.cover(c,'actors',2,1440,600,1+.052*ease01(t/4),.66,.07)
   dust(c,t)
 })
 lesson('eyeline',['视线匹配','Eyeline Match'],conversation,
 ["先拍人物望向画外，再切出她注视的对象，观众自然会把两镜连在一起。看她抬头偏往哪一侧，下一镜给出的正是那个方向。","Show a character looking offscreen and then cut to whatever sits in that direction, and viewers automatically link the two shots. Track the upward tilt of her gaze to see how the next angle answers it."],
 ["拍日常短片或游戏里引导玩家发现目标时，女孩先抬头望向右上方，下个镜头马上出现飞过夕阳的鸟群，谁都明白她在看什么。","Great for travel clips or guiding a player's eyes toward a landmark, this cut shows the girl glancing up and right before revealing birds crossing the sunset, making it obvious what caught her attention."],
 ["开场用近景拍女孩抬头望向右上方，在两秒处切至仰拍天空的镜头，让一群飞鸟从夕阳前掠过。","Open on a chest-up shot of the girl lifting her gaze up and right, then cut at two seconds to an upward view of the sky as a flock of birds passes across the setting sun."],
 ['抬头|所见','Look|View'],t=>{
   if(t<2)return single(t,3.4,true,{look:Math.min(1,t)})
   Frames.cover(c,'vista',1,1440,600,1.4,.45,0)
   gulls(c,t,834+(t-2)*224,405-(t-2)*112,5,1.65)
 })
 lesson('reaction',['反应镜头','Reaction Shot'],conversation,
 ["把画面从说话者切给听的那个人，靠对方的神态来呈现刚才那句话的分量。留意切镜后那拍安静的停顿，情绪变化全在脸上。","Cutting from the speaker to the listener reveals how the message actually lands. Watch the brief quiet beat right after the cut, where her face says far more than an immediate reply would."],
 ["剪辑剧情反转或双人聊天视频时，朋友刚说完好消息，女孩半句没回，只是扬起眉毛露出一笑，开心劲儿比台词更有说服力。","When editing a story beat or a casual chat video, cutting to the girl as her friend shares good news lets her silent eyebrow lift and smile land the joy harder than a spoken reply."],
 ["先拍摄红衣朋友说话两秒钟，随后切入蓝衣女孩的面部特写，完整保留她短暂的沉默停顿以及接着展开的微笑。","Film the friend in red talking for two seconds, then cut to a facial close-up of the girl in blue, holding through her brief silent beat and the smile that follows."],
 ['说话人|听者','Speaker|Listener'],t=>t<2?single(t,2.9,false,{talk:true}):single(t,4.5,true,{smile:Math.min(1,Math.max(0,t-2.4)*2.5)}))
}
