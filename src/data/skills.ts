// 技能分组
export interface Skill {
  name: string;
  icon: string; // simple-icons slug 或 lucide 名称
  level?: 1 | 2 | 3 | 4 | 5; // 熟练度
  featured?: boolean; // 是否在 Bento Grid 大卡片中
}

export interface SkillGroup {
  category: string;
  color?: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: '前端',
    skills: [
      { name: 'React', icon: 'react', level: 5, featured: true },
      { name: 'TypeScript', icon: 'typescript', level: 5, featured: true },
      { name: 'Next.js', icon: 'nextdotjs', level: 4, featured: true },
      { name: 'Tailwind CSS', icon: 'tailwindcss', level: 4 },
      { name: 'Vue', icon: 'vuedotjs', level: 3 },
      { name: 'Framer Motion', icon: 'framer', level: 4 },
    ],
  },
  {
    category: '后端',
    skills: [
      { name: 'Node.js', icon: 'nodedotjs', level: 4, featured: true },
      { name: 'Python', icon: 'python', level: 3 },
      { name: 'PostgreSQL', icon: 'postgresql', level: 3 },
      { name: 'GraphQL', icon: 'graphql', level: 3 },
    ],
  },
  {
    category: '工具 & 平台',
    skills: [
      { name: 'Git', icon: 'git', level: 4 },
      { name: 'Docker', icon: 'docker', level: 3 },
      { name: 'Vite', icon: 'vite', level: 5 },
      { name: 'Vercel', icon: 'vercel', level: 4 },
      { name: 'Figma', icon: 'figma', level: 4 },
    ],
  },
  {
    category: '创意 & 3D',
    skills: [
      { name: 'Three.js', icon: 'threedotjs', level: 4, featured: true },
      { name: 'WebGL / GLSL', icon: 'webgl', level: 3 },
      { name: 'Blender', icon: 'blender', level: 3 },
    ],
  },
];
