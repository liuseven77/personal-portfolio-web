# 个人作品集网站 — 产品需求文档 (PRD)

> 版本: v1.1\
> 日期: 2026-07-29\
> 状态: 待开发\
> 基于: `RESEARCH.md` 研究结论

---

## 一、产品概述

### 1.1 产品定位

一个展示个人技术能力、项目成果和职业经历的个人作品集网站。本身即为一件作品——通过混合设计风格、丰富的微交互和视觉特效，在 3 秒内抓住访客注意力，并完整传达个人品牌。

### 1.2 核心目标

- **第一印象**: 首屏 3 秒内建立"专业 × 创意"的形象
- **作品展示**: 清晰呈现 3–6 个精选项目，降低理解成本
- **转化路径**: 引导访客完成"了解 → 认可 → 联系"的自然流程
- **技术力证明**: 网站本身就是技术能力的直接证据

### 1.3 目标用户

- 技术招聘方（HR、技术负责人、猎头）
- 潜在合作者/客户
- 技术社区同行

---

## 二、设计方向: 混合风格 (方向 F)

### 2.1 总体策略

各功能区域采用最适合该内容的设计风格，**由统一的配色系统和字体串联**，在丰富与克制之间取得平衡。

### 2.2 各区域风格映射

| 区域 | 风格 | 说明 |
| --- | --- | --- |
| **Hero** | 粒子/Canvas 背景 + 3D 元素 + 打字机效果 | 视觉冲击力第一优先 |
| **Skills** | Bento Grid 卡片 | 模块化、清晰、可扫读 |
| **Projects** | 卡片网格 + hover 预览动画 | 信息密度适中，hover 揭示更多 |
| **About** | 暗色底 + 插图 + 大段留白 | 让文字"呼吸" |
| **Experience** | 时间线 | 线性叙事，清晰可循 |
| **Contact** | 简洁表单 + Lottie 装饰 | 功能性为主，点缀动效 |
| **全局** | 暗色主题 + 微交互 + 滚动画 | 贯穿始终的质感 |

---

## 三、功能需求

### 3.1 必备模块

#### M1 — 导航栏 (Navigation)

- **位置**: 固定在页面顶部（sticky），滚动时背景由透明 → 半透明模糊
- **内容**: Logo/姓名 + 分区锚点链接（About / Skills / Projects / Experience / Contact）
- **移动端**: 汉堡菜单折叠
- **行为**:
  - 平滑滚动到对应锚点
  - 当前可视区域对应菜单项高亮
  - 滚动时导航条出现毛玻璃背景（glassmorphism）

#### M2 — Hero 首屏

- **布局**: 全屏高度、居中排版
- **内容**:
  - 粒子/Canvas 动态背景（tsParticles 或自定义 Canvas）
  - 3D 装饰元素（Three.js / Spline 嵌入，如旋转几何体或浮动模型）
  - 打字机效果逐字输出角色标题（如 "Full-Stack Developer."）
  - 姓名（大号字体）
  - 一句话 Tagline（副标题）
  - CTA 按钮: "查看作品 ↓" / "联系我"
- **鼠标跟随**: 光标周围有光晕/粒子吸引效果
- **性能**: 粒子数量需控制，保证移动端流畅

#### M3 — 关于我 (About)

- **布局**: 左右分栏或上下排列
- **内容**:
  - 个人照片或插画（可选 Lottie 动画头像）
  - 2–3 段个人简介
  - 兴趣/价值观标签（胶囊形 Tag）
- **动效**: 区域进入视口时 fade-in

#### M4 — 技能展示 (Skills)

- **布局**: Bento Grid — 不同大小的卡片组成灵活网格
- **内容**:
  - 按类别分组: 前端 / 后端 / 工具 & 平台 / 设计
  - 每张卡片: 技能名 + 图标 + 简短描述或熟练度指示
  - 大卡片可展示核心技能栈，小卡片罗列辅助工具
- **动效**: 卡片逐个浮现（stagger animation）

