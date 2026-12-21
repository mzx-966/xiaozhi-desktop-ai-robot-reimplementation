const PROJECT = {
  title: "桌面AI机器人 · 开发记录",
  subtitle: "从构思到成品 · 历时约 3 个月 · 2026.10 — 2026.12",
  intro: "为了给外公解闷，我想做个AI机器人送给他。这里记录小智桌面AI机器人从开始制作到最终成品的复刻全过程。每个阶段都附有过程中当时在做什么、遇到什么问题、怎么解决的照片与视频。文中相关部分附上了参考链接。",
  tags: ["ESP32", "语音识别", "履带控制", "3D打印", "开源硬件"],
  repo: "https://gitee.com/Mazx5043/xiaozhi-desktop-ai-robot",
  footer: "© 2026 Mazx5043",
  sort: "asc"
};

const TIMELINE = [
  {
    date: "2026-10-28",
    label: "第 1 周",
    title: "① 构思与选型",
    text: "参考b站视频了解原理结构，确定机器人要实现的功能（语音对话、表情显示、履带机构动作），选定主控与传感器型号，列出元器件清单（BOM）。",
    media: [
      {
        type: "image",
        src: "images/link.png",
        caption: "桌面机器人的原理草图和接线图。"
      },
      {
        type: "image",
        src: "images/IMG_20261028_155942.jpg",
        caption: "第一批元器件到货，逐项核对型号和数量。"
      },
      {
        type: "image",
        src: "images/IMG_20261028_160919.jpg",
        caption: "这是用到的esp32 S3 N16R8, 主控板, 包括一个开发板，麦克风模块，功放模块，电机驱动模块"
      },
      {
        type: "image",
        src: "images/IMG_20261028_164100.jpg",
        caption: "这是驱动机器人行走的N20减速电机。"
      },
      {
        type: "image",
        src: "images/IMG_20261028_164100.jpg",
        caption: "这是驱动机器人行走的N20减速电机。"
      }
    ],
    links: [{text:"参考b站视频链接",url:"https://www.bilibili.com/video/BV1SpM16YEVB/?spm_id_from=333.1387.homepage.video_card.click&vd_source=ac2d332dd26b7788ebd8b11a7a736d8f"}]
  },
  {
    date: "2026-11-02",
    label: "第 2-3 周",
    title: "② 机器人结构框架",
    text: "今天开始制作外壳框架，重点是把电机和主板都塞进机身，同时留出散热空间。",
    media: [
      {
        type: "image",
        src: "images/IMG_20261102_181418.jpg",
        caption: "画出机器人外壳草图，量好尺寸，准备开始制作框架。"
      },
      {
        type: "image",
        src: "images/IMG_20261102_182309.jpg",
        caption: "由于没有折弯器，只能使用尖嘴钳自己折弯，效果一般，美观程度略有欠缺，勉强可用"
      },
      {
        type: "image",
        src: "images/IMG_20261102_192124.jpg",
        caption: "单边框架焊接在一起"
      },
      {
        type: "image",
        src: "images/IMG_20261102_194954.jpg",
        caption: "焊接框架之间的连接横梁"
      },
      {
        type: "image",
        src: "images/IMG_20261103_210717.jpg",
        caption: "框架终于初步完成"
      }
    ],
    links: []
  },
  {
    date: "2026-11-12",
    label: "第 4-5 周",
    title: "② 机器人的行走机构",
    text: "今天开始制作机器人的行走机构",
    media: [
      {
        type: "image",
        src: "images/IMG_20261112_193206.jpg",
        caption: "开始制作机器人的履带行走机构。"
      },
      {
        type: "image",
        src: "images/IMG_20261113_185252.jpg",
        caption: "履带的齿轮需要与轴焊死，非常麻烦，因为金属机构导热太快，不得不买了一个新的可调温度的电洛铁，今天成功完成焊接了。"
      },
      {
        type: "image",
        src: "images/IMG_20261113_185140.jpg",
        caption: "履带齿轮焊接初步完成"
      }
    ],
    links: []
  },
  {
    date: "2026-11-13",
    label: "第 4-5 周",
    title: "② 机器人的行走机构，重新制作",
    text: "遇到严重问题，不得不重新制作机器人的行走机构",
    media: [
      {
        type: "image",
        src: "images/IMG_20261112_193206.jpg",
        caption: "机器人行走机构是这样的，每个电机驱动一个轮子，轮子之间通过一个齿轮连接，实现机器人行走，机器人是用履带行走。"
      },
      {
        type: "image",
        src: "images/IMG_20261112_183040.jpg",
        caption: "做到这一步发现一个严重的问题，按目前的框架尺寸，履带底部太高，导致机器人框架会托底！补救方法只能是重新调整框架，把底部的横梁压低一些，使得履带的底部可以接触到地面支撑起框架"
      },
      {
        type: "image",
        src: "images/IMG_20261113_185804.jpg",
        caption: "同时把履带后轮的轮轴更压低一些，否则还是会托底"
      },
      {
        type: "image",
        src: "images/IMG_20261113_185913_1.jpg",
        caption: "经过这么一番调整，履带底部终于可以撑起框架了"
      },
      {
        type: "image",
        src: "images/IMG_20261113_193505.jpg",
        caption: "焊接传动轴"
      },
      {
        type: "image",
        src: "images/IMG_20261113_195319.jpg",
        caption: "焊接从动轴"
      },
      {
        type: "image",
        src: "images/IMG_20261113_200111.jpg",
        caption: "履带机构终于完成"
      }
    ],
    links: []
  },
  {
    date: "2026-12-19",
    label: "第 10 周",
    title: "③ 机器人的电路板",
    text: "今天开始安装和调试机器人的电路板和各个功能模块并进行测试",
    media: [
      {
        type: "image",
        src: "images/IMG_20261219_153243.jpg",
        caption: "为了固定电机，焊接一个扎线带紧固住电机避免滑动"
      },
      {
        type: "image",
        src: "images/IMG_20261219_143429.jpg",
        caption: "组装各功能模块"
      },
      {
        type: "image",
        src: "images/IMG_20261219_165658.jpg",
        caption: "将主控板焊接到框架上"
      },
      {
        type: "image",
        src: "images/IMG_20261219_172112.jpg",
        caption: "安装插线"
      },
      {
        type: "image",
        src: "images/IMG_20261219_172657.jpg",
        caption: "安装完成"
      },
    ],
    links: []
  },
  {
    date: "2026-12-20",
    label: "第 10 周",
    title: "③ 机器人的电路板",
    text: "今天开始烧录固件，进行测试。参考现有资源，使用了半岛铁盒子大佬的网页",
    media: [
      {
        type: "image",
        src: "images/com.png",
        caption: "网页通过USB串口连接到ESP32开发板"
      },
      {
        type: "image",
        src: "images/downloading.png",
        caption: "正在下载烧录固件"
      },
      {
        type: "image",
        src: "images/OLED.png",
        caption: "值得注意的是，OLED屏幕有不同的型号，需要在下载前选择。我第一次忽略了这一点，导致花屏"
      },
      {
        type: "image",
        src: "images/console截图.png",
        caption: "这是网页端控制台的部分初始化输出"
      },
      {
        type: "image",
        src: "images/安装完成.png",
        caption: "烧录完成！接下来进行实际功能测试"
      },
      {
        type: "image",
        src: "images/半岛铁盒子二维码.png",
        caption: "这是该网页里原作者的二维码，可以扫码了解更多详情"
      },
    ],
    links: [{text:"固件下载烧录链接",url:"https://flash.ytqhz.com/flash.html#product_id=3"}]
  },
  {
    date: "2026-12-20",
    label: "完成",
    title: "🎉 成品达成",
    text: "整机装配完成，语音对话、表情动画、手臂动作全部跑通，连续运行 2 小时稳定性测试无异常。",
    media: [
      {
        type: "image",
        src: "images/IMG_20261220_164415.jpg",
        caption: "安装测距模块和灯光模块"
      },
      {
        type: "image",
        src: "images/IMG_20261220_145003.jpg",
        caption: "安装测距模块和灯光模块"
      },
      {
        type: "image",
        src: "images/IMG_20261220_205350.jpg",
        caption: "最终成品"
      },
      {
        type: "video",
        src: "videos/Start_Test.mp4",
        caption: "开机及手机操控测试"
      },
      {
        type: "video",
        src: "videos/Self_StatusReport.mp4",
        caption: "自检报告机器人状态"
      },
      {
        type: "video",
        src: "videos/Light_show.mp4",
        caption: "灯光秀"
      },
      {
        type: "video",
        src: "videos/VoiceCtrl_Sing.mp4",
        caption: "语音控制及播放歌曲"
      },
      {
        type: "video",
        src: "videos/IntelligenceResp.mp4",
        caption: "智能问答功能展示"
      },
    ],
    links: [
      
    ]
  }
];