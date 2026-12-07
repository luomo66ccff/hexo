---
title: 项目档案馆 · Project Archive
description: 洛墨的云服务、AI 智能体、前端实验与开发项目档案，查看项目介绍、技术栈和公开入口。
date: 2026-06-25 00:00:00
updated: 2026-12-07 00:00:00
type: projects
comments: false
aside: false
top_img: false
---

<div class="luomo-hero">
  <p class="luomo-hero-sub">每一个服务与实验，都是洛墨云世界中的一枚星标。</p>
</div>

<div class="projects-filter">
  <button class="filter-btn active" data-filter="all">全部</button>
  <button class="filter-btn" data-filter="cloud">云服务</button>
  <button class="filter-btn" data-filter="ai">AI 智能体</button>
  <button class="filter-btn" data-filter="lab">实验项目</button>
  <button class="filter-btn" data-filter="blog">博客系统</button>
  <button class="filter-btn" data-filter="misc">素材与工具</button>
</div>

<div class="projects-grid">

<div class="project-card" data-category="cloud">
  <div class="project-card-header">
    <h3 class="project-name">Luomo Home</h3>
    <span class="project-status status-online">● 运行中</span>
  </div>
  <p class="project-desc">洛墨站 · 夜行线个人主页，以夜行列车与 Live2D 伙伴串起自托管服务入口、项目星图与风景。</p>
  <div class="project-tags">
    <span class="tech-tag">Next.js</span>
    <span class="tech-tag">React</span>
    <span class="tech-tag">TypeScript</span>
    <span class="tech-tag">PixiJS</span>
  </div>
  <a class="project-link" href="https://luomo.moe" target="_blank" rel="noopener">→ 访问主页</a>
</div>

<div class="project-card" data-category="cloud">
  <div class="project-card-header">
    <h3 class="project-name">LuomoOps</h3>
    <span class="project-status status-online">● 运行中</span>
  </div>
  <p class="project-desc">监控空间站与个人运维中枢：提供四舱节点实时遥测、月历式历史状态，以及可切换的实时行情 K 线皮肤。</p>
  <div class="project-tags">
    <span class="tech-tag">FastAPI</span>
    <span class="tech-tag">SQLite</span>
    <span class="tech-tag">Docker</span>
    <span class="tech-tag">Tailscale</span>
  </div>
  <a class="project-link" href="https://ops.luomo.moe" target="_blank" rel="noopener">→ 访问服务</a>
</div>

<div class="project-card" data-category="cloud">
  <div class="project-card-header">
    <h3 class="project-name">LuomoFile Hub</h3>
    <span class="project-status status-online">● 运行中</span>
  </div>
  <p class="project-desc">「文件星港」自托管文件中枢：默认私有、按需签名分享，支持本地 / COS / R2 多后端、个人相册与订阅管理。</p>
  <div class="project-tags">
    <span class="tech-tag">FastAPI</span>
    <span class="tech-tag">SQLite</span>
    <span class="tech-tag">COS</span>
    <span class="tech-tag">R2</span>
    <span class="tech-tag">Docker</span>
  </div>
  <a class="project-link" href="https://file.luomo.moe" target="_blank" rel="noopener">→ 访问服务</a>
</div>

<div class="project-card" data-category="cloud">
  <div class="project-card-header">
    <h3 class="project-name">LuomoAPI Hub</h3>
    <span class="project-status status-online">● 运行中</span>
  </div>
  <p class="project-desc">洛墨站「夜行线」API 换乘枢纽：统一管理模型线路、受控密钥、额度计费与 SSRF 加固的公开网关。</p>
  <div class="project-tags">
    <span class="tech-tag">FastAPI</span>
    <span class="tech-tag">SQLite</span>
    <span class="tech-tag">API Gateway</span>
    <span class="tech-tag">SSRF Hardened</span>
  </div>
  <a class="project-link" href="https://api.luomo.moe" target="_blank" rel="noopener">→ 访问服务</a>
</div>

<div class="project-card" data-category="lab">
  <div class="project-card-header">
    <h3 class="project-name">Luomo Artifact</h3>
    <span class="project-status status-online">● 运行中</span>
  </div>
  <p class="project-desc">六组共 34 件多模型 AI 独立网页数字艺术作品集，涵盖实时物理、光学折射、声律场与原生 CSS 3D 纵深实验。</p>
  <div class="project-tags">
    <span class="tech-tag">WebGL2</span>
    <span class="tech-tag">WebGPU</span>
    <span class="tech-tag">Three.js</span>
    <span class="tech-tag">CSS 3D</span>
  </div>
  <a class="project-link" href="https://artifact.luomo.moe" target="_blank" rel="noopener">→ 进入展厅</a>
