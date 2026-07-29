# AGENTS.md — AI 开发规范

> 本文档供 AI Agent（Claude、Copilot、Cursor 等）在本项目中遵循。  
> 人类开发者也可参考。

---

## 一、项目概览

| 项 | 值 |
|----|-----|
| **项目名称** | 个人作品集网站 |
| **框架** | Next.js 15 (App Router) |
| **语言** | TypeScript 5 (strict mode) |
| **样式** | Tailwind CSS 4 |
| **动画** | Framer Motion 11 |
| **包管理** | pnpm |
| **部署** | Vercel (自动 CI/CD) |
| **设计文档** | `PRD.md` / `TECH_DESIGN.md` / `RESEARCH.md` |

### 一句话描述
一个混合设计风格的暗色主题个人作品集单页网站，使用 Next.js + Tailwind + Framer Motion 构建，带粒子背景、3D 元素、打字机效果等视觉特效。

---

## 二、关键文档索引

**在开始任何开发任务前，先读取相关文档：**

| 文档 | 用途 | 何时读 |
|------|------|--------|
| `RESEARCH.md` | 设计趋势灵感、标杆案例 | 做设计决策时 |
| `PRD.md` | 产品需求、功能范围、设计系统 | 理解功能范围时 |
| `TECH_DESIGN.md` | 技术选型、项目结构、模块方案 | 开始编码前必读 |
| `AGENTS.md` | 本文档，开发规范 | 开始编码前必读 |

---

## 三、代码规范

### 3.1 TypeScript

- **strict mode 必须开启**
- 所有组件 props 必须导出 interface/type
- 优先使用 `type` 还是 `interface`：组件 Props 用 `interface`，数据模型用 `type` 或 `interface` 均可
- 禁止 `any` — 无法确定类型时用 `unknown`
- 事件处理器类型使用 React 内置类型：`React.MouseEvent`, `React.FormEvent` 等

```tsx
// ✅ 正确
interface ProjectCardProps {
  project: Project;
  onSelect?: (id: string) => void;
}

// ❌ 错误
function ProjectCard(props: any) { ... }
```

### 3.2 React / Next.js

- **组件声明**: 使用 `function` 关键字，不用箭头函数作为组件
- **文件名**: 组件文件用 PascalCase (`ProjectCard.tsx`)，工具文件用 kebab-case 或 camelCase
- **导出**: 组件默认导出，工具函数命名导出
- **客户端组件**: 需要 `useState`/`useEffect`/事件处理的组件在文件顶部加 `'use client'`
- **服务端组件优先**: 默认写服务端组件，只在必要时转为客户端组件

```tsx
// ✅ 组件命名
export default function ProjectCard({ project }: ProjectCardProps) { ... }

// ✅ 工具函数
export function cn(...inputs: ClassValue[]) { ... }
```

### 3.3 样式规范

- **只用 Tailwind**: 禁止 `.css` / `.scss` 文件 (除 `globals.css` 中的 CSS 变量和 `@utility` 定义)
- **类名顺序**: 布局 → 尺寸 → 间距 → 颜色 → 字体 → 其他
- **条件类名**: 使用 `cn()` 工具函数 (类似 clsx)
- **自定义设计 token**: 使用 `bg-bg-primary` `text-accent` 等 Tailwind 映射类
- **禁止内联 style**: 除非是动态值 (如鼠标位置)

```tsx
// ✅ 正确
<div className="flex items-center gap-4 rounded-md bg-bg-secondary px-6 py-4">

// ❌ 错误
<div style={{ display: 'flex', padding: '16px' }}>
```

### 3.4 动画规范 (Framer Motion)

- 使用 `useInView` + `motion.div` 实现滚动入场
- 所有动画包裹在 `useReducedMotion` 检查中
- stagger 动画时 `once: true`，避免重复触发
- easing: 默认 `ease-out`，进出场动画用 `easeInOut`

```tsx
const prefersReduced = useReducedMotion();
const ref = useRef(null);
const inView = useInView(ref, { once: true, margin: '-100px' });
```

### 3.5 性能规范

- **图片**: 必须用 `next/image`，禁止裸 `<img>`
- **字体**: 必须用 `next/font`，禁止 `<link>` 加载
- **3D/Canvas**: 移动端必须降级
- **动态导入**: 重型组件用 `next/dynamic` 懒加载
- **事件监听**: 必须在 `useEffect` 中清理

```tsx
// ✅ 动态导入重型组件
const Scene3D = dynamic(() => import('@/components/effects/Scene3D'), { ssr: false });
```

---

## 四、项目结构约定

```
src/
├── app/             # Next.js App Router (页面 + 布局)
├── components/      # React 组件
│   ├── layout/      # 布局组件 (Nav, Footer, Section)
│   ├── sections/    # 页面分区组件 (Hero, About, Skills, ...)
│   ├── ui/          # 可复用 UI 组件 (Button, Tag, Card, ...)
│   ├── effects/     # 视觉效果组件 (Particle, Scene3D, Typewriter, ...)
│   └── providers/   # Context Provider
├── data/            # 数据文件 (TS，只读，单向流入组件)
├── hooks/           # 自定义 hooks
├── lib/             # 工具函数、常量、共享类型
└── styles/          # 已由 Tailwind 覆盖，无需新文件
```

