# 切点 · 视频术语图鉴

[在线体验](https://cut-terms.xiaosang.cc/) · [下载已发布版本](https://github.com/holynova/cut-terms/releases/latest) · [English](#english)

点开一幅画面，逐帧看一个术语。点「＋」把镜头排成短片，再复制带时长的分镜提示词。

[![术语与组合演示](assets/demo.gif)](https://cut-terms.xiaosang.cc/)

[桌面截图](assets/screenshot.png) · [手机截图](assets/screenshot-mobile.png) · [演示视频](assets/demo.mp4)

<a href="https://cut-terms.xiaosang.cc/"><img src="assets/qr.png" alt="扫码打开在线版" width="128"></a>

## 试剪「熟客的早晨」

1. 进入「组合短片」，依次看店外、咖啡师、倒咖啡和杯边的字条。
2. 把「插入镜头」移到开头再播放。观众会在什么时候知道这杯咖啡是给谁的？
3. 缩短店外的镜头，给字条多留一秒。打开「提示词」，可以编辑并复制当前镜头顺序和时长。

搜索「接不上」「镜头乱动」可以找到相关术语。左右键逐帧看，空格暂停。声音先入、声音延续、声画同步、环境声和拟音可以点按试听。页尾的咖啡店剪辑台可练习连戏和声画配合。

## 查词典与按问题学

词典一次列出 112 个词条。侧栏按五组列出 15 个分类及各自的词条数，手机上目录位于画面上方。鼠标停在卡片上可循环看演示，也可以用键盘聚焦卡片。

「按问题学」有七组练习。例如搜索「接不上」，依次观察连戏、动作衔接、画面运动方向和 180 度规则，再到剪辑台修正穿帮。学习中可随时回查词典，浏览器记住每组的进度。

中英文可独立切换，组合和参数保存在当前浏览器。下载源码后直接打开 [index.html](index.html) 即可离线使用。

## English

Open [index.html](index.html) and switch the language in the top right. Step through a shot, change the order and duration of the café scenes, then copy the resulting shot list as a prompt. Use the sidebar to browse 112 terms or open Guides to resume one of seven practical sequences. Your settings stay in the browser.

## 开发与验证

页面使用原生 JavaScript 和 Canvas。[美术与动效](ART.md) 说明图集、坐标和复查方法。[catalog.js](catalog.js) 组织精选词条和组合演示，[curriculum.js](curriculum.js) 定义分类、学习路径和搜索别名，[practice.js](practice.js) 提供独立练习。旧词条链接和练习链接继续可用。

安装 Chrome 后在项目目录运行以下命令。

```sh
pnpm add -D playwright
node verify.cjs
node learn.test.cjs
node dual.cjs
```

MIT · [许可证](LICENSE)
