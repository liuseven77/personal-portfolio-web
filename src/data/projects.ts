// 项目列表
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techs: string[];
  image: string;
  video?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year?: number;
}

export const projects: Project[] = [
  {
    id: 'portfolio-os',
    title: 'Portfolio OS',
    description: '一个模拟桌面操作系统的个人作品集，窗口可拖拽、缩放，内置终端彩蛋。',
    longDescription:
      '将个人作品集包装成一个可交互的 Web 桌面系统：窗口管理器、任务栏、可拖拽图标、内置命令行终端。探索了复杂状态管理与动画编排。',
    techs: ['React', 'TypeScript', 'Zustand', 'Framer Motion'],
    image: '/projects/portfolio-os.jpg',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourname/portfolio-os',
    featured: true,
    year: 2025,
  },
  {
    id: 'dataviz-dashboard',
    title: '实时数据可视化平台',
    description: '基于 WebSocket 的实时数据监控大屏，支持自定义图表布局与告警规则。',
    longDescription:
      '为运营团队打造的实时数据大屏：WebSocket 推送、虚拟滚动承载万级数据点、可拖拽的图表编排、阈值告警。LCP 优化至 1.2s。',
    techs: ['Next.js', 'ECharts', 'WebSocket', 'Tailwind'],
    image: '/projects/dataviz.jpg',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourname/dataviz',
    featured: true,
    year: 2025,
  },
  {
    id: 'shader-lab',
    title: 'Shader Lab',
    description: '在浏览器中编写并实时预览 GLSL 着色器的创意编程游乐场。',
    longDescription:
      '一个 WebGL 着色器在线实验场：Monaco 编辑器、实时编译预览、 uniforms 可视化调节、作品分享链接。收录了 30+ 示例着色器。',
    techs: ['React', 'WebGL', 'GLSL', 'Monaco'],
    image: '/projects/shader-lab.jpg',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourname/shader-lab',
    featured: true,
    year: 2024,
  },
  {
    id: 'markdown-garden',
    title: 'Markdown Garden',
    description: '本地优先的 Markdown 笔记应用，支持双向链接与知识图谱可视化。',
    longDescription:
      '本地优先的笔记工具：文件系统存储、双向链接、力导向知识图谱、全文搜索。所有数据留在本地，可选端到端加密同步。',
    techs: ['Tauri', 'React', 'Rust', 'D3.js'],
    image: '/projects/markdown-garden.jpg',
    githubUrl: 'https://github.com/yourname/markdown-garden',
    featured: false,
    year: 2024,
  },
  {
    id: 'component-forge',
    title: 'Component Forge',
    description: '一套开箱即用的 React 组件库，强调无障碍与可定制性。',
    longDescription:
      '基于 Radix UI 与 Tailwind 的组件库：40+ 组件、完整键盘导航、暗黑模式、主题令牌系统。附带交互式文档站。',
    techs: ['React', 'Radix UI', 'Tailwind', 'Storybook'],
    image: '/projects/component-forge.jpg',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourname/component-forge',
    featured: false,
    year: 2023,
  },
  {
    id: 'ascii-camera',
    title: 'ASCII Camera',
    description: '把摄像头画面实时渲染成 ASCII 字符艺术的趣味小工具。',
    longDescription:
      '用 Canvas 把摄像头帧逐块映射为字符亮度，实现实时 ASCII 化滤镜。支持自定义字符集、色彩模式与导出图片。',
    techs: ['TypeScript', 'Canvas API', 'getUserMedia'],
    image: '/projects/ascii-camera.jpg',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourname/ascii-camera',
    featured: false,
    year: 2023,
  },
];