#### M5 — 项目展示 (Projects)

- **布局**: 2–3 列卡片网格
- **内容** (每个项目卡片):
  - 封面图/缩略图
  - 项目名称
  - 一句话描述
  - 技术标签（多个小标签）
  - Demo 链接 + GitHub 链接
- **交互**:
  - Hover: 封面图缩放/变亮、卡片上浮阴影、显示更多信息
  - 可选: 卡片点击展开详情弹窗（Modal）
- **数量**: 精选 3–6 个项目

#### M6 — 工作经历 (Experience)

- **布局**: 垂直时间线
- **内容**: 每个节点包含
  - 时间区间
  - 公司名称 + 职位
  - 1–3 条关键成果或职责
- **动效**: 时间线从左/右滑入

#### M7 — 联系方式 (Contact)

- **布局**: 居中表单 + 侧边社交链接
- **内容**:
  - 姓名、Email、消息 三个字段
  - 提交按钮
  - 社交媒体图标链接（GitHub / LinkedIn / Twitter / Email）
  - Lottie 装饰动画（如信封、纸飞机）
- **功能**:
  - 前端表单校验
  - 对接表单服务（Formspree / Web3Forms 等，无需后端）
- **Footer**: 版权信息 + 返回顶部按钮

### 3.2 加分模块

#### B1 — 粒子/Canvas 背景

- **位置**: Hero 区域背景
- **技术**: tsParticles 或手写 Canvas
- **效果**: 粒子缓慢漂浮，与鼠标有微弱交互（靠近时粒子偏移/聚拢）
- **配色**: 亮橙色粒子在黑灰背景中

#### B2 — 3D 元素

- **位置**: Hero 区域、或全局背景点缀
- **技术**: Three.js / React Three Fiber 或 Spline 嵌入
- **效果**:
  - 低多边形旋转几何体
  - 或简单的 3D 场景（如悬浮的科技感物体）
- **性能**: 需降级方案——移动端用静态图替代

#### B3 — 打字机效果

- **位置**: Hero 标题
- **效果**:
  - 逐字显示角色标题
  - 多文本循环（如 "Full-Stack Dev." → "UI Lover." → "Problem Solver."）
  - 光标闪烁
- **实现**: 纯 CSS 动画或轻量 JS 库

#### B4 — 鼠标跟随效果

- **位置**: 全局
- **效果**:
  - 自定义光标或光标外围光晕
  - 光晕颜色与亮橙色一致
  - 在可点击元素上光标放大/变形
- **注意**: 移动端隐藏，不影响触屏体验

#### B5 — Lottie 动画

- **位置**:
  - About 区域装饰
  - Contact 区域装饰
  - 页面加载过渡动画
- **效果**: 轻量矢量动画，不占用过多性能
- **素材**: 从 LottieFiles 挑选或自定义

---

## 四、设计系统

### 4.1 配色方案

| Token | 色值 | 用途 |
| --- | --- | --- |
| **Background Primary** | `#0D0D0D` | 主背景色（近黑） |
| **Background Secondary** | `#1A1A1A` | 卡片、区块背景 |
| **Background Tertiary** | `#262626` | hover 态、分隔线 |
| **Text Primary** | `#F5F5F5` | 正文、标题（近白） |
| **Text Secondary** | `#A3A3A3` | 辅助文字、描述 |
| **Text Muted** | `#737373` | 弱化文字、占位符 |
| **Accent** | `#FF6B2B` | 亮橙 — 强调色、CTA、链接、光标 |
| **Accent Glow** | `rgba(255,107,43,0.15)` | 光晕、阴影 |
| **Gradient** | `#FF6B2B → #FF8F5E` | 渐变按钮、装饰渐变 |

### 4.2 字体

| 用途 | 字体 | 备选 |
| --- | --- | --- |
| **标题 (H1–H3)** | Space Grotesk | DM Sans / Cabinet Grotesk |
| **正文** | Inter | — |
| **中文** | Noto Sans SC | — |
| **代码片段** | JetBrains Mono | Fira Code |
| **Hero 大标题** | Space Grotesk Bold, 4rem–6rem | — |

