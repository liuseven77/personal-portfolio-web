# 个人作品集网站 — 技术设计文档 (TECH_DESIGN)

> 版本: v1.0  
> 日期: 2026-07-29  
> 关联: `PRD.md` v1.1

---

## 一、技术选型

### 1.1 最终方案

| 层级 | 技术 | 版本 | 理由 |
|------|------|------|------|
| **框架** | Next.js (App Router) | 15.x | SSG、SEO、生态、文件路由 |
| **语言** | TypeScript | 5.x | 全量类型安全 |
| **样式** | Tailwind CSS | 4.x | 原子化、design token 映射 |
| **动画** | Framer Motion | 11.x | 声明式、滚动触发、手势 |
| **粒子** | tsParticles | 3.x | 轻量、React 绑定、可配置 |
| **3D** | React Three Fiber + Drei | 9.x | 声明式 Three.js、React 生态 |
| **Lottie** | lottie-react | 2.x | 轻量、API 简洁 |
| **表单** | React Hook Form | 7.x | 高性能、校验简单 |
| **表单提交** | Web3Forms | — | 免费、无后端、一行接入 |
| **图标** | Lucide React | 最新 | 轻量、Tree-shaking、一致性 |
| **字体** | next/font (Google Fonts) | 内置 | 自动子集化、无 FOUT |
| **部署** | Vercel | — | 免费、自动 CI/CD |
| **包管理** | pnpm | 最新 | 快、磁盘节省 |

### 1.2 关键库依赖

```json
{
  "next": "^15",
  "react": "^19",
  "typescript": "^5",
  "tailwindcss": "^4",
  "framer-motion": "^11",
  "@tsparticles/react": "^3",
  "@tsparticles/slim": "^3",
  "@react-three/fiber": "^9",
  "@react-three/drei": "^9",
  "three": "^0.170",
  "lottie-react": "^2",
  "react-hook-form": "^7",
  "lucide-react": "latest"
}
```

### 1.3 为什么不是其他方案

| 被拒绝 | 原因 |
|--------|------|
| Astro | 交互较重（粒子/3D/动画），React 生态更自然 |
| styled-components | 额外运行时开销，Tailwind 足够 |
| GSAP | Framer Motion 声明式更适合 React 心智模型 |
| Spline (代替 Three.js) | 灵活度受限，且额外付费 |
| Sanity / Headless CMS | 个人项目杀鸡用牛刀 |

---

## 二、项目结构

```
personal-portfolio/
├── public/
│   ├── avatar.jpg
│   ├── og-image.png
│   ├── favicon.ico
│   ├── projects/            # 项目截图
│   │   └── project-a.jpg
│   └── lottie/              # Lottie JSON 文件
│       ├── about.json
│       └── contact.json
│
├── src/
│   ├── app/
│   │   ├── layout.tsx       # 根布局 (字体加载、metadata、全局 Providers)
│   │   ├── page.tsx         # 首页 (组合所有 Section)
│   │   └── globals.css      # Tailwind + CSS 变量
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Nav.tsx          # 导航栏 (sticky + glassmorphism)
│   │   │   ├── Footer.tsx       # 页脚
│   │   │   └── Section.tsx      # Section 容器 (id、间距、入场动画)
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx         # 首屏 (粒子 + 3D + 打字机)
│   │   │   ├── About.tsx        # 关于我
│   │   │   ├── Skills.tsx       # 技能 (Bento Grid)
│   │   │   ├── Projects.tsx     # 项目展示 (卡片网格)
│   │   │   ├── Experience.tsx   # 工作经历 (时间线)
│   │   │   └── Contact.tsx      # 联系方式 (表单)
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Tag.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── SkillCard.tsx
│   │   │   ├── TimelineItem.tsx
│   │   │   ├── SocialLinks.tsx
│   │   │   └── BackToTop.tsx
│   │   │
│   │   ├── effects/
│   │   │   ├── ParticleBackground.tsx  # tsParticles 封装
│   │   │   ├── Scene3D.tsx             # R3F 3D 场景
│   │   │   ├── Typewriter.tsx          # 打字机效果
│   │   │   ├── MouseGlow.tsx           # 鼠标光晕跟随
│   │   │   └── ScrollReveal.tsx        # 滚动入场动画
│   │   │
│   │   └── providers/
│   │       └── Providers.tsx       # 全局 Provider (主题等)
│   │
│   ├── data/
│   │   ├── site.ts
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   └── experience.ts
│   │
│   ├── hooks/
│   │   ├── useScrollSpy.ts        # 导航高亮
│   │   ├── useMediaQuery.ts       # 响应式断点
│   │   ├── useReducedMotion.ts    # 无障碍
│   │   └── useMousePosition.ts    # 鼠标位置追踪
│   │
│   ├── lib/
│   │   ├── constants.ts           # 设计 token 常量
│   │   ├── utils.ts               # 工具函数
│   │   └── types.ts               # 共享类型 (从 data 导入的重导出)
│   │
│   └── styles/
│       └── (由 Tailwind 覆盖，此目录为空或放额外全局样式)
│
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── .env.local                    # Web3Forms API key 等
```

