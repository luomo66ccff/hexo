---
title: '让五款 AI 同题策展 34 件网页艺术品：artifact.luomo.moe 漫游手记'
date: 2026-12-07 19:30:00
updated: 2026-12-07 19:30:00
categories:
  - 产品介绍
tags:
  - AI 实验
  - 网页艺术
  - WebGL2
  - WebGPU
  - Three.js
  - CSS 3D
  - Vercel
description: '走进 artifact.luomo.moe：由 Claude Opus 5.5、GPT-6.2 Astra Ultra、Gemini 4 Neon 等五款模型分别打造的六组共 34 件独立网页数字体验。带你按展厅逐一打卡实时物理、光学折射、声律场与 CSS 3D 纵深实验，并聊聊它们背后迥异的“模型审美”。'
cover: /images/artifact/cover-exhibition.webp
top_img: /images/artifact/cover-exhibition.webp
abbrlink: 'a34e2026'
---

{% label 34件独立作品 purple %} {% label 五款AI同题策展 blue %} {% label 纯前端可交互 green %} {% label 已上线Vercel orange %}

如果给当今最强的几款大模型发一份几乎相同的任务书——**“不要做千篇一律的 SaaS 落地页，请把浏览器变成一座美术馆，用代码亲手造出几件真正值得上手把玩的作品”**——它们会交出什么样的答卷？

