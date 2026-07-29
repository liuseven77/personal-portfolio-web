# 个人作品集网站 — MoYing

基于 **Vite + React + TypeScript + Tailwind CSS** 构建的个人作品集网站，集成 Three.js 3D 场景、粒子动画、Framer Motion 交互动画等现代化前端技术。

> **在线访问：** [https://personal-portfolio-web-hazel.vercel.app](https://personal-portfolio-web-hazel.vercel.app)

---

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript 6 |
| 构建工具 | Vite 8 |
| 样式方案 | Tailwind CSS 4 |
| 3D 渲染 | Three.js + @react-three/fiber + @react-three/drei |
| 动画引擎 | Framer Motion 12 |
| 粒子系统 | tsParticles |
| 其他 | Lucide 图标、React Hook Form |

## 功能特性

- ✨ **3D 场景** — Three.js 实时渲染的背景交互场景
- 🎨 **粒子背景** — 可交互的粒子动画效果
- 🖱️ **鼠标光效** — 跟随鼠标的动态光晕
- 📜 **滚动动画** — 基于 Framer Motion 的滚动触发动画
- ⌨️ **打字机效果** — 首页角色标题循环打字动画
- 📱 **响应式设计** — 适配桌面端与移动端
- 🌙 **性能优化** — 支持 `prefers-reduced-motion` 减少动画

## 本地运行

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

## 项目结构

```
src/
├── assets/          # 静态资源（图片、图标）
├── components/
│   ├── effects/     # 特效组件（3D场景、粒子、动画）
│   ├── layout/      # 布局组件（导航、页脚、区块）
│   ├── sections/    # 页面区块（首页、关于、技能、项目等）
│   └── ui/          # 通用UI组件（卡片、标签、时间线等）
├── data/            # 数据配置（个人信息、项目、技能、经验）
├── hooks/           # 自定义 Hooks（媒体查询、滚动监听等）
├── App.tsx          # 应用主入口
├── index.css        # 全局样式（Tailwind CSS）
└── main.tsx         # 渲染入口
```

## 部署

本项目通过 **Vercel** 自动部署。推送代码到 `master` 分支即触发自动构建与发布。