**规则**：
- Section 组件只在 `page.tsx` 中组合，不互相引用
- UI 组件可被 Section 和其他 UI 组件引用
- Effects 组件可被 Section 引用
- data 文件只被 page.tsx 或 Section 组件导入

---

## 五、命名约定

| 类别 | 约定 | 示例 |
|------|------|------|
| 组件 | PascalCase | `ProjectCard` |
| 函数/变量 | camelCase | `useScrollSpy` |
| 常量 | UPPER_SNAKE | `MAX_PROJECTS` |
| 类型/接口 | PascalCase | `Project` |
| 文件名 (组件) | PascalCase.tsx | `ProjectCard.tsx` |
| 文件名 (hook) | use + PascalCase.ts | `useScrollSpy.ts` |
| 文件名 (数据) | 全小写.ts | `profile.ts` |
| 数据字段 | camelCase | `demoUrl` |
| CSS 类名 | Tailwind 原生，不自定义 | `bg-bg-primary` |

---

## 六、数据管理规范

1. **所有内容数据** 来自 `src/data/*.ts`，组件直接 import
2. **数据是只读的**，组件不能修改数据源
3. **添加新内容** = 编辑 data 文件 → 组件自动反映
4. **类型定义** 放在各自的 data 文件中（就近原则），共享类型放在 `lib/types.ts`
5. **图片路径** 使用 `/projects/xxx.jpg` 这样的 public 路径

```ts
// 标准导入方式
import { projects } from '@/data/projects';
import { profile } from '@/data/profile';
```

---

## 七、环境变量

| 变量 | 用途 | 位置 |
|------|------|------|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Contact 表单 | `.env.local` (不提交) |

- 客户端暴露的变量必须以 `NEXT_PUBLIC_` 开头
- `.env.local` 在 `.gitignore` 中

---

## 八、无障碍规范

- 所有交互元素必须有键盘访问
- 图片必须有 `alt` 属性
- 表单输入必须有 `label`
- 尊重 `prefers-reduced-motion` 关闭非必要动画
- 颜色对比度至少 AA 级
- 使用语义化 HTML 标签

---

## 九、Git 规范

### Commit Message

```
<type>: <简短描述>

type:
  feat     新功能
  fix      修复
  refactor 重构
  style    样式
  docs     文档
  chore    工具/配置
  perf     性能

示例:
feat: 添加 Hero 粒子背景
fix: 修复移动端导航栏遮挡问题
refactor: 提取 ScrollReveal 为通用组件
```

### 分支

- `main` — 生产分支 (Vercel 自动部署)
- `feat/xxx` — 功能分支

---

## 十、开发命令

```bash
pnpm dev          # 启动开发服务器 (localhost:3000)
pnpm build        # 生产构建
pnpm start        # 启动生产服务
pnpm lint         # ESLint 检查
pnpm type-check   # TypeScript 类型检查 (如果有此脚本)
```

---

## 十一、AI Agent 行为准则

### 永远遵守

1. **开发前先读文档** — 至少读 `TECH_DESIGN.md` + `AGENTS.md`（本文档）
2. **遵循项目结构** — 文件放对位置，不随意创建新目录
3. **保持类型安全** — 不改弱类型，不用 `any`
4. **性能优先** — 移动端降级、`next/image`、懒加载
5. **一个组件一个文件** — 禁止单文件数百行
6. **数据不进组件** — 硬编码的内容应该提取到 `src/data/`
7. **样式只用 Tailwind** — 不引入新样式文件
8. **提交前检查** — `pnpm build` 必须通过

### 永远不要

1. ❌ 引入 PRD 未列出的新依赖，除非必要且合理
2. ❌ 修改 `src/data/` 中用户的真实数据
3. ❌ 在服务端组件中使用 `useState` / `useEffect`
4. ❌ 创建 `.css` / `.scss` 文件
5. ❌ 使用 `<img>` 代替 `next/image`
6. ❌ 忽略移动端体验
7. ❌ 提交包含 `console.log` 的代码
8. ❌ 把环境变量/密钥提交到 Git

---

## 十二、常见问题速查

| 问题 | 怎么做 |
|------|--------|
| 需要全局状态 | 不需要。数据单向流 + 局部 state 足够 |
| 需要新颜色 | 在 tailwind.config 中加到 theme.colors |
| 需要新字体 | 在 `app/layout.tsx` 中用 `next/font` 加载 |
| 项目截图放哪 | `public/projects/` |
| Lottie 文件放哪 | `public/lottie/` |
| 怎么加新项目 | 编辑 `src/data/projects.ts` |
| 怎么改标题 | 编辑 `src/data/profile.ts` |
| 表单怎么对接 | Web3Forms，key 在 `.env.local` |
| 怎么测试移动端 | Chrome DevTools Device Mode |