</div>

<div class="project-card" data-category="lab">
  <div class="project-card-header">
    <h3 class="project-name">Design Atlas</h3>
    <span class="project-status status-online">● 运行中</span>
  </div>
  <p class="project-desc">零运行时依赖的前端设计工作台：内置 80 个网站案例、实时主题编辑预览、模块拼装与源码一键导出。</p>
  <div class="project-tags">
    <span class="tech-tag">JavaScript</span>
    <span class="tech-tag">Design System</span>
    <span class="tech-tag">Offline First</span>
  </div>
  <a class="project-link" href="https://design-atlas-gold.vercel.app" target="_blank" rel="noopener">→ 打开工作台</a>
</div>

<div class="project-card" data-category="ai">
  <div class="project-card-header">
    <h3 class="project-name">Amahane Hikari Live2D</h3>
    <span class="project-status status-online">● 开源 · 115★</span>
  </div>
  <p class="project-desc">AI 主导制作与工程化的 Live2D 角色项目：含 MIT TypeScript/WebGL 预览器、自动化回归工具与可复用制作 Skill。</p>
  <div class="project-tags">
    <span class="tech-tag">Codex</span>
    <span class="tech-tag">Live2D</span>
    <span class="tech-tag">TypeScript</span>
    <span class="tech-tag">WebGL</span>
  </div>
  <a class="project-link" href="https://github.com/luomo66ccff/Amahane-Hikari-Live2D" target="_blank" rel="noopener">→ 查看仓库</a>
</div>

<div class="project-card" data-category="ai">
  <div class="project-card-header">
    <h3 class="project-name">ReflexMesh</h3>
    <span class="project-status status-building">● 实验中</span>
  </div>
  <p class="project-desc">跨 Agent 宿主的语义决策契约与持久化证据层，兼容 Codex、Claude Code 与 DeepSeek Harness。</p>
  <div class="project-tags">
    <span class="tech-tag">MCP</span>
    <span class="tech-tag">Hooks</span>
    <span class="tech-tag">Agent Harness</span>
  </div>
  <a class="project-link" href="https://github.com/luomo66ccff/reflexmesh" target="_blank" rel="noopener">→ 查看仓库</a>
</div>

<div class="project-card" data-category="misc">
  <div class="project-card-header">
    <h3 class="project-name">1000亿分之一 · 迷因扩展</h3>
    <span class="project-status status-online">● 开源可用</span>
  </div>
  <p class="project-desc">单文件离线网页抽卡游戏扩展版：收录 50 张中文网络迷因卡、108 张二次元角色卡、像素卡牌工坊与 PWA 离线支持。</p>
  <div class="project-tags">
    <span class="tech-tag">HTML</span>
    <span class="tech-tag">PWA</span>
    <span class="tech-tag">Pixel Art</span>
  </div>
  <a class="project-link" href="https://github.com/luomo66ccff/100bcards-meme" target="_blank" rel="noopener">→ 查看仓库</a>
</div>

<div class="project-card" data-category="misc">
  <div class="project-card-header">
    <h3 class="project-name">Error Gallery</h3>
    <span class="project-status status-online">● 可访问</span>
  </div>
  <p class="project-desc">HTTP 错误页、Cloudflare 错误页与二次元错误页素材系统。</p>
  <div class="project-tags">
    <span class="tech-tag">HTML</span>
    <span class="tech-tag">CSS</span>
    <span class="tech-tag">JS</span>
    <span class="tech-tag">Cloudflare</span>
  </div>
  <a class="project-link" href="https://error.luomo.moe" target="_blank" rel="noopener">→ 访问服务</a>
</div>

<div class="project-card" data-category="blog">
  <div class="project-card-header">
    <h3 class="project-name">Blog Star Harbor</h3>
    <span class="project-status status-online">● 持续维护</span>
  </div>
  <p class="project-desc">当前 Hexo 博客，作为洛墨云世界的内容入口与日志档案馆。你正在看的就是这里。</p>
  <div class="project-tags">
    <span class="tech-tag">Hexo</span>
    <span class="tech-tag">Butterfly</span>
    <span class="tech-tag">Swarm Rebuild</span>
    <span class="tech-tag">Vercel</span>
  </div>
  <a class="project-link" href="https://blog.luomo.moe" target="_blank" rel="noopener">→ 访问服务</a>
</div>

</div>

<div class="luomo-section-footer">
  <p>—— 每一行代码都是一束微光，汇聚成这片星港 ——</p>
</div>