```css
/* 推荐加载方式 */
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap');

--font-heading: 'Space Grotesk', 'Noto Sans SC', sans-serif;
--font-body: 'Inter', 'Noto Sans SC', sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### 4.3 字体大小层级

| 层级 | 大小 | 行高 | 用途 |
| --- | --- | --- | --- |
| Hero 标题 | `clamp(2.5rem, 6vw, 5rem)` | 1.1 | 姓名 |
| H1 | `clamp(2rem, 4vw, 3rem)` | 1.2 | 分区标题 |
| H2 | `1.75rem` | 1.3 | 卡片标题 |
| H3 | `1.25rem` | 1.4 | 子标题 |
| Body L | `1.125rem` | 1.7 | 正文 |
| Body | `1rem` | 1.7 | 正文 |
| Caption | `0.875rem` | 1.5 | 辅助文字 |
| Code | `0.9rem` | 1.6 | 代码片段 |

### 4.4 间距

| Token | 值 | 用途 |
| --- | --- | --- |
| **xs** | `0.5rem` (8px) | 紧密元素间 |
| **sm** | `1rem` (16px) | 卡片内间距 |
| **md** | `1.5rem` (24px) | 段落间距 |
| **lg** | `3rem` (48px) | 内容块间距 |
| **xl** | `5rem` (80px) | Section 内边距 |
| **2xl** | `8rem` (128px) | Section 之间 |
| **Container** | `max-width: 1200px` | 内容最大宽度 |

### 4.5 圆角

| Token | 值 | 用途 |
| --- | --- | --- |
| **sm** | `0.375rem` (6px) | 标签、小按钮 |
| **md** | `0.75rem` (12px) | 卡片、输入框 |
| **lg** | `1rem` (16px) | 大卡片、Modal |
| **full** | `9999px` | 胶囊按钮、标签 |

### 4.6 阴影 & 光效

```css
--shadow-card: 0 4px 24px rgba(0, 0, 0, 0.4);
--shadow-card-hover: 0 8px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 107, 43, 0.08);
--glow-accent: 0 0 20px rgba(255, 107, 43, 0.3);
--glow-text: 0 0 10px rgba(255, 107, 43, 0.2);
```

### 4.7 玻璃态（Glassmorphism）

```css
.glass {
  background: rgba(26, 26, 26, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
```

用于导航栏滚动态、部分卡片背景。

---

## 五、页面结构（信息架构）

```
index.html (单页应用)
│
├── <Nav />          固定顶部，玻璃态
│
├── <Hero />         全屏高度
│   ├── 粒子背景 (tsParticles)
│   ├── 3D 浮动元素 (Three.js / Spline)
│   ├── 姓名
│   ├── 打字机角色标题
│   ├── Tagline
│   └── CTA 按钮 × 2
│
├── <About />        深色背景 + 留白
│   ├── 照片/插画
│   ├── 简介
│   └── Lottie 装饰
│
├── <Skills />       Bento Grid 布局
│   ├── 大卡片: 核心技能栈
│   └── 小卡片: 辅助工具
│
├── <Projects />     2-3 列网格
│   └── 项目卡片 × 3–6
│
├── <Experience />   时间线
│   └── 经历节点 × N
│
├── <Contact />      居中表单
│   ├── 表单 (姓名/Email/消息)
│   ├── 社交链接
│   └── Lottie 动画装饰
│
└── <Footer />       版权 + 返回顶部
```

---

## 六、交互动效规范

| 动效 | 触发时机 | 描述 | 时长 |
| --- | --- | --- | --- |
| 粒子漂浮 | 页面加载后持续 | Hero 背景粒子缓慢移动 | 持续 |
| 粒子-鼠标交互 | 鼠标移动 | 光标附近粒子偏移/聚拢 | 实时 |
| 鼠标光晕 | 鼠标移动 | 亮橙色光晕跟随光标 | 实时 |
| 打字机 | Hero 加载后 | 角色标题逐字打出，循环切换 | \~2s/轮 |
| 导航玻璃态 | 滚出 Hero 区域 | 导航栏背景变为半透明模糊 | 0.3s |
| 导航高亮 | 滚动 | 当前区域对应导航项高亮 | 实时 |
| Section 入场 | 进入视口 | Fade-in + 上移 (translateY) | 0.6s |
| 技能卡片入场 | 进入视口 | Stagger 逐个浮现 | 0.4s × N |
| 项目卡片 hover | 鼠标悬停 | 缩放 + 上浮 + 光晕 | 0.3s |
| 时间线入场 | 进入视口 | 从左/右滑入 | 0.5s |
| 按钮 hover | 鼠标悬停 | 背景色变化 + 微缩放 | 0.2s |
| 链接 hover | 鼠标悬停 | 下划线动画（从左到右） | 0.3s |
| 3D 元素旋转 | 页面加载后持续 | 几何体缓慢自转 | 持续 |
| Lottie 播放 | 进入视口 | 矢量动画播放 | 取决于素材 |
| 返回顶部按钮 | 滚出 Hero | 按钮淡入，点击平滑滚回顶部 | 0.3s |

---

## 七、技术栈建议

### 7.1 实际方案

| 层级 | 技术 | 理由 |
| --- | --- | --- |
| **框架** | Vite + React 19 | 轻量 SPA、HMR 极快、交互丰富场景更自然 |
| **样式** | Tailwind CSS 4 | 快速开发、设计 token 映射为 CSS 变量 + @theme |
| **动画** | Framer Motion | 声明式动画、滚动触发、手势支持 |
| **粒子** | tsParticles | 轻量、配置灵活、React 官方绑定 |
| **3D** | React Three Fiber + Drei | 声明式 Three.js、React 生态友好 |
| **Lottie** | （已移除，改用纯 CSS / Framer Motion 替代） | 减少依赖体积 |
| **表单** | React Hook Form + Web3Forms | 校验 + 无后端表单提交 |
| **部署** | Vercel | 免费、自动 CI/CD、全球 CDN |
| **字体** | Google Fonts (link 预连接) | 稳定可靠 |

> **选型说明**: 最初 PRD 推荐 Next.js，但实际开发中发现本项目的交互密集（3D、粒子、全局鼠标光晕、大量滚动动画），SPA 模式体验更流畅，且个人作品集对 SSR/SEO 的硬需求低于内容站。SEO 通过 index.html 的 meta 标签 + og 标签实现基本覆盖。

### 7.2 备选方案

- **Next.js** — 如需 SSR/SSG 或博客功能可迁移
- **Astro** — 如果更注重性能和内容，交互相对简单

---

## 八、性能要求

| 指标 | 目标值 |
| --- | --- |
| **Lighthouse Performance** | ≥ 90 |
| **FCP (First Contentful Paint)** | ≤ 1.5s |
| **LCP (Largest Contentful Paint)** | ≤ 2.5s |
| **TBT (Total Blocking Time)** | ≤ 200ms |
| **移动端帧率** | ≥ 30fps（粒子可降级） |
| **SEO** | 语义化 HTML + meta 标签 + og:image |

### 8.1 降级策略

- **移动端**: 粒子密度减半、3D 模型替换为静态图、鼠标跟随效果关闭
- **低性能设备**: 检测 GPU 能力，必要时关闭 Canvas/WebGL 效果
- **prefers-reduced-motion**: 尊重系统动效偏好，关闭非必要动画

---

## 九、开发阶段规划

### Phase 1: 骨架搭建 (Foundation)

- 初始化 Vite + React + Tailwind + Framer Motion 项目
- 配置设计 token（颜色/字体/间距/圆角到 tailwind.config）
- 搭建页面骨架: Nav + 各 Section 占位 + Footer
- 实现暗色主题全局样式
- **交付**: 可滚动的静态单页

### Phase 2: 核心内容 (Content)

- 填充 About / Skills / Projects / Experience / Contact 真实内容
- 实现 Bento Grid（Skills）
- 实现项目卡片网格（Projects）
- 实现时间线（Experience）
- 实现联系表单 + 校验
- **交付**: 内容完整的静态网站

### Phase 3: 交互动效 (Interactions)

- 鼠标跟随光晕效果
- 打字机效果（Hero）
- 滚动触发入场动画 (Framer Motion)
- 导航栏 glassmorphism 过渡
- 卡片 hover 效果
- 导航锚点高亮
- **交付**: 有完整微交互的网站

### Phase 4: 视觉特效 (Visual FX)

- tsParticles 粒子背景（Hero）
- React Three Fiber 3D 元素（Hero）
- Lottie 动画（About + Contact）
- 移动端降级处理
- **交付**: 视觉效果完整的网站

### Phase 5: 优化 & 上线 (Polish)

- 性能优化（图片压缩、字体子集化、懒加载）
- SEO（meta 标签、og image、sitemap）
- 响应式适配全面测试
- Lighthouse 达标
- 部署到 Vercel
- **交付**: 生产就绪的网站

---

## 十、参考与灵感

| 来源 | 链接 | 参考方向 |
| --- | --- | --- |
| Brittany Chiang | [brittanychiang.com](https://brittanychiang.com) | 暗色极简、微交互、配色一致性 |
| Bruno Simon | [bruno-simon.com](https://bruno-simon.com) | 3D 交互、创意边界 |
| Awwwards Portfolio | [awwwards.com](https://www.awwwards.com/websites/portfolio/) | 整体设计品质标杆 |
| Dribbble | [dribbble.com](https://dribbble.com/search/front-end-developer-portfolio) | UI 细节灵感 |

---

## 十一、数据管理方案

### 11.1 方案选择: 本地静态文件

数据以 **TypeScript 文件** 存放在项目仓库中，构建时编译为静态内容。

**核心理由**: 你是开发者，改几行数据再 `git push` 和刷新一个 CMS 后台花的时间差不多。作品集几个月才更新一次，不值得为一个编辑按钮引入 Headless CMS。零依赖、类型安全、和代码一起版本管理。

### 11.2 目录结构

```
src/
├── data/
│   ├── site.ts           # 站点配置 (SEO meta、导航标题等)
│   ├── profile.ts        # 个人信息 (姓名、简介、照片、社交链接)
│   ├── skills.ts         # 技能分组 + 图标
│   ├── projects.ts       # 项目列表
│   └── experience.ts     # 工作经历
```

### 11.3 数据类型定义

#### Site Config

```ts
// src/data/site.ts
export interface SiteConfig {
  title: string;
  description: string;
  url: string;
  ogImage: string;
  nav: { label: string; href: string }[];
}

export const siteConfig: SiteConfig = {
  title: 'MoYing — Full-Stack Developer',
  description: '个人作品集网站',
  url: 'https://your-domain.com',
  ogImage: '/og-image.png',
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
};
```

#### Profile

```ts
// src/data/profile.ts
export interface Profile {
  name: string;
  nameZh?: string;
  roles: string[];                // 打字机循环的标题
  tagline: string;                // 一句话介绍
  avatar: string;                 // 头像路径
  bio: string[];                  // 多段简介
  interests: string[];            // 兴趣标签
  resumeUrl?: string;             // 简历下载链接
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email: string;
  };
}

export const profile: Profile = {
  name: 'MoYing',
  roles: ['Full-Stack Developer', 'UI Lover', 'Problem Solver'],
  tagline: '构建优雅、高性能的 Web 体验',
  avatar: '/avatar.jpg',
  bio: ['第一段简介...', '第二段简介...'],
  interests: ['开源', '前端性能', '创意编程', '3D 图形'],
  socials: {
    github: 'https://github.com/...',
    linkedin: 'https://linkedin.com/in/...',
    email: 'hello@example.com',
  },
};
```

#### Skills

```ts
// src/data/skills.ts
export interface Skill {
  name: string;
  icon: string;             // simple-icons slug (如 'react', 'typescript')
  level?: 1 | 2 | 3 | 4 | 5; // 熟练度，可选
  featured?: boolean;       // 是否在 Bento Grid 大卡片中
}

export interface SkillGroup {
  category: string;
  color?: string;           // 分类主题色，默认使用 accent
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: '前端',
    skills: [
      { name: 'React', icon: 'react', level: 5, featured: true },
      { name: 'TypeScript', icon: 'typescript', level: 4, featured: true },
      { name: 'Next.js', icon: 'nextdotjs', level: 4, featured: true },
      { name: 'Tailwind CSS', icon: 'tailwindcss', level: 4 },
      { name: 'Vue', icon: 'vuedotjs', level: 3 },
    ],
  },
  {
    category: '后端',
    skills: [
      { name: 'Node.js', icon: 'nodedotjs', level: 4, featured: true },
      { name: 'Python', icon: 'python', level: 3 },
      { name: 'PostgreSQL', icon: 'postgresql', level: 3 },
    ],
  },
  {
    category: '工具 & 平台',
    skills: [
      { name: 'Git', icon: 'git', level: 4 },
      { name: 'Docker', icon: 'docker', level: 3 },
      { name: 'Vercel', icon: 'vercel', level: 4 },
      { name: 'Figma', icon: 'figma', level: 3 },
    ],
  },
];
```

#### Projects

```ts
// src/data/projects.ts
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;   // Modal 弹窗 / 详情页用
  techs: string[];
  image: string;
  video?: string;             // 可选 demo 视频
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;          // 精选置顶
  year?: number;
}