---

## 三、组件树 & 数据流

### 3.1 组件树

```
<RootLayout>                         # next/font 加载 + metadata
  <Providers>                        # 全局 Context
    <MouseGlow />                    # 全局鼠标光晕（仅桌面端）
    <Nav />                          # fixed、useScrollSpy
    <main>
      <Hero />
        ├── <ParticleBackground />   # tsParticles
        ├── <Scene3D />              # R3F 几何体
        └── <Typewriter />           # 角色标题循环
      <Section id="about">
        <About />
      </Section>
      <Section id="skills">
        <Skills>
          └── <SkillCard /> × N      # Bento Grid
        </Skills>
      </Section>
      <Section id="projects">
        <Projects>
          └── <ProjectCard /> × N    # 卡片网格
        </Projects>
      </Section>
      <Section id="experience">
        <Experience>
          └── <TimelineItem /> × N   # 时间线
        </Experience>
      </Section>
      <Section id="contact">
        <Contact />
      </Section>
    </main>
    <Footer />
    <BackToTop />
  </Providers>
</RootLayout>
```

### 3.2 数据流

```
src/data/*.ts (纯数据，只读)
        │
        │  import { profile } from '@/data/profile'
        ▼
  页面组件 (page.tsx)
        │
        │  props 下发
        ▼
  Section 组件
        │
        │  再下发
        ▼
  UI 组件 (纯展示)
```

**原则**：
- 所有数据从 `src/data/*.ts` 单向流入组件
- 组件不修改数据，只读取和展示
- 无全局状态管理需求（没有用户登录、购物车等）
- 仅在 Contact 表单使用 React Hook Form 的局部状态

---

## 四、设计 Token → Tailwind 映射

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0D0D0D',
          secondary: '#1A1A1A',
          tertiary: '#262626',
        },
        text: {
          primary: '#F5F5F5',
          secondary: '#A3A3A3',
          muted: '#737373',
        },
        accent: {
          DEFAULT: '#FF6B2B',
          glow: 'rgba(255, 107, 43, 0.15)',
          light: '#FF8F5E',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '16px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 8px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 107, 43, 0.08)',
        'glow-accent': '0 0 20px rgba(255, 107, 43, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};

export default config;
```

---

## 五、关键模块技术方案

### 5.1 粒子背景 (ParticleBackground)

```tsx
// 技术: tsParticles (slim 版本，减小包体积)
// 位置: Hero 背景层 z-index: 0
// 效果: 亮橙色粒子在黑色背景中缓慢漂浮
// 交互: 鼠标附近粒子会聚拢 (interactivity.detectsOn: 'window')
// 移动端: 粒子数量减半 (通过 useMediaQuery 判断)

import Particles from '@tsparticles/react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function ParticleBackground() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return (
    <Particles
      options={{
        particles: {
          number: { value: isMobile ? 30 : 60 },
          color: { value: '#FF6B2B' },
          opacity: { value: 0.4 },
          size: { value: { min: 1, max: 3 } },
          move: { speed: 0.5 },
          links: { color: '#FF6B2B', opacity: 0.1, distance: 150 },
        },
        interactivity: {
          events: { onHover: { enable: !isMobile, mode: 'grab' } },
          modes: { grab: { distance: 150 } },
        },
      }}
    />
  );
}
```

### 5.2 3D 场景 (Scene3D)

```tsx
// 技术: React Three Fiber + Drei
// 位置: Hero 区域前景或背景
// 效果: 低多边形旋转几何体（如二十面体、环结）
// 移动端: 降级为静态图 / 隐藏

import { Canvas } from '@react-three/fiber';
import { Float, Icosahedron, MeshDistortMaterial } from '@react-three/drei';

export function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#FF6B2B" />
      <Float speed={1.5} rotationIntensity={0.5}>
        <Icosahedron args={[1.2, 1]}>
          <MeshDistortMaterial
            color="#1A1A1A"
            wireframe
            distort={0.3}
            speed={2}
          />
        </Icosahedron>
      </Float>
    </Canvas>
  );
}

// 移动端降级通过 Suspense fallback 或 useMediaQuery 条件渲染
```

### 5.3 打字机效果 (Typewriter)

```tsx
// 技术: 纯 React hooks（无需额外库）
// 位置: Hero 角色标题
// 效果: 逐字打出，光标闪烁，多文本循环
// 实现: useEffect + setInterval 控制字符索引

