# 切点 · Cutpoint

[在线体验 · Live demo](https://cut-terms.xiaosang.cc/) · [实战练习 · Studio](https://cut-terms.xiaosang.cc/#studio-1) · [下载离线版 · Download](https://github.com/holynova/cut-terms/releases/latest) · [English](#english)

用一支咖啡店短片练习给 AI 视频提修改意见。下载项目后打开 [index.html](index.html)，或从[分镜](https://cut-terms.xiaosang.cc/#learn-storyboard)开始。七节课依次讲分镜、构图、镜头运动、连戏、叙事、节奏和声音。每节课都可以切换术语，看同一个问题有哪些处理方法。

[![课程与练习演示 · Lesson and practice preview](assets/demo.gif)](https://cut-terms.xiaosang.cc/)

[桌面截图 · Desktop](assets/screenshot.png) · [手机截图 · Mobile](assets/screenshot-mobile.png) · [演示视频 · MP4](assets/demo.mp4)

<a href="https://cut-terms.xiaosang.cc/"><img src="assets/qr.png" alt="扫码打开在线版 · Scan to open the demo" width="128"></a>

## 试剪给熟客留的一杯咖啡

1. 在[剪辑台](https://cut-terms.xiaosang.cc/#studio-1)选中第四格，把「熟客留言」换成「拉花」。从头播放，想想第一次看的观众还能不能猜到咖啡留给谁。
2. 换回留言。试着把倒咖啡的杯把改到左边，观察下一镜。修正方向，再缩短前两镜，给末尾多留一秒。
3. 选择「杯子落桌」，试开环境声和落杯声。试听使用浏览器合成的示意音效。复制镜头清单后，可以将其交给创作工具。剪辑台编辑内置插画分镜，不会上传素材或调用外部生成服务。

用「接不上」「镜头乱动」搜索问题，或在词条库按分类浏览。原有的 [B-Roll](https://cut-terms.xiaosang.cc/#b-roll)、[动作衔接](https://cut-terms.xiaosang.cc/#action-cut)等链接保留。用左右键逐帧查看，空格暂停。声音先入、声音延续、声画同步、环境声和拟音支持点按试听，其余音频处理演示用波形说明。

## English

Open [the first lesson](https://cut-terms.xiaosang.cc/#learn-storyboard), select English, and edit the café sequence in [the studio](https://cut-terms.xiaosang.cc/#studio-1). Compare shot order, pacing and sound. Copy the shot list to your creative tool. Progress and shot choices stay in your browser.

## 开发与验证

页面使用原生 JavaScript 和 Canvas。课程和搜索别名在 [curriculum.js](curriculum.js)，剪辑台在 [practice.js](practice.js)，新演示在 [extra.js](extra.js)。保留已有词条 ID 以兼容分享链接。安装 Chrome 和 Playwright 后运行测试。

```sh
pnpm add -D playwright
node verify.cjs
node learn.test.cjs
```

MIT · [许可证](LICENSE)
