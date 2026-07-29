import { experiences } from '../../data/experience';
import { Section, SectionHeading } from '../layout/Section';
import { TimelineItem } from '../ui/TimelineItem';
import { ScrollReveal } from '../effects/ScrollReveal';

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        index="04"
        title="Experience"
        subtitle="我的职业轨迹 — 每一段经历都是一次成长"
      />

      <div className="mx-auto max-w-3xl">
        <ol>
          {experiences.map((exp, i) => (
            <ScrollReveal as="li" key={exp.id} direction="left" delay={i * 0.1}>
              <TimelineItem exp={exp} isLast={i === experiences.length - 1} />
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
