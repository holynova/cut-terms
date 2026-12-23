{
 const optics=['镜头与曝光','Lens & exposure'], light=['布光与色彩','Lighting & color']
 let c=ctx
 const ivory='#fff7d8', ink='#172c35'
 const circle=(color,x,y,r,h=r)=>{
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,h,0,0,Math.PI*2);c.fill()
 }
 function path(color,d){
  c.fillStyle=color;c.fill(new Path2D(d))
 }
 function rect(color,x,y,w,h){
  c.fillStyle=color;c.fillRect(x,y,w,h)
 }
 function gradient(x,y,X,Y,...colors){
  const g=c.createLinearGradient(x,y,X,Y)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
 }
 function glow(x,y,r,...colors){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
 }
 function studio(t,bokeh){
  rect(gradient(0,0,720,190,'#173d58','#50837d','#ffd399'),-60,-60,840,400)
  for(let i=0;i<9;i++){
   const x=18+86*i,y=32+34*Math.sin(i*.8+t*.38)
   const r=4+bokeh*(13+6*(i%3))
   circle('#fff3c13d',x,y,r+1)
   circle('#fff7cb99',x,y,r)
  }
  rect(gradient(0,214,0,300,'#efae67','#ffcfa0','#d98866'),-50,214,820,150)
  path('#ad50482d','M0 222L371 214H445L150 300H0ZM493 214H564L422 300H230Z')
  circle('#6d35484f',570,228,91,10)
  for(const [x,y] of [[465,85],[506,52],[546,100],[589,60],[610,117]]){
   c.save();c.translate(x,y)
   path('#284f42','M-2 0L2 0L'+(540-x)+' '+(171-y)+'Z')
   path('#226751','M0 35Q-17 3 -45 16Q-34 40 0 35')
   path('#437853','M0 40Q6 18 33 25Q26 44 0 40')
   for(let j=0;j<11;j++){
    c.rotate(Math.PI*2/11);circle(j%2?ivory:'#ffe6b1',0,-13,6,13)
   }
   circle('#dc7831',0,0,10);circle('#ffbf27',-1,-2,8)
   c.restore()
  }
  path(gradient(483,0,590,0,'#56698b','#1c4c76','#102c50'),'M514 139H558Q551 155 570 168Q598 188 570 227Q544 235 506 227Q470 193 502 167Q519 154 514 139')
  for(let y=180;y<=212;y+=12)path('#efb56e','M494 '+y+'q43 14 86 0v4q-43 14 -86 0Z')
  rect('#efb56e',512,138,48,5)
 }
 function bottle(key,fill,rim,soft,silhouette){
  c.save()
  c.filter='blur('+(1+12*soft)+'px)'
  circle('rgba(63,30,45,'+(.14+.34*key)+')',298,260,122+52*key,14)
  c.restore()
  const body='M206 116Q209 100 242 100H278Q311 100 314 116L322 244Q322 267 298 267H222Q198 267 198 244Z'
  path(ink,body)
  rect(ink,237,74,46,36);rect(ink,229,50,62,34)
  if(silhouette)return
  rect(gradient(229,0,291,0,'#664235','#ffc763','#fff3b1','#b37235','#53312b'),229,50,62,34)
  for(let i=232;i<290;i+=4)rect('#4027285c',i,52,1,30)
  rect('#c99252',240,84,40,13)
  path(gradient(198,0,321,0,'#6d241f','#ed7828','#ffa332','#dc511c','#682020'),body)
  path('#ffce6899','M202 141L316 141L317 149H201ZM203 246Q206 260 221 260H307L301 264H217Q204 263 203 246')
  path('#ffffff83','M209 118Q211 107 232 108L226 113Q218 116 218 130L212 232H206Z')
  rect(ivory,219,151,82,77)
  rect('#e3ad66',222,154,76,71);rect('#fff4d6',223,155,74,69)
  path('#317462','M260 181Q234 177 244 162Q257 165 260 181Q259 162 277 164Q276 178 260 181')
  c.fillStyle=ink;c.textAlign='center';c.font='bold 16px Georgia';c.fillText('CITRA',260,201)
  c.font='9px Georgia';c.fillText('N° 07',260,217)
  c.save()
  const mask=new Path2D(body)
  mask.rect(237,74,46,36);mask.rect(229,50,62,34);c.clip(mask)
  const shadow=gradient(192,0,330,0,'rgba(11,18,38,'+(.76*(1-key))+')','rgba(15,18,40,'+(.5*(1-key))+')','rgba(11,15,30,'+(.8-.7*fill)+')')
  rect(shadow,190,48,140,224)
  if(rim){
   c.globalAlpha=rim
   c.lineWidth=7;c.strokeStyle='#fff6a8';c.shadowBlur=14;c.shadowColor='#ffef86';c.stroke(new Path2D(body))
  }
  c.restore()
 }
 function orange(){
  circle('#763d3450',390,263,57,9)
  circle(glow(350,216,63,'#ffe077','#ff9c1a','#dd4819','#792423'),371,234,37)
  path('#18574f','M370 199Q391 171 421 188Q411 208 370 199')
  path('#447e50','M368 198Q354 182 341 193Q355 206 368 198')
  for(let i=0;i<45;i++)circle('#ffef983d',371+Math.sin(7*i)*25,235+Math.cos(i*3)*22,1)
 }
 function butterfly(t){
  c.save()
  const x=391+192*Math.sin(t*3),y=108+34*Math.sin(t*6)
  c.translate(x,y);c.rotate(.32*Math.sin(t*6));c.scale(.74+.25*Math.cos(t*14),1)
  for(let i=0;i<2;i++){
   c.scale(-1,1)
   path(ink,'M0 2Q-28 -25 -30 -10Q-29 1 -13 5Q-25 14 -15 19Q-2 18 0 2')
   path('#ffc53d','M-3 1Q-25 -19 -26 -9Q-25 1 -3 1M-5 5Q-20 10 -14 16Q-7 15 -5 5')
  }
  c.restore()
 }
 const noise=document.createElement('canvas')
 noise.width=360;noise.height=150
 const grain=noise.getContext('2d')
 for(let i=0;i<10000;i++){
  grain.fillStyle=i%2?'#fffbca':'#151829'
  grain.fillRect(i*271%360,Math.floor(i*i*.137)%150,1,1)
 }
 const layer=document.createElement('canvas')
 layer.width=1560;layer.height=720
 const paint=layer.getContext('2d')
 function compose(filter,draw){
  if(filter==='none'){draw();return}
  paint.setTransform(2,0,0,2,60,60)
  paint.clearRect(-30,-30,780,360)
  c=paint
  try{draw()}finally{c=ctx}
  ctx.save();ctx.filter=filter;ctx.drawImage(layer,-30,-30,780,360);ctx.restore()
 }
 function opticsFrame(t,options={}){
  const {near=0,far=0,key=1,fill=.65,rim=0,soft=.5,scale=1,tint,filter='none',mono=false}=options
  c.save()
  c.scale(2,2)
  c.translate(360,150);c.scale(scale,scale);c.translate(-360,-150)
  compose(far?'blur('+far+'px)':filter,()=>studio(t,options.bokeh||0))
  if(mono)rect('#ffe5a6ab',-20,-20,760,240)
  compose(near?'blur('+near+'px)':filter,()=>{
   bottle(key,fill,rim,soft,mono)
   if(mono){
    circle(ink,371,234,37)
    path(ink,'M370 199Q391 171 421 188Q411 208 370 199M368 198Q354 182 341 193Q355 206 368 198')
   }else orange()
  })
  if(options.motion){
   for(let i=0;i<12;i++){
    c.globalAlpha=.14
    butterfly(t-i*options.motion/12)
   }
   c.globalAlpha=1
  }else compose(filter,()=>butterfly(t))
  if(tint)rect(tint,-30,-30,780,360)
  if(options.noise){
   c.globalAlpha=options.noise
   c.drawImage(noise,-30+Math.floor(t*24)*7%30,-30,780,360)
  }
  c.restore()
  if(options.split){
   const image=c.getImageData(0,0,1440,600),pixels=image.data
   for(let i=0;i<pixels.length;i+=4){
    const luma=(pixels[i]*.21+pixels[i+1]*.72+pixels[i+2]*.07)/255
    const cool=Math.max(0,1-luma*2.4)*options.split
    const warm=Math.max(0,1-(1-luma)*2.4)*options.split
    pixels[i]+=36*warm-50*cool
    pixels[i+1]+=42*cool-12*warm
    pixels[i+2]+=44*cool-99*warm
   }
   c.putImageData(image,0,0)
  }
 }
 const progress=t=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,t-1)))
 function show(t,zh,en,options){
  opticsFrame(t,options)
  c.save()
  c.font='bold 34px system-ui,sans-serif'
  const title=tr(zh,en),w=c.measureText(title).width+50
  rect('#11192cdd',38,37,w,62)
  rect('#ffcd51',38,37,7,62)
  c.textAlign='left';c.fillStyle='#fff9e8';c.fillText(title,63,80)
  c.restore()
 }
 lesson('rack-focus',['焦点转移','Rack Focus'],optics,
 ['在同一镜头里改变对焦距离，让视线从前景移向后景。看瓶身文字变糊时，哪朵花清晰起来。','Shift focus within a shot to guide attention from foreground to background. Watch the flowers sharpen as the label softens.'],
 ['拍一支花香调香水，先让观众读清品牌，再把焦点送到暗示香味的花束上。','Open a perfume spot on the brand name, then bring the bouquet into focus to suggest its scent.'],
 ['固定机位和焦距，对准瓶身一秒，用两秒将焦点平稳移至后方花瓣，末秒停住。','Lock the camera and focal length. Hold on the label for one second, pull focus to the petals over two seconds, then hold for one.'],
 ['瓶身|花束','Bottle|Flowers'],t=>{
  const u=progress(t)
  show(t,t<2?'前景':'后景',t<2?'Near':'Far',{near:15*u,far:15*(1-u)})
 })
 lesson('depth-of-field',['景深','Depth of Field'],optics,
 ['对焦点前后看起来清楚的距离范围叫景深。瓶身始终清楚，留意远处花瓶的花纹。','Depth of field is the range that appears sharp around the focus distance. Watch the vase pattern while the label stays crisp.'],
 ['商品特写用浅景深突出标签。要让人看清同款摆件，增加景深能交代更多背景细节。','Use shallow focus for a label close-up. Increase depth of field to show how matching props look together.'],
 ['让焦点留在香水瓶，保持亮度稳定，逐步收小光圈，直到后排花瓶的金线也能分辨。','Keep the perfume in focus and compensate exposure while stopping down until the gold stripes on the vase become distinct.'],
 ['浅景深|深景深','Shallow|Deep'],t=>show(t,t<2?'浅景深':'深景深',t<2?'Shallow':'Deep',{far:23*(1-progress(t))}))
 lesson('bokeh',['焦外光斑','Bokeh'],optics,
 ['失焦的点光源会形成光斑。观察背景灯点扩大时，光斑边缘和重叠部分的样子。','Out-of-focus points of light form discs. Look at their edges and overlaps as the background lights grow.'],
 ['拍节日礼物时，把一串小灯放在商品后方，柔和的光点就能衬出包装轮廓。','String tiny lights behind a holiday gift so soft discs of light outline the wrapping.'],
 ['对焦前景商品，在远处挂一串暖灯。前两秒保留小灯点，后两秒让焦外光斑逐渐放大，标签始终清楚。','Focus on the product with string lights far behind. Start with tiny points, then enlarge the blurred discs while preserving a crisp label.'],
 ['点光源|光斑','Points|Discs'],t=>show(t,'焦外光斑','Bokeh',{bokeh:progress(t),far:2}))
 lesson('aperture',['光圈','Aperture'],optics,
 ['光圈调节通光孔大小。其他设置固定时，光圈值越小，进光越多，背景也更容易虚化。','Aperture sets the lens opening. With other settings fixed, a lower f-number lets in more light and softens the background.'],
 ['室内拍桌面产品，从 f/4 开到 f/2.8，桌面变亮，后方的花也柔和下来。','Open from f/4 to f/2.8 during an indoor product shoot to brighten the table and soften the flowers.'],
 ['锁住快门、感光度和焦点。第 2 秒把光圈从 f/4 开到 f/2.8，对比桌面曝光和花束虚化。','Lock shutter, ISO and focus. At two seconds open from f/4 to f/2.8 and compare tabletop exposure and background blur.'],
 ['F4|F2.8','F4|F2.8'],t=>show(t,t<2?'F4':'F2.8',t<2?'F4':'F2.8',{far:t<2?2:10,tint:t<2?'#0a101745':null}))
 lesson('shutter-speed',['快门速度','Shutter Speed'],optics,
 ['每一帧曝光的时间会影响运动模糊。看蝴蝶飞过画面时，翅膀的边缘能否看清。','Exposure time per frame changes motion blur. Watch the wing edges as the butterfly flies past.'],
 ['高速拍摄想看清拍翅细节，可以缩短曝光时间。要表现速度感，可以留一点拖影。','Short exposures reveal wing detail. Letting the subject blur slightly can suggest speed.'],
 ['保持帧率和画面亮度一致，先用较长曝光拍蝴蝶飞过，第 2 秒切到短曝光，比较拖影长度。','Match frame rate and brightness. Show a flying butterfly with a longer exposure, then switch to a short exposure at two seconds to compare blur.'],
 ['长曝光|短曝光','Long|Short'],t=>show(t,t<2?'慢速快门':'高速快门',t<2?'Slow shutter':'Fast shutter',{motion:t<2?.12:0}))
 lesson('iso',['感光度','ISO'],optics,
 ['同样的进光量下，提高 ISO 通常会让画面更亮。留意暗部的噪点也可能变得明显。','At the same exposure, raising ISO usually brightens the image. Noise may become easier to see in dark areas.'],
 ['夜间拍商品，快门和光圈已经固定。提高 ISO 后能读清暗处细节，也要检查瓶盖周围的颗粒。','At night, raise ISO with shutter and aperture locked. Check both the recovered detail and the grain around the cap.'],
 ['固定照明、光圈和快门，用低 ISO 拍两秒，再提高 ISO。放在同一构图中比较亮度与噪点。','Lock lighting, aperture and shutter. Shoot two seconds at low ISO and two at higher ISO with identical framing to compare brightness and noise.'],
 ['低 ISO|高 ISO','Low|High'],t=>show(t,t<2?'低 ISO':'高 ISO',t<2?'Low ISO':'High ISO',{noise:t<2?.03:.36,tint:t<2?'#0c192c88':null}))
 lesson('exposure-compensation',['曝光补偿','Exposure Compensation'],optics,
 ['用自动曝光时，可以指定比相机测光结果更亮或更暗的目标。正补偿提亮，负补偿压暗。','Exposure compensation shifts the automatic exposure target. Positive values brighten the result and negative ones darken it.'],
 ['背景很亮时，相机容易把前景商品拍暗。略加正补偿，让标签回到合适亮度。','A bright background can leave the product dark. Add positive compensation to make the label readable.'],
 ['模拟自动曝光下的桌面静物。从负一档逐步经过零档到正一档，固定构图，比较白色标签亮度。','Simulate auto exposure on a still life. Ramp compensation from minus one stop through zero to plus one and compare the white label.'],
 ['负补偿|正补偿','Darker|Brighter'],t=>{
  const ev=2*progress(t)-1,label=(ev>0?'+':'')+ev.toFixed(1)+' EV'
  show(t,label,label,{filter:'brightness('+2**(ev*.55)+')'})
 })
 lesson('clipping',['高光溢出','Highlight Clipping'],optics,
 ['亮部超过记录上限后，原本不同的亮度会变成一片白。看花瓣和瓶盖的纹理何时消失。','Above the recording limit, distinct highlights collapse into white. Watch detail disappear from the petals and cap.'],
 ['橱窗拍摄时，即使商品轮廓还清楚，反光的金属盖也可能已经失去纹理。','In a shop window the product outline may still look fine even after a shiny metal cap has lost its texture.'],
 ['固定机位逐渐提高曝光，直到花瓣和金属反光都变成纯白。保留前后画面，展示高光细节损失。','Raise exposure gradually in a locked shot until the petals and metal reflections clip to white. Hold both states to show lost detail.'],
 ['有细节|溢出','Detail|Clipped'],t=>show(t,t<2?'高光细节':'高光溢出',t<2?'Highlights':'Clipping',{filter:'brightness('+(1+progress(t)*1.65)+')'}))
 lesson('focal-length',['焦距','Focal Length'],optics,
 ['机位和传感器尺寸相同时，焦距越长，视角越窄。看画面两边有多少东西被排除。','At a fixed position and sensor size, longer focal lengths give a narrower view. Watch what drops out at the edges.'],
 ['拍静物时，用短焦距交代整张桌面，再换长焦距收紧画面，两件物品之间的透视关系保持不变。','Use a short lens to show the tabletop and a longer one to tighten the shot without changing perspective.'],
 ['在同一机位分别拍摄 35 mm 和 50 mm 两个镜头，各两秒，保持光轴和焦点一致。','Shoot two seconds each at 35 mm and 50 mm from the same position. Keep the optical axis and focus distance fixed.'],
 ['35 mm|50 mm','35 mm|50 mm'],t=>show(t,t<2?'35 mm':'50 mm',t<2?'35 mm':'50 mm',{scale:t<2?1:50/35}))
 lesson('focus-breathing',['呼吸效应','Focus Breathing'],optics,
 ['部分镜头在改变对焦距离时视角也会轻微改变。盯着两边的灯点，观察拉焦时的构图变化。','Some lenses change angle of view slightly during focusing. Watch the edge lights shift during the focus pull.'],
 ['给商品拉焦时机位没动，瓶子却像被放大了一点。做精确构图时要预留边缘空间。','During a product focus pull the bottle can appear slightly larger even with a locked camera. Leave room at the edges.'],
 ['固定机位，从香水瓶拉焦到花瓶，模拟视角轻微收窄，画面中心保持原位，边缘向外移动。','Lock the camera and pull focus from perfume to vase. Simulate a slight narrowing of view around a fixed center so the edges drift out.'],
 ['近焦|远焦','Near|Far'],t=>{
  const u=progress(t)
  show(t,'呼吸效应','Breathing',{near:11*u,far:10*(1-u),scale:1+.09*u})
 })
 lesson('key-light',['主光','Key Light'],light,
 ['主光决定主体从哪里受光。左前方的灯逐渐亮起时，瓶身左边变亮，影子向右延伸。','The key light sets the dominant direction of illumination. As the front-left lamp comes up, the left side brightens and a shadow stretches right.'],
 ['拍琥珀色玻璃瓶，先调左侧主光的位置，让瓶身出现一条反光带，勾出弧度。','When filming amber glass, adjust the key on the left until a long reflection reveals the curve.'],
 ['机位不动，其他灯光不变。用两秒从左前方逐步打亮瓶身，保留右侧阴影。','Keep the camera and other lights fixed. Bring up the front-left key over two seconds and leave a shadow on the right.'],
 ['环境光|加主光','Ambient|Key'],t=>show(t,'左侧主光','Key from left',{key:progress(t),fill:.08}))
 lesson('fill-light',['补光','Fill Light'],light,
 ['补光提亮主光照不到的部分。盯住瓶身右侧，看看暗面变亮后还保留多少立体感。','Fill light lifts the side away from the key. Watch the right edge of the bottle and see how much shape remains as shadows soften.'],
 ['拍产品时右半边标签太暗，可以在画面右侧加一块白色反光板，把光反射回去。','If half the label falls into shadow, put a white reflector on the right to bounce light back.'],
 ['固定左侧主光，慢慢把白色反光板移近右侧，让暗面提亮，同时保持原有受光方向。','Keep the left key fixed. Move a white bounce card closer from the right to lift shadows without changing the dominant light direction.'],
 ['暗面|补光','Shadow|Fill'],t=>show(t,'右侧补光','Fill from right',{fill:progress(t)}))
 lesson('rim-light',['轮廓光','Rim Light'],light,
 ['从主体背后斜照过来的光会在边缘形成亮线。留意瓶肩和背景分开的那一圈。','Light from behind the subject creates a bright outline. Look for the glowing edge that separates the shoulders of the bottle from the background.'],
 ['在深色布景前拍玻璃器皿，用背后的灯勾出边缘，观众就能看清瓶型。','Against a dark set, backlight the edges of glassware so the silhouette reads clearly.'],
 ['保持正面照度不变，逐渐打开瓶后两侧的条形灯，沿外沿形成细亮边，避免直射镜头。','Hold frontal illumination steady. Raise two strip lights behind the bottle to trace thin luminous edges without shining into the lens.'],
 ['无轮廓光|亮边','Off|Rim'],t=>show(t,'轮廓光','Rim light',{key:.35,fill:.15,rim:progress(t)}))
 lesson('soft-light',['柔光','Soft Light'],light,
 ['光源相对主体看起来越大，阴影边缘通常越柔和。看看瓶底的硬边怎样慢慢散开。','A larger apparent light source usually makes softer shadows. Watch the hard edge beneath the bottle gradually spread out.'],
 ['给桌面小物打灯时，近距离放一块大柔光布，能让投影从清晰的黑边变成柔和过渡。','A large diffusion panel close to a tabletop product turns a stark shadow edge into a gentle transition.'],
 ['在同一方向先用小光源，再换成靠近商品的大柔光面，匹配整体亮度，对比瓶底投影边缘。','Replace a small source with a large nearby diffuser from the same direction. Match brightness and compare the edges of the cast shadow.'],
 ['硬光|柔光','Hard|Soft'],t=>show(t,t<2?'硬光':'柔光',t<2?'Hard light':'Soft light',{soft:progress(t)}))
 lesson('silhouette',['剪影','Silhouette'],light,
 ['按明亮背景曝光，让主体正面暗下去，只靠外轮廓辨认形状。看看标签消失后还能否认出瓶子。','Expose for a bright background and let the front of the subject fall dark. Can you still identify the bottle without its label?'],
 ['新品预告先露出轮廓，等下一镜再揭晓瓶身上的品牌。','A product teaser can show the outline first and save the brand reveal for the next shot.'],
 ['同一构图拍两个版本。先正常照亮瓶身两秒，再关掉正面灯，按亮背景曝光，让瓶子只剩剪影。','Film the same composition twice. Show two seconds of frontal light, then switch it off and expose for the bright background to silhouette the bottle.'],
 ['正面光|剪影','Front lit|Silhouette'],t=>show(t,t<2?'正面光':'剪影',t<2?'Front lit':'Silhouette',{mono:t>=2}))
 lesson('white-balance',['白平衡','White Balance'],light,
 ['白平衡用来校正光源造成的偏色。留意白花上的蓝色逐渐消退，瓶身的橙色也随之恢复。','White balance corrects a color cast from the light source. Watch the blue cast leave the petals as the amber glass regains its color.'],
 ['窗边拍商品时，先在同样的光线下拍一张中性灰卡，方便后期还原包装颜色。','For a window-lit product shoot, film a neutral gray card under the same light to restore accurate packaging colors in post.'],
 ['从偏蓝的产品画面开始，按同场中性灰卡校正白平衡，渐变到自然色，固定曝光和构图。','Start with a blue cast. Use a neutral gray card from the set to correct white balance and ease into natural color without reframing or changing exposure.'],
 ['偏蓝|校正','Blue cast|Balanced'],t=>show(t,'白平衡','White balance',{tint:'rgba(43,128,255,'+(.39*(1-progress(t)))+')'}))
 lesson('color-temperature',['色温','Color Temperature'],light,
 ['相机白平衡固定时，低色温灯偏暖，高色温灯偏冷。观察同一束花在两种灯光下的色调。','With camera white balance locked, a lower Kelvin lamp looks warmer and a higher one cooler. Compare the same bouquet under both lights.'],
 ['清晨室内戏用偏暖的台灯和偏冷的窗光，让观众分辨两种光源。','In a morning interior, contrast warm lamplight with cool window light to distinguish the sources.'],
 ['锁定相机白平衡与曝光，保持灯位不变，前两秒模拟 3200 K 暖光，后两秒换为 6500 K 冷光。','Lock camera white balance and exposure. Keep light direction fixed and simulate two seconds at 3200 K followed by two at 6500 K.'],
 ['3200 K|6500 K','3200 K|6500 K'],t=>show(t,t<2?'3200 K':'6500 K',t<2?'3200 K':'6500 K',{tint:t<2?'#ff861b4d':'#407afb44'}))
 lesson('saturation',['饱和度','Saturation'],light,
 ['饱和度决定色彩有多鲜明。降到零时只剩明暗，逐渐增加时橙子和绿叶重新显色。','Saturation controls color intensity. At zero only tones remain. Watch the orange and leaves regain their colors.'],
 ['拍饮品广告，适当提高果皮的饱和度会显得新鲜，过高则容易丢掉微妙色差。','A small saturation boost can make fruit look fresh in a drink ad. Too much can hide subtle differences in hue.'],
 ['从全画面去色的静物开始，平滑恢复到正常饱和度，再稍微提高，保持原构图。','Start with a desaturated still life, smoothly restore normal saturation and then push slightly beyond it without reframing.'],
 ['无彩色|鲜艳','Gray|Vivid'],t=>show(t,'饱和度','Saturation',{filter:'saturate('+progress(t)*1.45+')'}))
 lesson('contrast',['对比度','Contrast'],light,
 ['对比度描述亮暗之间的差异。提高对比度时，白花变亮，深蓝花瓶的暗部更沉。','Contrast describes separation between light and dark tones. Watch the white petals brighten and the blue vase deepen.'],
 ['给平淡的静物素材增加层次时，留意瓶身标签和阴影，两处都要保留细节。','When adding depth to flat product footage, watch both the label and the shadow to preserve detail in each.'],
 ['从偏灰的低对比画面过渡到更强对比度，围绕中灰拉开明暗，观察花瓣与蓝色花瓶。','Move from a flat image to higher contrast by spreading tones around middle gray. Compare the white petals and blue vase.'],
 ['低对比|高对比','Low|High'],t=>show(t,'对比度','Contrast',{filter:'contrast('+(.52+progress(t)*.85)+')'}))
 lesson('split-toning',['分离色调','Split Toning'],light,
 ['给暗部和亮部分别染色，能让两种颜色同时出现在一幅画里。看背景阴影变冷，明亮的花瓣变暖。','Split toning tints shadows and highlights separately. Look for cool background shadows and warmer petals.'],
 ['拍复古香水广告，可以给暗处添一点青色，再给亮部加上柔和的金色。','For a vintage fragrance spot, add a touch of teal in the shadows and gentle gold in the highlights.'],
 ['保持构图和白平衡不变，逐步给暗部加入青色，给亮部加入金色。保留中间调的商品原色。','Keep framing and white balance fixed. Introduce teal into shadows and gold into highlights while preserving the product midtones.'],
 ['原色|冷暗暖亮','Original|Tinted'],t=>show(t,'分离色调','Split toning',{split:progress(t)}))
}
