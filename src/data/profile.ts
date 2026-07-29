// 个人信息
export interface Profile {
  name: string;
  nameZh?: string;
  roles: string[]; // 打字机循环的标题
  tagline: string; // 一句话介绍
  avatar: string; // 头像路径
  bio: string[]; // 多段简介
  interests: string[]; // 兴趣标签
  resumeUrl?: string; // 简历下载链接
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email: string;
  };
}

export const profile: Profile = {
  name: 'MoYing',
  roles: ['Full-Stack Developer', 'UI Lover', 'Problem Solver', 'Creative Coder'],
  tagline: '构建优雅、高性能的 Web 体验',
  avatar: '/avatar.jpg',
  bio: [
    '你好！我是 MoYing，一名热衷于创造数字体验的全栈开发者。我专注于将设计与工程结合，打造既美观又高性能的 Web 应用。',
    '过去几年里，我参与了从概念到上线的完整产品周期，涵盖前端架构、后端 API 设计、性能优化与用户体验打磨。我相信优秀的作品来自对细节的执着。',
    '工作之外，我探索创意编程、3D 图形与生成艺术，也活跃于开源社区。这个网站本身就是我技术栈与审美的一次实践。',
  ],
  interests: ['开源', '前端性能', '创意编程', '3D 图形', '生成艺术', '摄影'],
  resumeUrl: '/resume.pdf',
  socials: {
    github: 'https://github.com/yourname',
    linkedin: 'https://linkedin.com/in/yourname',
    twitter: 'https://twitter.com/yourname',
    email: 'hello@example.com',
  },
};
