import { Layout, Server, Wrench, Sparkles } from 'lucide-react';
import { skillGroups } from '../../data/skills';
import { Section, SectionHeading } from '../layout/Section';
import { SkillRow } from '../ui/SkillCard';
import { ScrollReveal } from '../effects/ScrollReveal';

const CATEGORY_META: Record<string, { icon: typeof Layout; desc: string }> = {
  前端: { icon: Layout, desc: '构建流畅、可访问的用户界面' },
  后端: { icon: Server, desc: '设计可靠的 API 与数据层' },
  '工具 & 平台': { icon: Wrench, desc: '提升交付效率的工程化工具链' },
  '创意 & 3D': { icon: Sparkles, desc: '探索视觉与交互的边界' },
};

/**
 * Bento Grid 布局：
 * - 第一组（前端）跨 2 行大卡片，展示 featured 核心栈 + 全部
 * - 其余组为标准卡片
 */
export function Skills() {
  const [primary, ...rest] = skillGroups;

  return (
    <Section id="skills">
      <SectionHeading
        index="02"
        title="Skills"
        subtitle="我的技术栈 — 从界面到架构，从代码到创意"
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* 大卡片：前端（跨 2 行） */}
        {primary && (
          <ScrollReveal delay={0} className="lg:row-span-2">
          <article className="group relative h-full overflow-hidden rounded-lg border border-bg-tertiary bg-bg-secondary p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover">
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500 group-hover:opacity-150" />
            <CardHeader category={primary.category} />
            {/* featured 核心技能大字 */}
            <div className="mb-5 mt-2 flex flex-wrap gap-2">
              {primary.skills
                .filter((s) => s.featured)
                .map((s) => (
                  <span
                    key={s.name}
                    className="rounded-md border border-accent/30 bg-accent/10 px-3 py-1.5 font-heading text-sm font-semibold text-accent"
                  >
                    {s.name}
                  </span>
                ))}
            </div>
            <ul className="space-y-0.5">
              {primary.skills.map((s) => (
                <SkillRow key={s.name} skill={s} />
              ))}
            </ul>
          </article>
          </ScrollReveal>
        )}

        {/* 其余分组标准卡片 */}
        {rest.map((group, i) => (
          <ScrollReveal key={group.category} delay={0.1 + i * 0.1}>
          <article className="group relative h-full overflow-hidden rounded-lg border border-bg-tertiary bg-bg-secondary p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover">
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <CardHeader category={group.category} />
            <ul className="mt-2 space-y-0.5">
              {group.skills.map((s) => (
                <SkillRow key={s.name} skill={s} />
              ))}
            </ul>
          </article>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

function CardHeader({ category }: { category: string }) {
  const meta = CATEGORY_META[category] ?? { icon: Layout, desc: '' };
  const Icon = meta.icon;
  return (
    <div className="mb-4 flex items-start justify-between">
      <div>
        <h3 className="font-heading text-lg font-semibold text-text-primary">{category}</h3>
        {meta.desc && <p className="mt-1 text-xs text-text-muted">{meta.desc}</p>}
      </div>
      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-bg-tertiary/70 text-accent">
        <Icon size={20} />
      </span>
    </div>
  );
}
