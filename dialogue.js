{
 const sizes=['景别','Shot sizes'], conversation=['人物对话','Dialogue']
 const c=ctx, ink='#24213d', light='#fff5b8'
 const fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 function oval(color,x,y,w,h){
   c.beginPath()
   c.ellipse(x,y,w,h,0,0,Math.PI*2)
   c.fillStyle=color
   c.fill()
 }
 function paint(color,d){
   c.fillStyle=color
   c.fill(new Path2D(d))
 }
 function stroke(color,w,d){
   c.strokeStyle=color
   c.lineWidth=w
   c.stroke(new Path2D(d))
 }
 function sky(t,deck=460){
   const gradient=c.createLinearGradient(0,0,0,deck)
   ;['#585498','#d681ac','#ffac82','#ffdc92'].forEach((color,i)=>gradient.addColorStop(i/3,color))
   fill(gradient,0,0,1440,600)
   const halo=c.createRadialGradient(1020,deck-211,0,1020,deck-211,305)
   halo.addColorStop(0,'#fff999bb')
   halo.addColorStop(1,'#ff704000')
   fill(halo,0,0,1440,600)
   oval(light,1020,deck-211,92,92)
   for(let i=1;i<45;i++){
     const x=(i*487+t*8)%1660-220,y=deck-424+(i*293)%272
     fill('#ffdca762',x,y,48+i*3,3+i%4)
     fill('#fff0b840',x+31,y+6,42+i,5)
   }
   for(let layer=0;layer<3;layer++){
     const width=37+layer*28,color=['#bd6885','#714d7d','#433a68'][layer]
     for(let i=0;i<1440/width;i++){
       const x=i*width,y=deck-90+layer*33-(Math.sin(i*5.5+layer*28)+1)*50
       fill(color,x,y,width-2,deck-y)
       fill(color,x+12,y-11,18,11)
       if(i%3===0)fill(color,x+18,y-51,2,51)
       fill('#ffab86',x,y,width-2,2)
       for(let j=6;j<width-6;j+=13)for(let k=y+11;k<deck;k+=15){
         if(Math.cos(j*3+k*i)>0)fill('#ffca86aa',x+j,k,7,5)
       }
     }
   }
   fill('#362949',0,deck,1440,150)
   fill('#f49686',0,deck,1440,4)
   fill(ink,0,deck-74,1440,8)
   for(let i=18;i<1440;i+=85)fill(ink,i,deck-70,5,70)
   for(let i=0;i<14;i++)fill('#684469',0,deck+20+i*26,1440,2)
 }
 function bird(x,y,t,s){
   c.save()
   c.translate(x,y)
   c.scale(s,s)
   c.rotate(-.22)
   const wing=20*Math.sin(t*8)
   paint(ink,'M-17 7 Q0 -6 10 -2 L16 0 Q9 0 5 4Z')
   paint(ink,'M-4 2 Q-3 '+wing+' -23 '+(wing-5)+' Q-9 '+(wing-3)+' 4 1Z')
   c.restore()
 }
 function person(t,x,y,s,blue=true,{talk=false,look=0,smile=0,reverse=false}={}){
   const skin=blue?'#ffb783':'#df8762',shade=blue?'#d67862':'#ae5352'
   const coat=blue?'#237c98':'#e45034',dark=blue?'#264b77':'#aa3846'
   const hair=blue?ink:'#482339',breath=Math.sin(t*4)*1.2
   c.save()
   c.translate(x,y)
   c.scale((blue!==reverse?1:-1)*s,s)
   c.lineJoin=c.lineCap='round'
   paint('#353257','M-37 165 L36 165 47 365 14 365 -8 237 -25 366 -59 366Z')
   paint(ink,'M-39 168 L17 176 -4 236 -26 365 -61 365Z')
   for(const foot of [-60,13]){
     c.save();c.translate(foot,360)
     paint(ink,'M0 0 H33 L53 12 Q59 20 53 21 H-2Z')
     fill('#efbe8d',-2,17,58,4)
     c.restore()
   }
   c.translate(0,breath)
   paint(coat,'M-39 42 Q-58 55 -53 93 L-47 201 48 197 38 126 Q51 70 10 48Z')
   paint(dark,'M-41 76 L11 77 25 199 -47 201Z')
   paint(shade,'M-25 13 L12 20 14 61 -33 63Z')
   paint('#ffbd69','M-31 44 L15 56 20 73 -32 63Z')
   fill('#ffb764',31,90,3,98)
   paint(coat,'M-53 86 Q-87 51 -47 35 L18 55 33 77Z')
   stroke('#ffb664',3,'M-50 36 L17 56 32 77')
   const wave=talk?.5-.5*Math.cos(Math.PI*t):0
   c.save()
   c.translate(-26,75)
   c.rotate(-wave*.68)
   stroke(dark,40,'M0 0 L-2 64 27 102')
   stroke(coat,30,'M-2 1 L-4 65 28 100')
   stroke(skin,16,'M32 106 L41 117')
   for(let i=0;i<4;i++)stroke(skin,4,'M39 115 L'+(47+i*2)+' '+(126-i*3))
   c.restore()
   c.save()
   c.rotate(-look*.21+Math.sin(t*4)*.018+smile*.055)
   if(blue){
     oval(hair,-48,-37,31,33)
     paint(hair,'M-42 -29 Q-84 11 -66 82 Q-42 68 -27 1Z')
     stroke('#d85c4c',5,'M-54 -45 L-40 -21')
   }
   paint(skin,'M-39 -18 Q-37 -68 22 -49 Q43 -42 40 -9 L38 -4 50 9 41 12 Q41 19 39 21 L39 31 Q36 46 13 40 L-22 23Z')
   paint(shade,'M-26 -27 L4 -39 Q-7 5 -5 18 L14 40 -25 26Z')
   paint(hair,blue?'M-40 22 C-83 -32 -32 -83 14 -62 Q57 -53 43 -22 L27 -34 32 -19 12 -34 Q9 -8 -12 7 L-13 34 -26 9Z':'M-46 20 L-54 -7 -65 -9 -54 -25 -65 -30 Q-36 -64 -8 -59 L-16 -70 17 -60 10 -69 Q57 -64 55 -35 L36 -26 40 -18 13 -24 -12 -7 -13 14 -32 9 -36 30Z')
   stroke('#a35269',3,'M-39 -37 Q-19 -60 11 -51')
   stroke('#ffcf84',2,'M0 -62 Q35 -61 45 -45')
   oval(skin,-18,8,10,12)
   stroke(shade,2,'M-23 8 Q-20 -1 -14 7 L-19 11')
   if(blue)oval('#ffdf7d',-19,21,4,5)
   const blink=Math.max(.03,Math.min(1,Math.abs((t+(blue?0:.72))%2-1.1)*12))
   c.save()
   c.translate(23,-2)
   c.scale(1,blink)
   const eye=new Path2D('M-12 1 Q0 -10 11 -3 Q7 8 -12 1')
   c.fillStyle='#fff5d4';c.fill(eye)
   c.save();c.clip(eye)
   const gaze=4+look*2+Math.sin(t*3)*1.1
   oval(ink,gaze,0,5,7)
   oval('#95524c',gaze,3,3,2)
   oval('#fff',gaze+2,-2,1.5,1.5)
   c.restore()
   stroke(ink,2,'M-14 0 Q0 -10 11 -3')
   c.restore()
   c.save();c.translate(0,-smile*4)
   stroke(hair,3,'M9 -13 Q21 -19 33 -14')
   c.restore()
   stroke(shade,1.5,'M40 12 L36 11')
   if(talk)oval('#882f45',34,22,6,1+Math.abs(Math.sin(t*12))*3)
   stroke('#94364c',1.6,'M26 '+(22-smile*6)+' Q33 23 40 21')
   stroke(light,1,'M39 -4 L50 9 41 12')
   c.restore()
   c.restore()
 }
 function single(t,scale,blue=true,options={}){
   sky(t)
   person(t,blue?536:904,40+scale*70,scale,blue,options)
 }
 function pair(t,reverse=false,scale=2.2){
   sky(t)
   for(const blue of [true,false]){
     person(t,blue!==reverse?385:1055,54+scale*70,scale,blue,{talk:blue===(t<2),reverse})
   }
 }
 lesson('extreme-wide',['远景','Extreme Wide Shot'],sizes,
 ['环境占据大部分画面，人物只留下小小的轮廓。','The setting dominates the frame. The person reads as a small silhouette.'],
 ['旅行片先交代傍晚的城市，再让观众发现天台上等人的女孩。','Open a travel film on the evening skyline. Let viewers discover the girl waiting on the roof.'],
 ['固定机位拍落日与城市。女孩全身高度约占画面五分之一，站在左侧三分线，让飞鸟穿过天空。','Lock off on a city at sunset. Place the girl on the left third at one fifth of frame height and let birds fly past.'],
 ['城市天台','Rooftop'],t=>{
   sky(t)
   person(t,480,381,.27,true,{look:1})
   for(let i=0;i<6;i++)bird(120+i*83+t*180,160+Math.sin(i*4)*50-t*18,t+i,.65)
 })
 lesson('full-shot',['全景','Full Shot'],sizes,
 ['人物从头到脚完整入画，手势、站姿和周围空间都看得见。','Frame the person from head to toe so gestures, posture and surroundings remain visible.'],
 ['朋友在天台打招呼，鞋底和头顶都留在画内。','A friend greets someone on a roof. Both shoes and the top of the head stay in frame.'],
 ['拍女孩侧身说话的全身镜头。头顶和脚下各留少量空间，手抬起时保持完整。','Show the speaker in full profile with room above the head and below the shoes. Keep the hand in frame as she gestures.'],
 ['全身','Head to toe'],t=>single(t,1.14,true,{talk:true}))
 lesson('medium-shot',['中景','Medium Shot'],sizes,
 ['人物约从腰部以上入画，能同时看清表情和上身动作。','A waist-up frame shows both expression and upper-body movement.'],
 ['拍朋友讲旅行趣事，保留她比画路线的手。','Film a friend telling a travel story. Leave room for her hands as she traces the route.'],
 ['从腰部取景，让说话者位于左侧，面向右方。保留讲述时的手势与停顿。','Frame the speaker from the waist up on the left, facing right. Hold on the gestures and pauses.'],
 ['腰部以上','Waist up'],t=>single(t,2.18,true,{talk:true}))
 lesson('medium-close',['近景','Medium Close-Up'],sizes,
 ['画面收至胸口以上，肩颈和面部表情成为重点。','A chest-up frame emphasizes the face while retaining the shoulders.'],
 ['采访中受访者听到问题，稍稍抬头再回答。','An interview guest lifts her chin before answering.'],
 ['拍胸口以上的采访近景，给视线前方留白。先听一秒，再让人物开口。','Compose a chest-up interview shot with space in front of the eyes. Let the guest listen for one second before speaking.'],
 ['倾听|回答|回答|回答','Listen|Reply|Reply|Reply'],t=>single(t,3.14,true,{talk:t>=1,look:.25*Math.sin(t*2)}))
 lesson('close-up',['特写','Close-Up'],sizes,
 ['让面部占据画面主体，细小的表情变化也能传递情绪。','The face fills the frame so a small change in expression can carry the scene.'],
 ['朋友听见好消息，眉毛抬起，嘴角慢慢上扬。','A friend hears good news. Her eyebrows lift and her mouth curls into a smile.'],
 ['拍面部特写，保持眼睛和嘴角清晰。前两秒平静，后两秒逐渐微笑。','Fill the frame with the face. Keep eyes and mouth visible. Hold neutral for two seconds, then let a smile develop.'],
 ['平静|微笑','Neutral|Smile'],t=>single(t,4.65,true,{smile:Math.min(1,Math.max(0,t-2)*2)}))
 lesson('extreme-close',['大特写','Extreme Close-Up'],sizes,
 ['只取眼睛等局部，让一个细节承担叙事。','Isolate a detail such as an eye so it becomes the focus of the story.'],
 ['角色等消息时，眨眼和眼神移动暴露了她的不安。','A nervous glance and a blink betray the tension of waiting for news.'],
 ['把画面收紧到一只眼睛和眉毛。固定构图，让眼珠偏向右侧，保留自然眨眼。','Isolate one eye and brow in a fixed composition. Let the gaze shift right and retain natural blinks.'],
 ['眼部细节','Eye detail'],t=>{
   sky(t)
   person(t,60,370,24,true,{look:.18*Math.sin(t*2)})
 })
 lesson('two-shot',['双人镜头','Two-Shot'],conversation,
 ['让两个人同时入画。观众可以自行观察谁在说话，谁在倾听。','Keep both people in view so viewers can watch the speaker and listener together.'],
 ['天台重逢，蓝衣女孩先开口，红衣朋友随后回应。','Two friends reunite on a roof. Blue speaks first and red replies.'],
 ['用一个固定双人镜头拍两人轮流说话。蓝衣在左，红衣在右，中间留出交流空间。','Hold a single two-shot through both lines. Place blue on the left and red on the right with space between them.'],
 ['蓝衣说|红衣答','Blue|Red'],t=>pair(t))
 lesson('axis',['180 度规则','180-Degree Rule'],conversation,
 ['把两人连线想象成轴线。机位留在同一侧，换景别后左右关系依然清楚。','Imagine a line between the actors. Keep the cameras on one side to preserve left and right when cutting closer.'],
 ['从两人全身切近，蓝衣始终在左看右，红衣始终在右看左。','Cut closer while blue keeps looking right from the left and red looks left from the right.'],
 ['前两秒拍双人全景，后两秒从轴线同一侧切到双人近景。核对两人的左右位置。','Start on a two-person full shot. At two seconds cut to a tighter two-shot from the same side of the line. Preserve screen positions.'],
 ['全景|同侧','Full|Same side'],t=>pair(t,false,t<2?1.12:3.1))
 lesson('cross-axis',['越轴','Crossing the Line'],conversation,
 ['机位切到人物连线另一侧，左右位置和面朝方向会反转。突然越轴容易让观众误判位置。','Cutting across the line reverses screen positions and facing directions. An abrupt switch can confuse viewers.'],
 ['留意第二秒，蓝衣女孩突然从左边换到右边，两人并没有走动。','At two seconds blue appears on the right even though neither actor has moved.'],
 ['先拍蓝衣在左的双人镜头。第二秒直接切至轴线另一侧，保持相同景别，让蓝衣出现在右侧。','Begin with blue on the left. At two seconds cut directly across the axis at the same shot size so blue appears on the right.'],
 ['蓝左红右|红左蓝右','Blue left|Red left'],t=>pair(t,t>=2))
 lesson('reverse-shot',['正反打','Shot / Reverse Shot'],conversation,
 ['交替拍摄对话双方，通常让两人的视线朝向相反。','Alternate between the two sides of a conversation, usually with opposing screen eyelines.'],
 ['女孩望向右侧发问，切到朋友望向左侧作答。','The girl looks right to ask a question. Cut to her friend looking left to answer.'],
 ['用两个同景别的胸部以上镜头拍问答。两秒处切换说话人，保持视线高度一致、方向相反。','Use two matching chest-up angles. Cut to the respondent at two seconds, keeping the eyes level and the looks opposed.'],
 ['正打|反打','Shot|Reverse'],t=>single(t,3.1,t<2,{talk:true}))
 lesson('over-shoulder',['过肩镜头','Over-the-Shoulder Shot'],conversation,
 ['越过前景人物的肩膀拍对方，保留两人的空间联系。','Frame one person past the other person’s shoulder to show their spatial relationship.'],
 ['观众像站在蓝衣女孩身后，听朋友回答。','Viewers watch the reply from just behind the girl in blue.'],
 ['从蓝衣女孩身后拍红衣朋友。左侧用肩膀和后脑作前景，右侧保留说话人的完整面部。','Shoot past the blue jacket toward the friend in red. Keep the back of the head and shoulder on the left and the speaker’s face clear on the right.'],
 ['过肩对话','Reply'],t=>{
   single(t,3,false,{talk:true})
   c.save()
   c.translate(Math.sin(t*3)*7,0)
   paint('#182442','M-20 -10 H315 Q414 102 296 290 L271 346 Q523 373 635 620 H-20Z')
   paint('#24516a','M-20 353 Q164 312 301 338 Q535 366 605 620 H-20Z')
   paint(ink,'M0 0 H295 Q384 132 280 276 Q227 299 291 488 L0 419Z')
   stroke('#774661',8,'M300 345 Q548 398 607 602')
   c.restore()
 })
 lesson('eyeline',['视线匹配','Eyeline Match'],conversation,
 ['先拍人物朝画外看，再切到视线所指的对象，观众会把两个镜头联系起来。','Show a character looking offscreen and cut to the object of that look. Viewers connect the two shots.'],
 ['女孩抬头看向右上方，下一镜出现掠过落日的鸟。','The girl looks up and right. The next shot reveals birds passing the setting sun.'],
 ['先用近景拍女孩向右上方抬头。两秒处切到仰望天空的镜头，让鸟群飞过夕阳。','Start chest-up as she looks up and right. At two seconds cut to the sky and reveal birds crossing the sunset.'],
 ['抬头|所见','Look|View'],t=>{
   if(t<2)return single(t,3.4,true,{look:Math.min(1,t)})
   sky(t,645)
   for(let i=0;i<5;i++)bird(230+i*172+(t-2)*290,400-i*28-(t-2)*112,t+i,2.3)
 })
 lesson('reaction',['反应镜头','Reaction Shot'],conversation,
 ['切到听者，让观众看到刚才的话造成了什么影响。','Cut to the listener to show the effect of what was said.'],
 ['朋友宣布好消息，女孩没有回答，只是抬眉一笑。','A friend shares good news. The girl raises her eyebrows and smiles without replying.'],
 ['先拍红衣朋友说话两秒，再切到蓝衣女孩的面部特写。保留她短暂的沉默和随后的微笑。','Show the friend in red speaking for two seconds. Cut to a close-up of the listener in blue. Hold through a quiet beat and her smile.'],
 ['说话人|听者','Speaker|Listener'],t=>t<2?single(t,2.9,false,{talk:true}):single(t,4.5,true,{smile:Math.min(1,Math.max(0,t-2.4)*2.5)}))
}
