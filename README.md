# 切点 · Cutpoint

在浏览器里打开 [index.html](index.html)，就能离线浏览 50 条拍摄与剪辑术语。默认中英对照。选择 English 或中文可以切换主语言。提示词旁的按钮可单独切换复制语言。

## 试拍一段咖啡店短片

1. 打开 [B-Roll](index.html#b-roll)。留意访谈如何切到咖啡豆和倒咖啡，再回到人物。绿色音轨表示采访声保持连续，演示本身没有声音。
2. 打开[蒙太奇](index.html#montage)。试着用招牌、时钟、咖啡豆和成品四个镜头交代早高峰。
3. 打开[越轴](index.html#cross-axis)，拖到两秒附近。用左右方向键或逐帧按钮比较前后两帧，观察蓝衣人物的位置。再看 [180 度规则](index.html#axis)。
4. 打开[升格](index.html#overcrank)和[降格](index.html#undercrank)。左右两栏都按 24 fps 播放，对照骑手走过的距离。

## Explore in English

Open [index.html](index.html) locally. Select English or keep the bilingual view. Each illustrated clip lasts four seconds at 24 fps. Use the timeline to scrub, then step through the cut with the arrow buttons. The green bar on A-Roll and B-Roll illustrates uninterrupted interview audio. The demos are silent.

## 本地验证

安装 Chrome 后运行以下命令。网页本身不需要依赖。

```sh
pnpm add -D playwright
node verify.cjs
```

[terms.js](terms.js) 注册转场和时间处理。[story.js](story.js)、[dialogue.js](dialogue.js) 和 [street.js](street.js) 分别包含咖啡店、人物对话与骑行词条。[film.js](film.js) 和 [harbor.js](harbor.js) 绘制列车与港口。新增词条使用 lesson，依次传入唯一 ID、中英文名称、分类、解释、实例、提示词、等长时间线区块和按秒绘制的函数。
