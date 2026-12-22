# 切点 · Cutpoint

这个静态网页用 4 秒无声动画讲解 50 条拍摄与剪辑术语，方便新手对着动态画面理解常见概念。访问[在线体验](https://holynova.github.io/cut-terms/)就能马上开始，需要离线查看时用浏览器打开本地的 [index.html](index.html) 即可。页面默认开启中英对照，在语言菜单里选择 English 或中文会切换主显示语言。提示词旁边另有单独按钮，用来指定复制文本的语言。

## 从咖啡店访谈到街头骑行

逐一拖动时间线并对比画面差异，所有片段都按 24 fps 播放。

1. 打开 [B-Roll](index.html#b-roll)，看访谈画面怎样切向咖啡豆与倒咖啡镜头，之后再接回人物。画面里的绿色音轨用来表示采访人声持续不断，演示本身没有声音。
2. 切到[蒙太奇](index.html#montage)，观察如何用招牌、时钟、咖啡豆和成品这四个短镜头交代早高峰的忙碌节奏。
3. 在[越轴](index.html#cross-axis)里把时间线拖到两秒附近，再用左右方向键或逐帧按钮来回切换切点前后的两帧，盯住蓝衣人物的位置变化。随后打开 [180 度规则](index.html#axis)对照，能看懂机位越线带来的方向跳变。
4. 先后查看[升格](index.html#overcrank)和[降格](index.html#undercrank)。页面里的左右两栏都固定以 24 fps 播放，但你可以比较同样时间内骑手走过的距离，看出改变拍摄帧率带来的快慢差别。

## English Guide

This browser reference illustrates 50 filming and editing terms through four-second silent clips running at 24 fps. Open [index.html](index.html) locally for offline reading, or try the web version linked above. Bilingual text shows up by default, and the language menu lets you choose English or 中文. A separate button next to each prompt lets you pick which language to copy.

Scrub along the timeline to inspect any transition, then step across the cut with the arrow buttons or keyboard arrow keys. On A-Roll and B-Roll, the green bar represents uninterrupted interview audio while the clips themselves remain silent. You can also compare overcrank and undercrank at 24 fps to observe how far the cyclist travels in each panel.

## 文件结构与本地验证

直接浏览网页不需要安装任何依赖。如果要跑本地验证脚本，先安装 Chrome，再在终端执行下面两条命令。

```sh
pnpm add -D playwright
node verify.cjs
```

项目按场景和功能拆分了脚本文件。转场效果与时间处理注册在 [terms.js](terms.js) 中。咖啡店、人物对话和骑行三类词条分别保存在 [story.js](story.js)、[dialogue.js](dialogue.js) 与 [street.js](street.js) 里。列车和港口画面则由 [film.js](film.js) 与 [harbor.js](harbor.js) 各自绘制。新增词条时调用 `lesson`，按顺序传入唯一 ID、中英文名称、分类、解释、实例、提示词、等长时间线区块和按秒绘制的函数。
