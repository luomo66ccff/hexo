---
title: 航行日志 · Build Log
description: 洛墨云上项目的构建与维护记录，记录博客、云服务和开发项目的更新。
date: 2026-06-25 00:00:00
updated: 2026-12-07 00:00:00
type: build-log
comments: false
aside: false
top_img: false
---

<div class="luomo-hero">
  <p class="luomo-hero-sub">把每一次构建、修复与重启，记录成通往群星的轨迹。</p>
</div>

<section id="build-log-merges" hidden>
  <h2>GitHub 合并记录</h2>
  <div class="timeline"></div>
</section>

<div class="timeline">

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-12-07</div>
    <div class="timeline-content"><h3>AI 艺术策展长文上线、开屏源码入库与星港页面刷新</h3><p>发布 <a href="/posts/a34e2026.html">artifact.luomo.moe 34 件 AI 网页艺术策展手记</a>；将线上光标施工队（Swarm Rebuild t017）的开屏脚本与样式完整同步回 Git 主仓，恢复 Git 自动部署链路；清理已退役的 ATRI API 入口，并在 <a href="/projects/">项目档案馆</a>、<a href="/cloud/">云舰桥</a> 与 <a href="/status/">状态页</a> 接入 Luomo Artifact、Design Atlas、Amahane Hikari Live2D 等近期新星标。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-11-08</div>
    <div class="timeline-content"><h3>恢复 3× 整页搭建</h3><p>开屏和重播重新以 3× 搭建整页，随绘制进度自动向下滚动。评论等内容补载使页面变高时，搭建完成后会按实际高度对齐页尾。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-11-08</div>
    <div class="timeline-content"><h3>开屏搭建收束到当前屏幕</h3><p>光标只搭建打开时可见的区域，完成后在原位置进入可操作的页面，继续往下可以自由滚动。默认搭建速度调为 2×，让每一步更容易看清。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-11-07</div>
    <div class="timeline-content"><h3>光标搭建的封面与布局修复</h3><p>校准封面图片、圆角和渐变的位置，恢复阅读按钮、个人卡片与星港入口的图标。修复侧栏标题的意外换行，分类计数、归档年份和 404 数字在搭建时使用主题色，进入页面后呈现渐变。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-11-06</div>
    <div class="timeline-content"><h3>光标施工队开屏上线</h3><p>博客先播放开屏，再由彩色光标逐步搭建整页。支持提前跳过渲染，完成后可继续操作页面，也可以手动关闭跟随光标。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-11-05</div>
    <div class="timeline-content"><h3>友链邻居与交换引导更新</h3><p>按对方公布的站点名称、描述与头像加入「万物皆可写」。<a href="/link/#friend-guide">友链页</a>补充本站资料卡、可复制的资料与申请模板、Butterfly 配置和留言入口，方便交换友链及后续更新信息。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-11-05</div>
    <div class="timeline-content"><h3>访客星图悬浮信息完善</h3><p>鼠标移到访客圆点时，显示对应国家或地区与访客人数。悬停期间暂停地球自转，方便查看；提示会随地图重绘更新，并限制在卡片内，拖动或移开鼠标后收起。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-10-21</div>
    <div class="timeline-content"><h3>Minecraft 启动器教程与友链更新</h3><p>发布 <a href="/posts/a7c12026.html">PCL、HMCL 下载调整后的应对教程</a>，按不同安装状态整理操作方法；同步更新阳的小站友链域名。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-10-19</div>
    <div class="timeline-content"><h3>访客星图接入真实统计与世界地图</h3><p>侧栏改用自绘地球，从 Vercel Web Analytics 读取按国家和地区汇总的访客数，以圆点大小与航线展示来访分布。加入 Natural Earth 陆地与海岸线，统计包含当日访问；数据暂不可用时显示明确状态。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-10-19</div>
    <div class="timeline-content"><h3>「夜航书」首页与阅读体验上线</h3><p>升级至 Hexo 8.1.2 与 Butterfly 5.7.0，首页加入封面故事、刊号条和星港索引，页脚改为手帐落款。文章页补充阅读进度、目录导航、命令面板与换页转场，归档、标签和分类统一为航线日志样式，并加入结构化数据。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-10-18</div>
    <div class="timeline-content"><h3>星港手帐视觉改版与图片署名</h3><p>重建独立的样式层，统一纸面底色、三色强调、深浅配色与侧栏布局。压缩站内图片、补充 404 页面和安全响应头；第三方横幅增加署名与 <a href="/image-credits/">图片来源页</a>，自有图片保留原样。评论区接入 Turnstile，并修复连续评论时的验证问题。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-10-14</div>
    <div class="timeline-content"><h3>域名建站、社区与网络工具教程更新</h3><p>10 月陆续发布 FlClash 的 Windows 与安卓使用指南、三月第七站社区介绍，以及从购买域名到配置 DNS、HTTPS 的零基础建站教程，补齐上手步骤与常见问题。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-10-11</div>
    <div class="timeline-content"><h3>搜索导航与服务状态修复</h3><p>恢复博客搜索和导航行为，修复云服务状态展示，保留旧版音乐播放器的页面导航。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-08-08</div>
    <div class="timeline-content"><h3>部署实战文章与站点维护</h3><p>8 月发布雾港档案、HotAPI 和本站 Hexo + GitHub + Vercel 的部署实战文章。修复黑屏、文章排版与页头返回首页的问题，清理旧离线缓存，并完善 Vercel 的路由和 pnpm 工作区配置。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-06</div>
    <div class="timeline-content"><h3>博客页脚备案显示修复</h3><p>修复了页脚备案信息中间的破损图片，改用纯文字链接，版权年份更新至 2026。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-06</div>
    <div class="timeline-content"><h3>LuomoFile Hub 上传流程优化</h3><p>优化了文件上传接口的响应速度与错误处理，增加了文件标签管理功能。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-06</div>
    <div class="timeline-content"><h3>Ops 面板新增公开状态接口</h3><p>LuomoOps 运维面板新增公开状态 API，可在博客云舰桥页面中展示各服务运行状态。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-06</div>
    <div class="timeline-content"><h3>Error Gallery 错误页素材站上线</h3><p>HTTP 错误页与 Cloudflare 定制页素材系统正式上线，支持二次元风格自定义。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-06</div>
    <div class="timeline-content"><h3>贪吃蛇课程设计文档完成</h3><p>完成了 Python 贪吃蛇课程设计项目，包含完整文档、代码与演示。</p></div>
</div>

<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-date">2026-06</div>
    <div class="timeline-content"><h3>博客「洛墨云上星港」主题改版</h3><p>全面替换为自定义星海风格，新增项目星图、云舰桥、航行日志页面，统一视觉语言。</p></div>
</div>

</div>

<div class="luomo-section-footer">
  <p>—— 每一次构建，都是一次跃迁 ——</p>
</div>

<script src="/js/luomo-build-log.js?v=20261107" data-pjax></script>
