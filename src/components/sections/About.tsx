import { profile } from '../../data/profile';
import { Section, SectionHeading } from '../layout/Section';
import { Tag } from '../ui/Tag';
import { ScrollReveal } from '../effects/ScrollReveal';

export function About() {
  return (
    <Section id="about">
      <SectionHeading index="01" title="About" subtitle="关于我 — 背景、热情与驱动我的事物" />

      <div className="grid items-start gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        {/* 左：头像卡片 */}
        <ScrollReveal direction="left" className="group relative mx-auto w-full max-w-sm md:mx-0">
          {/* 光晕背景 */}
          <div className="absolute -inset-3 rounded-lg bg-gradient-to-br from-accent/25 via-transparent to-transparent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative overflow-hidden rounded-lg border border-bg-tertiary bg-bg-secondary shadow-card">
            {/* 头像（无图时回退为渐变首字母） */}
            <div className="relative aspect-square w-full">
              <img
                src={profile.avatar}
                alt={`${profile.name} 的头像`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden flex h-full w-full items-center justify-center bg-gradient-to-br from-bg-tertiary to-bg-secondary">
                <span className="font-heading text-8xl font-bold text-accent/60">
                  {profile.name.charAt(0)}
                </span>
              </div>
            </div>
            {/* 底部信息条 */}
            <div className="flex items-center justify-between border-t border-bg-tertiary px-5 py-3">
              <span className="font-mono text-xs text-text-muted">based in · China</span>
              <span className="flex items-center gap-1.5 font-mono text-xs text-accent">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                open to work
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* 右：简介 + 兴趣标签 */}
        <ScrollReveal direction="right" delay={0.15}>
          <div className="space-y-5">
            {profile.bio.map((para, i) => (
              <p key={i} className="leading-relaxed text-text-secondary first:text-lg first:text-text-primary">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-text-muted">
              // interests
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {profile.interests.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
