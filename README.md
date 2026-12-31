# 桌面 AI 机器人开发记录

记录桌面 AI 机器人从构思、结构制作到电路组装和功能调试的过程。网页按时间线展示项目阶段，并配有过程照片、视频和参考链接。

**声明：** 本项目为个人学习复刻项目，原项目权利归原作者所有。参考自[硬件设计](https://www.bilibili.com/video/BV1SpM16YEVB/?spm_id_from=333.1387.homepage.video_card.click&vd_source=ac2d332dd26b7788ebd8b11a7a736d8f)、[固件烧录](https://flash.ytqhz.com/flash.html#product_id=3)

## 在线预览

在本地启动后，可通过浏览器查看完整网页效果。也可以在如下地址查看：[尚未配置在线展示地址](https://mzx-966.github.io/xiaozhi-desktop-ai-robot-reimplementation/)

## 项目结构

```text
桌面AI机器人/
├── index.html       # 时间线网页和页面样式、交互
├── data.js          # 项目介绍、阶段内容和媒体路径
├── images/          # 时间线照片和示意图
├── videos/          # 项目过程视频
├── README.md        # 仓库首页说明
```


## 技术与功能

- 原生 HTML、CSS、JavaScript，无构建步骤。
- 根据 `data.js` 中的阶段数据生成开发时间线。
- 支持按日期切换正序和倒序。
- 支持照片、视频及说明文字展示，并可点击放大查看。
- 布局适配手机屏幕。

## 注意事项

- 页面展示依赖 `images/`、`videos/` 中的媒体文件；移动或改名后要同步更新 `data.js`。
- 当前媒体文件约 121 MiB。公开托管前请检查目标平台的单文件、仓库容量和流量限制，并确认图片、视频中没有不适合公开的个人信息。
- 本仓库保存项目记录网页及展示素材，不包含机器人的完整固件或硬件设计资料。