过去这段时间，我断断续续把五款不同模型拉进同一块试验田，一路攒出了六组、整整 **34 件独立网页数字体验**，最后把它们统一打包、策展上线，起名叫 **[artifact.luomo.moe](https://artifact.luomo.moe/)**。

{% btn https://artifact.luomo.moe/,进入 artifact.luomo.moe 展厅,fas fa-compass,blue larger %}
{% btn https://github.com/Amahane-Hikari/luomo-artifact,查看 GitHub 完整源码,fab fa-github,purple larger %}

{% note info flat %}
**观展小贴士**：全站 34 件作品均为纯静态前端页面，打开即玩、无需登录。部分声学作品默认静音，点击页面或开启开关后可体验 Web Audio 实时合成音效；所有专题均支持移动端，并在系统开启「减少动态效果」时自动停用持续动画。
{% endnote %}

<!-- more -->

## 为什么把 34 个网页凑成一座线上美术馆

平常用 AI 写代码，大多是在解决很具体的工程问题：修一个反代超时、补一套 CI 测试、重构后台页面。但越是写得多，越容易冒出一个好奇心——**当不再受业务表单和设计规范束缚，单靠浏览器里的 WebGL2、WebGPU、Three.js、Canvas、Web Audio 和原生 CSS 3D，AI 到底能把“网页”这件事推到多远？**

更有意思的是，同一个宽泛命题交给不同的模型，出来的完全不是“同一套模板换个配色”，而是肉眼可见的**流派差异**：

- 有的模型像**物理系诗人**，喜欢把光速调慢到几米每秒、让悬链翻转成石拱，或者干脆让你在纸上画光斑，逼玻璃自己反求形状；
- 有的模型像**克制的版画策展人**，死磕“当手离开屏幕，材料还记得什么”，把岩芯、织机、渡船航迹和示波管收进统一的纸面美学里；
- 有的模型像**硬核材质与图形工程师**，一上来就写 `84³` 体素风蚀、13 万光子色散泼溅、{% hint 'XPBD' 'Extended Position Based Dynamics，扩展基于位置的动力学，常用于实时布料与薄壳纸张物理模拟' %} 折痕纸面和隐式曲面磁流体。

与其让这些实验各自散落在不同的本地目录和预览链接里，不如给它们修一座统一的展厅，在每张入口卡片上清清楚楚写好生成模型的署名，让访客自己逛、自己比、自己上手试。

## 展厅星图：六组专题 × 五款模型

{% mermaid %}
flowchart LR
  Root["artifact.luomo.moe<br/>六组 · 34 件作品"]
  Root --> V5["Vol.05 六种因果<br/>6 件 · Claude Opus 5.5 Max"]
  Root --> V4["Vol.04 余态 Afterform<br/>6 件 · GPT-6.2 Astra Ultra"]
  Root --> V3["Vol.03 六物工坊 Six Matters<br/>6 件 · Gemini 4 Neon xHigh"]
  Root --> V2["Vol.02 Art of the Web II<br/>6 件 · Gemini 4 Neon xHigh"]
  Root --> V1["Vol.01 Art of the Web<br/>6 件 · Claude Fable 5.2 Max"]
  Root --> DL["纵深实验室 Depth Lab<br/>4 件 · Opus 5.5 Medium"]
{% endmermaid %}

按诞生与策展的演进顺序来看，这六组作品正好走过了一条从「轻量结构实验」到「实时物理与因果改写」的路线：

{% timeline 六组专题的生长轨迹,blue %}
<!-- timeline 专题 · 纵深实验室（4 件 · Opus 5.5 Medium） -->
不靠 WebGL、不靠重型框架，只用原生 CSS {% hint 'preserve-3d' 'CSS transform-style: preserve-3d，使子元素保留在同一个三维空间中进行 Z 轴透视与旋转' %}、多层视差与轻量脚本，把星空观测页、机械键盘爆炸图、摄影走廊和剪纸茶山做出纵深感。
<!-- endtimeline -->
<!-- timeline Vol.01 · The Art of the Web（6 件 · Claude Fable 5.2 Max） -->
主题是「六种看的办法」：用一盏灯看时间，用一张纸看设计，用仪器听地面，用提灯看记忆，用一把沙看声音，用一口染缸看颜色。
<!-- endtimeline -->
<!-- timeline Vol.02 · The Art of the Web II（6 件 · Gemini 4 Neon xHigh） -->
把六种常见网站品类（硬件官网、设计作品集、科研工作台、视觉小说、科普展、生活方式品牌）全部拆掉重写，做成六座独立的世界观展厅。
<!-- endtimeline -->
<!-- timeline Vol.03 · 六物工坊 Six Matters（6 件 · Gemini 4 Neon xHigh） -->
全面转向实时三维与物理媒介：风蚀岩层、色散焦散、XPBD 折纸、银盐暗房、磁流体尖峰与曲率引力声律场，全套源码零外链。
<!-- endtimeline -->
<!-- timeline Vol.04 · 余态 Afterform（6 件 · GPT-6.2 Astra Ultra） -->
围绕“痕迹”展开的六件实时体验：错开岩芯、借光池底、提综织布、多层套印叠影、夜港渡船航迹与示波管拍频线谱。
<!-- endtimeline -->
<!-- timeline Vol.05 · 六种因果 Six Causalities（6 件 · Claude Opus 5.5 Max） -->
最新一期：每件作品都改写一条物理或时间上的因果律，而且全站运行时零依赖，并收录完整源码。
<!-- endtimeline -->
{% endtimeline %}

---

## 逐厅漫游：六座展厅里最值得上手的作品

下面按展厅顺序，挑出各组最有意思的玩法，并附上真实展品预览。所有图片点击都能灯箱放大查看，想亲自试玩直接点标题旁的链接即可。

### Vol.05 六种因果 · Six Causalities（Claude Opus 5.5 Max）

这一期是我个人最喜欢的一组，整场展览像是一本可以上手掰扯的物理诗集——**六件作品，各自改写一条因果律**：

{% gallery %}
![《迟光》：超光速拖动的灯在厅堂里留下光的马赫锥](/images/artifact/01-late-light.webp "01 迟光 Belated Light")
![《引光》：纸上由折射拼出的一只燕子](/images/artifact/02-drawn-light.webp "02 引光 Drawn Light")
![《雪笺》：一枚记录了几种天气的冰晶](/images/artifact/03-snow-letter.webp "03 雪笺 Letters of Snow")
![《张弦》：石台上朱漆杆与铜索组成的张拉整体](/images/artifact/04-taut.webp "04 张弦 Taut")
![《缓水急石》：群青液面上猛划凝出灰白石痕](/images/artifact/05-slow-stone.webp "05 缓水急石 Slow Water, Sudden Stone")
![《倒悬》：由垂链翻转而成的石拱亭](/images/artifact/06-hang.webp "06 倒悬 Hang to Stand")
{% endgallery %}

- **[迟光 Belated Light](https://artifact.luomo.moe/six-causes/works/late-light/)**：把厅堂里的光速调慢到几米每秒。关灯之后黑暗不会瞬间吞没房间，而是像潮水一样慢慢扩散；快速拖着灯跑过房间，还能在半空拖出一道光的马赫锥，按「凝固」键甚至可以绕着停在半空的光团散步。
- **[引光 Drawn Light](https://artifact.luomo.moe/six-causes/works/drawn-light/)**：正常世界是“玻璃形状决定折射光斑”，这里反过来——**你在纸上画目标光斑，玻璃实时自己改变曲面去凑出你的画**。点一下「看光路」就能看见光线怎样被精准折弯。
- **[雪笺 Letters of Snow](https://artifact.luomo.moe/six-causes/works/snow-letter/)**：一边拖动温湿度天气图、按住「呵气」加湿，冰晶就一边把你制造的天气刻进枝杈里；落定后点「读信」，就能逆向读出它成长途中遇见的每一阵风雪。
- **[张弦 Taut](https://artifact.luomo.moe/six-causes/works/taut/)**：朱漆杆与铜索组成的张拉整体，既可以当竖琴拨弦，也可以拖节点改形变调，甚至长按剪断一根索听整座结构的张力重新洗牌。
- **[缓水急石 Slow Water, Sudden Stone](https://artifact.luomo.moe/six-causes/works/slow-stone/)**：非牛顿流体的实时模拟——慢搅是温柔的群青液体，猛地一划或让小球高空砸下，瞬间凝成坚硬石面。
- **[倒悬 Hang to Stand](https://artifact.luomo.moe/six-causes/works/hang/)**：向高迪的悬链模型致敬。先在平面图上摆支点、给链网挂铅坠，再一键「翻转」，倒挂的软链立刻变成可以走进去散步的石拱亭，还能拨动时辰看光影流转。

{% note warning flat %}
《缓水急石》使用 WebGPU 进行实时流体/剪切增稠计算，需要支持 WebGPU 的现代桌面浏览器（如新版 Chrome / Edge）才能体验完整效果。
{% endnote %}

### Vol.04 余态 · Afterform（GPT-6.2 Astra Ultra）

如果说第五期在玩“改写因果”，第四期问的是一个更安静的问题：**当手离开屏幕，材料还记得什么？** 整套展厅采用暖米纸面与极克制的编辑排版，封面那只 94 道褶面的朱红色折页环一进门就很有美术馆目录的味道。

{% gallery %}
![《断层书》：层层堆叠、可错开的岩芯断面](/images/artifact/af-fault.webp "01 断层书 Fault Folio")
![《借光池》：折射的水光落在浅池底部](/images/artifact/af-light.webp "02 借光池 Light Well")
![《逆梭》：不同提综顺序留下的经纬织纹](/images/artifact/af-loom.webp "03 逆梭 Bias Loom")
![《影的复数》：雕塑与多层套印的投影](/images/artifact/af-shadow.webp "04 影的复数 Shadow Register")
![《夜渡》：月下港口、渡船和水面航迹](/images/artifact/af-ferry.webp "05 夜渡 Night Ferry")
![《拍频室》：示波管上的绿色相位轨迹](/images/artifact/af-beat.webp "06 拍频室 Beat Chamber")
{% endgallery %}

- **[断层书 Fault Folio](https://artifact.luomo.moe/afterform/works/fault/)** 与 **[逆梭 Bias Loom](https://artifact.luomo.moe/afterform/works/loom/)**：一个让你拉开地层岩芯阅读错位层理，一个让你先提综再打纬，把鼠标手势一梭一梭织进布面。
- **[借光池 Light Well](https://artifact.luomo.moe/afterform/works/light/)** 与 **[影的复数 Shadow Register](https://artifact.luomo.moe/afterform/works/shadow/)**：前者扰动浅池让两道水光在池底交汇，后者移动光源把不同时刻的影子像孔版印刷一样套印叠在一起。
- **[夜渡 Night Ferry](https://artifact.luomo.moe/afterform/works/ferry/)** 与 **[拍频室 Beat Chamber](https://artifact.luomo.moe/afterform/works/beat/)**：在月下海港布下浮标，看几班渡船驶过同一片水留下交错尾迹；或者微调双路频偏，在荧光示波管上留下一张即将坍缩的李萨如声学线谱。

### Vol.03 六物工坊 · Six Matters（Gemini 4 Neon xHigh）

第三期完全是**图形学与物理仿真狂欢**。六件作品对应六种物理媒介，每一件都配了独立着色器与程序化音频，运行时零外部字体、零远程图片：

{% gallery %}
![《风蚀岩层》：3D 体素风沙吹蚀沉积岩碑](/images/artifact/sm-aeolian.webp "01 风蚀岩层 Aeolian Strata")
![《焦散织光》：13万光子色散水池与光学玻璃体](/images/artifact/sm-caustic.webp "02 焦散织光 Caustic Basin")
![《折痕记忆》：XPBD 不可伸长薄壳棉纸与朱砂背面](/images/artifact/sm-crease.webp "03 折痕记忆 Crease Memory")
![《银盐暗房》：暗室盲曝、晃动显影液与定影晾晒](/images/artifact/sm-halide.webp "04 银盐暗房 Silver Halide")
![《磁流对峙》：磁流体尖峰与异极共振液桥](/images/artifact/sm-ferro.webp "05 磁流对峙 Ferrofluid Dish")
![《曲率赋格》：弹性引力膜轨道与纯律泛音](/images/artifact/sm-fugue.webp "06 曲率赋格 Geodesic Fugue")
{% endgallery %}

- **[风蚀岩层 Aeolian Strata](https://artifact.luomo.moe/six-matters/#/aeolian-strata)**：用 WebGL2 `TEXTURE_3D`（`84³`）做实时体素光线步进。按住拖动就能朝软岩层喷射风沙，硬生生把整块石碑吹出穿洞，再 360° 绕过去看透光投影。
- **[焦散织光 Caustic Basin](https://artifact.luomo.moe/six-matters/#/caustic-basin)**：浅水波 PDE 叠加 132,300 束光子色散泼溅，拖动三棱镜、凹凸透镜和波纹玻璃条，就能在水底实时重组彩虹焦散。
- **[折痕记忆 Crease Memory](https://artifact.luomo.moe/six-matters/#/crease-memory)**：用自研 3D XPBD 薄壳求解器模拟棉纸——划下山折、谷折，提拉纸角翻出朱砂背面，就算后来“压平”，纸面依然会保留塑性折痕。
- **[银盐暗房 Silver Halide](https://artifact.luomo.moe/six-matters/#/silver-halide)**：还原完整三幕暗房流程：先摆标本盲曝，再浸入显影液摇晃药盘看影像一点点浮现，必须在全黑之前抢按 `F` 投入定影液、开白灯挂上晾干夹。
- **[磁流对峙 Ferrofluid Dish](https://artifact.luomo.moe/six-matters/#/ferrofluid-dish)**：3D 隐式曲面光线步进模拟 {% hint 'Rosensweig 尖峰' '铁磁流体在强磁场下因磁场力、重力与表面张力竞争而形成的规则尖刺阵列' %}。拖动红（N）/蓝（S）磁极靠近，异极会拉起共振液桥，同极则会硬生生把液面撕成干涸的不锈钢裂谷。
- **[曲率赋格 Geodesic Fugue](https://artifact.luomo.moe/six-matters/#/geodesic-fugue)**：在 `96×96` 弹性引力膜上长按压出深浅不一的引力井，再弹射黄铜球与玻璃球，小球每穿过一道等高线就会触发纯律泛音与声律扩散光环。

### Vol.02 & Vol.01 · The Art of the Web 两代六品类命题对比

这两期最有意思的地方在于**「同题竞技」**：两套展厅分别由 **Gemini 4 Neon xHigh（Vol.02）** 和 **Claude Fable 5.2 Max（Vol.01）** 完成，面对的是完全一致的六个网站品类——高端硬件、实验作品集、科研工作台、日系视觉小说、沉浸式科普展、文化品牌——却长出了截然不同的灵魂。

{% gallery %}
![Vol.02 KŌDŌ M-01 鼓動：京都声学磁悬浮节拍器](/images/artifact/v2-kodo.webp "Vol.02 · 01 KŌDŌ M-01 鼓動")
![Vol.02 活字震颤 TYPE TREMOR：凸版校样与红蓝套印](/images/artifact/v2-tremor.webp "Vol.02 · 02 活字震颤 TYPE TREMOR")
![Vol.02 HELIOS-IV 日冕极紫外观测台](/images/artifact/v2-helios.webp "Vol.02 · 03 HELIOS-IV 日冕观测台")
![Vol.02 潮汐邮局 1998：濑户内海竖排视觉小说](/images/artifact/v2-shiokaze.webp "Vol.02 · 04 潮汐邮局 1998")
![Vol.02 深渊分层 PELAGIC DESCENT：万米海沟垂直下潜](/images/artifact/v2-pelagic.webp "Vol.02 · 05 深渊分层")
![Vol.02 窯・KAMA 柴烧器物志：18米龙窑火路釉色模拟](/images/artifact/v2-kama.webp "Vol.02 · 06 窯・KAMA 柴烧器物志")
{% endgallery %}

{% gallery %}
![Vol.01 GNOMON 晷：用 Three.js 太阳位置公式记录一天光影](/images/artifact/v1-gnomon.webp "Vol.01 · 01 GNOMON 晷")
![Vol.01 ONE SHEET 一张纸：三色墨辊实验性设计作品集](/images/artifact/v1-onesheet.webp "Vol.01 · 02 ONE SHEET 一张纸")
![Vol.01 初动 FIRST MOTION：六台站地震波定位工作台](/images/artifact/v1-firstmotion.webp "Vol.01 · 03 初动 FIRST MOTION")
![Vol.01 黄昏、忘れ物係にて：深夜站台的提灯记忆](/images/artifact/v1-tasogare.webp "Vol.01 · 04 黄昏、忘れ物係にて")
![Vol.01 Klangfiguren 可见之声：克拉尼振动沙板](/images/artifact/v1-klang.webp "Vol.01 · 05 Klangfiguren 可见之声")
![Vol.01 沉青：传统靛蓝扎染氧化变色模拟](/images/artifact/v1-chenqing.webp "Vol.01 · 06 沉青")
{% endgallery %}

随便挑两对同题对照，那种“不同画师同题作画”的趣味一下子就出来了：

- **科研工作台**：Vol.02 做了瑞士天文台风格的 **[HELIOS-IV 日冕观测台](https://artifact.luomo.moe/art-of-the-web-2/works/03-helios/index.html)**，带一键暗室红光夜视模式和 GOES 耀斑刷选；Vol.01 做了 **[初动 FIRST MOTION](https://artifact.luomo.moe/art-of-the-web/works/first-motion/)**，打开页面就会重演一次地震——P 波先到、S 波后到，六个台站依次知道，再用 {% hint 'STFT 时频图' 'Short-Time Fourier Transform，短时傅里叶变换，用于观察地震波频率随时间的变化' %} 和网格搜索算出震中。
- **日系视觉小说专题站**：Vol.02 是 **[潮汐邮局 1998](https://artifact.luomo.moe/art-of-the-web-2/works/04-shiokaze/index.html)**，把濑户内海退潮时露出的无人岬邮局做成了竖排文学构图与多分支序章；Vol.01 是 **[{黄昏、忘れ物係にて|たそがれ、わすれものがかりにて}](https://artifact.luomo.moe/art-of-the-web/works/tasogare/)**，站台已是深夜，只有提灯照亮的那一圈还停在黄昏里。{% spoiler style:blur 悄悄剧透一个小彩蛋：关掉页面过一会儿再回来，站台上的失物招领处真的会通过 localStorage 多收一件属于你的东西。 %}
- **沉浸式科普与文化品牌**：Vol.02 带来万米海沟逐层熄灭光谱的 **[深渊分层](https://artifact.luomo.moe/art-of-the-web-2/works/05-pelagic/index.html)** 与 18 米龙窑火路釉色模拟器 **[{窯|かま}・KAMA](https://artifact.luomo.moe/art-of-the-web-2/works/06-kama/index.html)**（以及京都磁悬浮节拍器 **[KŌDŌ M-01 {鼓動|こどう}](https://artifact.luomo.moe/art-of-the-web-2/works/01-kodo/index.html)**）；Vol.01 则拿出了用指尖按住振动板就能画出 {% hint '克拉尼图形' '1787 年由恩斯特·克拉尼发现的驻波节线现象：细沙会聚集在金属板不振动的节点线上' %} 的 **[Klangfiguren 可见之声](https://artifact.luomo.moe/art-of-the-web/works/klang/)**，以及还原“布出缸是黄绿、晾久才氧化变蓝”的 **[沉青](https://artifact.luomo.moe/art-of-the-web/works/chenqing/)**。

### 专题 · 纵深实验室（Opus 5.5 Medium）

最后这一组最轻巧，却很适合前端开发者直接右键看源码——四件作品全部只靠**原生 CSS 3D 变换（`perspective`、`translateZ`、`preserve-3d`）和几十行原生 JavaScript**，就做出了非常丝滑的空间景深：

{% gallery %}
![《英仙座之夜》：三层星空视差与 3D 轨道仪](/images/artifact/dl-observatory.webp "01 英仙座之夜")
![《K68 分层结构》：机械键盘滚动驱动爆炸视图](/images/artifact/dl-keyboard.webp "02 K68 分层结构")
![《海岸线十帧》：沿 Z 轴推进的 3D 摄影走廊](/images/artifact/dl-corridor.webp "03 海岸线十帧")
![《雾山茶事》：剪纸群山视差、立体书与可旋转茶盒](/images/artifact/dl-tea.webp "04 雾山茶事")
{% endgallery %}

从三层星空视差的 **[英仙座之夜](https://artifact.luomo.moe/observatory.html)**、随滚轮层层炸开的 **[K68 分层结构](https://artifact.luomo.moe/keyboard.html)**，到沿 Z 轴漫步的 **[海岸线十帧](https://artifact.luomo.moe/corridor.html)** 和能像立体书一样翻折立起的 **[雾山茶事](https://artifact.luomo.moe/tea.html)**，证明了“有空间感的网页”未必非得背上一整个 3D 引擎。

---

## 逛完 34 件之后：五款 AI 的「性格剖面」

把 34 件作品摊在一张桌子上横向对比，你会发现不同模型在创意编程上的倾向非常鲜明。我把自己的体感整理进了下面的标签页，切换着看会很有意思：

{% tabs artifact-models,1 %}
<!-- tab Claude Opus 5.5 Max@fas fa-wand-magic-sparkles -->
**代表展厅**：Vol.05《六种因果》（6 件）

- **最突出的气质**：**概念先行，极度克制的诗意**。它最擅长把一个抽象物理命题浓缩成一句十几个字的话（比如“你画结果，玻璃去找原因”），然后把所有 UI 按钮削减到只剩动词本身。
- **工程偏好**：偏爱零运行时依赖的原生实现，连过场动画都自己写（在《六种因果》目录点击任意作品，展签会平滑放大成全屏幕布再切页），细节非常讲究。
<!-- endtab -->
<!-- tab GPT-6.2 Astra Ultra@fas fa-drafting-compass -->
**代表展厅**：Vol.04《余态 / Afterform》（6 件）

- **最突出的气质**：**策展人式的整体感与版画秩序**。六件作品就像同一场实体美术馆特展里的六个展柜，色调、题签、导航栏、观展说明和“复位/返回目录”的交互语汇高度统一。
- **工程偏好**：喜欢把复杂过程沉淀成“可留存的印记”——无论是岩芯断面、套印叠影还是示波管轨迹，都强调操作之后留在画布上的余韵。
<!-- endtab -->
<!-- tab Gemini 4 Neon xHigh@fas fa-cubes -->
**代表展厅**：Vol.03《六物工坊》 & Vol.02《The Art of the Web II》（共 12 件）

- **最突出的气质**：**高密度材质感 + 硬核图形学推进力**。给它一个场景，它会把物理细节、声学合成、多模式切换和视觉质感一次性拉满（3D 体素光线步进、13 万光子泼溅、XPBD 纸面、暗房药液波动全都能啃下来）。
- **工程偏好**：Vol.03 的整个构建管线非常工程化，自带 TypeScript + Vite 打包和 Playwright 多视口实机巡检脚本，属于“既要好看又要可验证”的实干派。
<!-- endtab -->
<!-- tab Claude Fable 5.2 Max@fas fa-feather-pointed -->
**代表展厅**：Vol.01《The Art of the Web》（6 件）

- **最突出的气质**：**叙事温度与“留白感”**。每一件作品标题下面都有一句轻声的“请你：……”，像朋友递给你一盏灯或一把沙，而不是一份冷冰冰的功能说明书。
- **工程偏好**：不炫技，但极其擅长把小巧的技术点（双图遮罩、`localStorage` 时间差、程序化扎染氧化）和情绪体验严丝合缝地绑在一起。
<!-- endtab -->
<!-- tab Opus 5.5 Medium@fas fa-layer-group -->
**代表展厅**：纵深实验室（4 件）

- **最突出的气质**：**轻量精准的工匠路线**。不搬大炮，只靠原生 CSS 3D 与干净的指针/滚动映射就把四个常见商业落地页类型做出惊艳的纵深感。
- **工程偏好**：代码极易阅读与二次复用，拿来当 CSS 3D 视差的教学样本再合适不过。
<!-- endtab -->
{% endtabs %}

---

## 34 件作品全目录与直达传送门

如果你想一口气把整座展馆刷完，下面这份折叠索引把全部 34 件作品的直达地址和核心玩法都收在了一起，按需点开就行：

{% hideToggle 展开 34 件作品完整目录与玩法速查,#3b5b8c,#ffffff %}

| 展厅 | 序号 | 作品名 | 生成模型 | 核心玩法 / 看点 |
| :--- | :--- | :--- | :--- | :--- |
| **Vol.05 六种因果** | 01 | [迟光 Belated Light](https://artifact.luomo.moe/six-causes/works/late-light/) | Claude Opus 5.5 Max | 调慢光速、超光速拖灯看马赫锥、凝固漫游 |
| Vol.05 | 02 | [引光 Drawn Light](https://artifact.luomo.moe/six-causes/works/drawn-light/) | Claude Opus 5.5 Max | 在纸上画光斑，玻璃实时反求曲面与光路 |
| Vol.05 | 03 | [雪笺 Letters of Snow](https://artifact.luomo.moe/six-causes/works/snow-letter/) | Claude Opus 5.5 Max | 拖天气图、按住呵气长冰晶，落定后读信 |
| Vol.05 | 04 | [张弦 Taut](https://artifact.luomo.moe/six-causes/works/taut/) | Claude Opus 5.5 Max | 拨张拉整体弦、拖节点变调、剪断并接回 |
| Vol.05 | 05 | [缓水急石 Slow Water, Sudden Stone](https://artifact.luomo.moe/six-causes/works/slow-stone/) | Claude Opus 5.5 Max | WebGPU 非牛顿流体：慢搅为水、猛击成石 |
| Vol.05 | 06 | [倒悬 Hang to Stand](https://artifact.luomo.moe/six-causes/works/hang/) | Claude Opus 5.5 Max | 悬链挂坠后一键翻转成石拱亭并走入漫游 |
| **Vol.04 余态** | 07 | [断层书 Fault Folio](https://artifact.luomo.moe/afterform/works/fault/) | GPT-6.2 Astra Ultra | 拉开岩芯阅读错位层理 |
| Vol.04 | 08 | [借光池 Light Well](https://artifact.luomo.moe/afterform/works/light/) | GPT-6.2 Astra Ultra | 扰动池面让两道水光在池底相遇 |
| Vol.04 | 09 | [逆梭 Bias Loom](https://artifact.luomo.moe/afterform/works/loom/) | GPT-6.2 Astra Ultra | 先提综再打纬，手势织出经纬纹样 |
| Vol.04 | 10 | [影的复数 Shadow Register](https://artifact.luomo.moe/afterform/works/shadow/) | GPT-6.2 Astra Ultra | 移动光源多层套印不同时刻的投影 |
| Vol.04 | 11 | [夜渡 Night Ferry](https://artifact.luomo.moe/afterform/works/ferry/) | GPT-6.2 Astra Ultra | 港口布标观察多班渡船交错航迹 |
| Vol.04 | 12 | [拍频室 Beat Chamber](https://artifact.luomo.moe/afterform/works/beat/) | GPT-6.2 Astra Ultra | 微调频偏生成示波管声学相位线谱 |
| **Vol.03 六物工坊** | 13 | [风蚀岩层 Aeolian Strata](https://artifact.luomo.moe/six-matters/#/aeolian-strata) | Gemini 4 Neon xHigh | 84³ 体素光线步进，喷射风沙吹穿岩碑 |
| Vol.03 | 14 | [焦散织光 Caustic Basin](https://artifact.luomo.moe/six-matters/#/caustic-basin) | Gemini 4 Neon xHigh | 拖动棱镜透镜与波纹水面重组色散焦散 |
| Vol.03 | 15 | [折痕记忆 Crease Memory](https://artifact.luomo.moe/six-matters/#/crease-memory) | Gemini 4 Neon xHigh | XPBD 3D 棉纸划山谷折、翻折朱砂背并留痕 |
| Vol.03 | 16 | [银盐暗房 Silver Halide](https://artifact.luomo.moe/six-matters/#/silver-halide) | Gemini 4 Neon xHigh | 暗室盲曝、摇晃显影液与定影晾晒印样 |
| Vol.03 | 17 | [磁流对峙 Ferrofluid Dish](https://artifact.luomo.moe/six-matters/#/ferrofluid-dish) | Gemini 4 Neon xHigh | 异极液桥、同极斥力裂谷与 Rosensweig 尖峰 |
| Vol.03 | 18 | [曲率赋格 Geodesic Fugue](https://artifact.luomo.moe/six-matters/#/geodesic-fugue) | Gemini 4 Neon xHigh | 弹性引力井弹射轨道触发纯律泛音光环 |
| **Vol.02 Art of the Web II** | 19 | [KŌDŌ M-01 鼓動](https://artifact.luomo.moe/art-of-the-web-2/works/01-kodo/index.html) | Gemini 4 Neon xHigh | 磁悬浮节拍器、黄铜砝码调速与三材质声腔 |
| Vol.02 | 20 | [活字震颤 TYPE TREMOR](https://artifact.luomo.moe/art-of-the-web-2/works/02-type-tremor/index.html) | Gemini 4 Neon xHigh | 凸版校样、红蓝套印、物理字体力场与 SVG 导出 |
| Vol.02 | 21 | [HELIOS-IV 日冕观测台](https://artifact.luomo.moe/art-of-the-web-2/works/03-helios/index.html) | Gemini 4 Neon xHigh | 四波段日珥成像、耀斑刷选与暗室红光夜视 |
| Vol.02 | 22 | [潮汐邮局 1998](https://artifact.luomo.moe/art-of-the-web-2/works/04-shiokaze/index.html) | Gemini 4 Neon xHigh | 濑户内海竖排视觉小说、潮汐光影与多分支试玩 |
| Vol.02 | 23 | [深渊分层 PELAGIC DESCENT](https://artifact.luomo.moe/art-of-the-web-2/works/05-pelagic/index.html) | Gemini 4 Neon xHigh | 10,984 米垂直下潜、光谱逐层熄灭与深海声纳 |
| Vol.02 | 24 | [窯・KAMA 柴烧器物志](https://artifact.luomo.moe/art-of-the-web-2/works/06-kama/index.html) | Gemini 4 Neon xHigh | 18 米龙窑火路釉色实时模拟与私人茶席配器 |
| **Vol.01 Art of the Web** | 25 | [GNOMON 晷](https://artifact.luomo.moe/art-of-the-web/works/gnomon/) | Claude Fable 5.2 Max | Three.js 太阳位置公式与不可收回的时间光点 |
| Vol.01 | 26 | [ONE SHEET 一张纸](https://artifact.luomo.moe/art-of-the-web/works/one-sheet/) | Claude Fable 5.2 Max | 换墨辊三色套印作品集、可变字体与洗辊费设定 |
| Vol.01 | 27 | [初动 FIRST MOTION](https://artifact.luomo.moe/art-of-the-web/works/first-motion/) | Claude Fable 5.2 Max | 地震 P/S 波重演、六台站定位与 STFT 时频图 |
| Vol.01 | 28 | [黄昏、忘れ物係にて](https://artifact.luomo.moe/art-of-the-web/works/tasogare/) | Claude Fable 5.2 Max | 深夜站台提灯遮罩、对话引擎与回访彩蛋 |
| Vol.01 | 29 | [Klangfiguren 可见之声](https://artifact.luomo.moe/art-of-the-web/works/klang/) | Claude Fable 5.2 Max | 指尖按住振动板生成实时克拉尼沙线与声场 |
| Vol.01 | 30 | [沉青](https://artifact.luomo.moe/art-of-the-web/works/chenqing/) | Claude Fable 5.2 Max | 蓝染入缸计数与出缸后实时氧化显蓝着色器 |
| **纵深实验室** | 31 | [英仙座之夜](https://artifact.luomo.moe/observatory.html) | Opus 5.5 Medium | 三层星空视差 + `preserve-3d` 轨道仪 |
| 纵深实验室 | 32 | [K68 分层结构](https://artifact.luomo.moe/keyboard.html) | Opus 5.5 Medium | 滚动驱动 `translateZ` 机械键盘六层爆炸图 |
| 纵深实验室 | 33 | [海岸线十帧](https://artifact.luomo.moe/corridor.html) | Opus 5.5 Medium | 沿 Z 轴摄像机推进的 3D 影展走廊 |
| 纵深实验室 | 34 | [雾山茶事](https://artifact.luomo.moe/tea.html) | Opus 5.5 Medium | 剪纸群山视差、立体书翻折与可拖动 3D 茶盒 |

{% endhideToggle %}

---

## 写在最后：把“能跑的 demo”变成“值得逛的展厅”

做完这 34 件实验之后，我最大的感受其实不是“AI 写前端有多快”，而是**网页本身依然是最迷人的个人创作媒介**——只要一个链接，不需要下载几百兆安装包，不需要折腾环境，别人点开就能在自己的屏幕里摸到一片被风吹穿的砂岩、一盘起刺的磁流体，或者一间光速只有几米每秒的厅堂。

整个合集已经作为静态站点托管在 [artifact.luomo.moe](https://artifact.luomo.moe/)，同时也接入了本站的 [项目档案馆](/projects/) 与 [洛墨云舰桥](/cloud/)。如果逛完以后你最喜欢哪一件，或者有什么想看 AI 挑战的新题目，欢迎直接在评论区告诉我～

{% btn https://artifact.luomo.moe/,立刻逛逛 artifact.luomo.moe,fas fa-rocket,blue center larger %}
{% btn https://artifact.luomo.moe/six-causes/,直达 Vol.05 六种因果,fas fa-atom,purple larger %}
{% btn https://artifact.luomo.moe/six-matters/,直达 Vol.03 六物工坊,fas fa-flask,green larger %}
{% btn https://github.com/Amahane-Hikari/luomo-artifact,查看开源仓库,fab fa-github,orange larger %}

{% note primary flat %}
**作品与图片说明**：本文封面图由 `artifact.luomo.moe` 六组展厅中各选取一件代表作品（《迟光》《借光池》《焦散织光》《KŌDŌ M-01 鼓動》《Klangfiguren 可见之声》《英仙座之夜》）拼合而成；文中所有展品预览图均取自自有项目 [Amahane-Hikari/luomo-artifact](https://github.com/Amahane-Hikari/luomo-artifact)，各专题均标注对应生成模型署名与开源许可。
{% endnote %}
