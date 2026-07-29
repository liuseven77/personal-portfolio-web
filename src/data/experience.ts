// 工作经历
export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  position: string;
  startDate: string; // 'YYYY-MM'
  endDate?: string; // undefined = 至今
  highlights: string[];
  techs?: string[];
}

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'Nebula Labs',
    companyUrl: 'https://example.com',
    position: '高级前端工程师',
    startDate: '2024-03',
    highlights: [
      '主导新一代产品前端架构设计，落地微前端方案，构建时间缩短 60%',
      '推动性能优化专项，核心页面 LCP 从 3.8s 降至 1.4s',
      '搭建组件库与工程化体系，团队 12 人复用',
    ],
    techs: ['React', 'TypeScript', 'Next.js', 'Turborepo'],
  },
  {
    id: 'exp-2',
    company: 'PixelWorks Studio',
    companyUrl: 'https://example.com',
    position: '全栈开发工程师',
    startDate: '2022-06',
    endDate: '2024-02',
    highlights: [
      '独立负责多个客户项目从需求到上线的全流程交付',
      '设计并实现可视化编辑器，非技术人员可自助搭建营销页',
      '引入自动化测试与 CI/CD，线上故障率下降 45%',
    ],
    techs: ['Vue', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'exp-3',
    company: 'Horizon Tech',
    position: '前端开发实习生',
    startDate: '2021-07',
    endDate: '2022-05',
    highlights: [
      '参与中后台系统开发，负责 20+ 业务页面',
      '封装通用表格与表单组件，提升团队开发效率',
    ],
    techs: ['React', 'Ant Design', 'ECharts'],
  },
];