export function Typewriter({ texts, speed = 100, pause = 2000 }: Props) {
  // 1. 当前文本逐字增加
  // 2. 打完暂停 2s
  // 3. 逐字删除
  // 4. 切到下一个文本
  // 用 Framer Motion 或纯 state 控制
}
```

### 5.4 鼠标光晕 (MouseGlow)

```tsx
// 技术: useMousePosition hook + CSS radial-gradient
// 位置: 全局固定定位层 z-index: 最高
// 效果: 亮橙色光晕跟随鼠标，用 CSS 实现避免 JS 动画开销
// 移动端: 不渲染

export function MouseGlow() {
  const { x, y } = useMousePosition();
  const isMobile = useMediaQuery('(max-width: 768px)');
  if (isMobile) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{
        background: `radial-gradient(200px at ${x}px ${y}px, rgba(255,107,43,0.08), transparent 70%)`,
      }}
    />
  );
}
```

### 5.5 滚动入场动画 (ScrollReveal)

```tsx
// 技术: Framer Motion useInView
// 模式: Section 容器级 + 子元素 stagger

import { motion, useInView } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ScrollReveal({ children, stagger = 0.1 }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return <>{children}</>;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  );
}
```

### 5.6 导航栏玻璃态

```tsx
// 使用 Tailwind 类 + 自定义 glass utility
// 在 globals.css 或 tailwind config 中定义:

/* globals.css */
@utility glass {
  background: rgba(26, 26, 26, 0.7);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
```

---

## 六、字体加载方案

```tsx
// src/app/layout.tsx - next/font 自动优化
import { Space_Grotesk, Inter, Noto_Sans_SC, JetBrains_Mono } from 'next/font/google';

const heading = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
});

// 中文字体按需加载（Noto Sans SC 较大，next/font 自动子集化）
```

---

## 七、响应式断点

```ts
// 使用 Tailwind 默认断点
sm:  '640px'   // 手机横屏
md:  '768px'   // 平板
lg:  '1024px'  // 小笔记本
xl:  '1280px'  // 桌面
2xl: '1536px'  // 大屏

// 容器最大宽度: max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8
```

---

## 八、性能策略

| 策略 | 实现 |
|------|------|
| **静态生成** | Next.js SSG，构建时生成全站 HTML |
| **图片优化** | next/image 自动 WebP、懒加载、模糊占位 |
| **字体优化** | next/font 自动子集化、swap 防阻塞 |
| **粒子降级** | 移动端粒子数量减半 |
| **3D 降级** | 移动端不渲染 Canvas，用静态图替代 |
| **动画降级** | prefers-reduced-motion 时关闭所有非必要动画 |
| **Lottie 懒加载** | lottie-react 仅在进入视口时加载 |
| **代码分割** | Next.js 自动按路由/组件分割 |
| **CSS 优化** | Tailwind 自动 Purge 未使用样式 |

---

## 九、SEO 策略

```tsx
// src/app/layout.tsx
export const metadata: Metadata = {
  title: { default: 'MoYing — Full-Stack Developer', template: '%s | MoYing' },
  description: '个人作品集 — 展示项目、技能与经历',
  keywords: ['前端开发', 'Full-Stack', 'React', 'Next.js'],
  openGraph: { type: 'website', images: '/og-image.png' },
  twitter: { card: 'summary_large_image' },
  robots: 'index, follow',
};

// 页面内: 语义化 HTML (<header>, <nav>, <main>, <section>, <article>, <footer>)
// 图片: alt 属性
// 链接: 有意义的 aria-label
```

---

## 十、Contact 表单方案

```tsx
// Web3Forms: 免费、无后端、无需暴露邮箱
// https://web3forms.com/

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

async function handleSubmit(data: FormData) {
  await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: new FormData()
      .append('access_key', WEB3FORMS_KEY)
      .append('name', data.name)
      .append('email', data.email)
      .append('message', data.message),
  });
}

// 前端校验: React Hook Form + zod (可选)
// 环境变量: .env.local (不提交到 Git)
```

---

## 十一、部署配置

### Vercel 部署

```bash
# 1. 推送代码到 GitHub
git push origin main

# 2. Vercel 自动检测 Next.js 项目
# 3. 构建命令: next build
# 4. 输出目录: .next
# 5. 自动配置域名 + SSL
```

### 自定义域名 (可选)

```
vercel.com → Settings → Domains → 添加 your-domain.com
DNS: CNAME → cname.vercel-dns.com
```

### 环境变量 (Vercel Dashboard)

```
NEXT_PUBLIC_WEB3FORMS_KEY=xxx
```
