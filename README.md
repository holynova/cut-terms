# 切点 · Cutpoint

这个静态网页用 4 秒无声动画讲解 100 条拍摄与剪辑术语，方便新手对着动态画面理解常见概念。访问[在线体验](https://cut-terms.xiaosang.cc/)或查看 [GitHub 仓库](https://github.com/holynova/cut-terms)就能马上开始，需要离线查看时用浏览器打开本地的 [index.html](index.html) 即可。页面默认开启中英对照，在语言菜单里选择 English 或中文会切换主显示语言。提示词旁边另有单独按钮，用来指定复制文本的语言，页面底部也支持生成带二维码的词条分享卡片。

![切点 Cutpoint 动态封面：声音先入 J-Cut、焦点转移与升格双屏对比](assets/demo.gif)

[下载高清无声演示视频 (MP4)](assets/demo.mp4)

<table>
  <tr>
    <td><img src="assets/screenshot-mobile.png" alt="移动端界面截图" width="220"></td>
    <td><img src="assets/qr.png" alt="在线体验二维码" width="160"><br><sub>扫码打开在线演示<br><code>https://cut-terms.xiaosang.cc/</code></sub></td>
  </tr>
</table>

## 从咖啡店访谈到街头骑行

逐一拖动时间线并对比画面差异，所有片段都按 24 fps 播放。

1. 打开 [B-Roll](index.html#b-roll)，看访谈画面怎样切向咖啡豆与倒咖啡镜头，之后再接回人物。画面里的绿色音轨用来表示采访人声持续不断，演示本身没有声音。
2. 切到[蒙太奇](index.html#montage)，观察如何用招牌、时钟、咖啡豆和成品这四个短镜头交代早高峰的忙碌节奏。
3. 在[越轴](index.html#cross-axis)里把时间线拖到两秒附近，再用左右方向键或逐帧按钮来回切换切点前后的两帧，盯住蓝衣人物的位置变化。随后打开 [180 度规则](index.html#axis)对照，能看懂机位越线带来的方向跳变。
4. 先后查看[升格](index.html#overcrank)和[降格](index.html#undercrank)。页面里的左右两栏都固定以 24 fps 播放，但你可以比较同样时间内骑手走过的距离，看出改变拍摄帧率带来的快慢差别。

## 试拍与后期练习

- [焦点转移](index.html#rack-focus)和[景深](index.html#depth-of-field)用同一组静物展示对焦位置与清晰范围的区别。再用[白平衡](index.html#white-balance)观察白花的颜色。
- [绿幕抠像](index.html#chroma-key)和[蒙版羽化](index.html#feather)展示如何分离主体及处理边缘。
- [波纹编辑](index.html#ripple)、[滚动编辑](index.html#roll)和[滑移素材](index.html#slip)同时展示原始轨道与操作结果。留意相邻素材的起点有没有移动。
- [J-Cut](index.html#j-cut) 和 [L-Cut](index.html#l-cut) 都在第二秒从列车切到海港。观察两条音轨交接的位置。声音剪辑采用静音波形示意，不含录音。

## English Guide

This browser reference illustrates 100 filming and editing terms through four-second silent clips running at 24 fps. Open [index.html](index.html) locally for offline reading, or try the web version linked above. Bilingual text shows up by default, and the language menu lets you choose English or 中文. A separate button next to each prompt lets you pick which language to copy.

Scrub along the timeline to inspect any transition, then step across the cut with the arrow buttons or keyboard arrow keys. On A-Roll and B-Roll, the green bar represents uninterrupted interview audio while the clips themselves remain silent. You can also compare overcrank and undercrank at 24 fps to observe how far the cyclist travels in each panel.

Compare [rack focus](index.html#rack-focus), [white balance](index.html#white-balance), [chroma key](index.html#chroma-key) and [ripple edits](index.html#ripple). In the silent [J-cut](index.html#j-cut) and [L-cut](index.html#l-cut) examples, follow the waveform change relative to the picture cut at two seconds.

## 文件结构与本地验证

直接浏览网页不需要安装任何依赖。如果要跑本地验证脚本，先安装 Chrome，再在终端执行下面两条命令。

```sh
pnpm add -D playwright
node verify.cjs
```

项目按场景和功能拆分了脚本文件。转场效果与时间处理注册在 [terms.js](terms.js) 中。咖啡店、人物对话和骑行三类词条分别保存在 [story.js](story.js)、[dialogue.js](dialogue.js) 与 [street.js](street.js) 里。列车和港口画面则由 [film.js](film.js) 与 [harbor.js](harbor.js) 各自绘制。[optics.js](optics.js) 绘制静物棚拍，[post.js](post.js) 演示合成与时间线操作，[sound.js](sound.js) 绘制声音剪辑示意，[share-card.js](share-card.js) 与内置离线 [vendor/qrcode.min.js](vendor/qrcode.min.js) 负责生成带二维码的分享卡片。新增词条时调用 `lesson`，按顺序传入唯一 ID、中英文名称、分类、解释、实例、提示词、等长时间线区块和按秒绘制的函数。

## License

MIT License · 详见 [LICENSE](LICENSE)。