export const projects: Project[] = [
  {
    id: 'project-a',
    title: '示例项目',
    description: '一句话描述项目做了什么、解决了什么问题',
    longDescription: '长描述，可在点击卡片后的弹窗或详情页展示...',
    techs: ['React', 'TypeScript', 'Node.js'],
    image: '/projects/project-a.jpg',
    demoUrl: 'https://...',
    githubUrl: 'https://github.com/...',
    featured: true,
    year: 2025,
  },
  // ... 3–6 个项目
];
```

#### Experience

```ts
// src/data/experience.ts
export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  position: string;
  startDate: string;          // '2023-06'
  endDate?: string;           // undefined = 至今
  highlights: string[];       // 关键成果
  techs?: string[];
}

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: '示例公司',
    position: '前端开发工程师',
    startDate: '2023-06',
    highlights: ['主导 XX 项目前端架构设计', '性能优化使 LCP 提升 40%'],
    techs: ['React', 'TypeScript', 'Next.js'],
  },
];
```

### 11.4 数据流

```
TypeScript 数据文件
        │
        ▼
  React 组件
  import { projects } from '@/data/projects'
        │
        ▼
  Vite 构建 → 纯静态 dist/
```

### 11.5 更新流程

1. 编辑 `src/data/*.ts` 中的数据
2. `git commit` + `git push`
3. Vercel 自动触发 `vite build` 和部署
4. 约 30 秒后新内容上线

**后期可选升级**: 如果未来需要可视化编辑，可以从 TypeScript 文件迁移到 MDX 或接入 Decap CMS，数据结构保持不变，迁移成本低。

---

## 附录: 设计 Token 汇总

```js
// tailwind.config 预览
module.exports = {
  theme: {
    colors: {
      bg: { primary: '#0D0D0D', secondary: '#1A1A1A', tertiary: '#262626' },
      text: { primary: '#F5F5F5', secondary: '#A3A3A3', muted: '#737373' },
      accent: { DEFAULT: '#FF6B2B', glow: 'rgba(255,107,43,0.15)' },
    },
    fontFamily: {
      heading: ['Space Grotesk', 'Noto Sans SC', 'sans-serif'],
      body: ['Inter', 'Noto Sans SC', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
    },
    borderRadius: { sm: '6px', md: '12px', lg: '16px', full: '9999px' },
  }
}
```