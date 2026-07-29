// 站点全局配置
export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  title: string;
  description: string;
  url: string;
  ogImage: string;
  nav: NavItem[];
}

export const siteConfig: SiteConfig = {
  title: 'MoYing — Full-Stack Developer',
  description: '个人作品集 — 展示项目、技能与经历，构建优雅、高性能的 Web 体验。',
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
