import { projects } from '../../data/projects';
import { Section, SectionHeading } from '../layout/Section';
import { ProjectCard } from '../ui/ProjectCard';
import { ScrollReveal } from '../effects/ScrollReveal';

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section id="projects">
      <SectionHeading
        index="03"
        title="Projects"
        subtitle="精选作品 — 每一个都解决了真实的问题"
      />

      {/* 精选项目 */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((p, i) => (
          <ScrollReveal key={p.id} delay={i * 0.12}>
            <ProjectCard project={p} />
          </ScrollReveal>
        ))}
      </div>

      {/* 其余项目 */}
      {others.length > 0 && (
        <>
          <h3 className="mb-6 mt-16 flex items-center gap-3 font-heading text-xl font-semibold text-text-primary">
            <span className="h-px w-8 bg-accent" />
            其他值得一看的项目
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.12}>
                <ProjectCard project={p} />
              </ScrollReveal>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
