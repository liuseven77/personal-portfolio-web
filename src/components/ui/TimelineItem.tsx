import type { Experience } from '../../data/experience';
import { Tag } from './Tag';

/** 格式化 '2024-03' → '2024.03' */
function fmt(d?: string) {
  if (!d) return '至今';
  return d.replace('-', '.');
}

export function TimelineItem({ exp, isLast }: { exp: Experience; isLast: boolean }) {
  return (
    <div className="relative pb-12 pl-10 last:pb-0 md:pl-12">
      {/* 竖线 */}
      {!isLast && (
        <span className="absolute left-[7px] top-6 h-full w-px bg-gradient-to-b from-bg-tertiary to-transparent md:left-[9px]" />
      )}
      {/* 节点圆点 */}
      <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center md:h-5 md:w-5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/30" />
        <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-accent bg-bg-primary md:h-3.5 md:w-3.5" />
      </span>

      {/* 时间区间 */}
      <span className="inline-block rounded-sm bg-bg-tertiary/60 px-2.5 py-1 font-mono text-xs text-accent">
        {fmt(exp.startDate)} — {fmt(exp.endDate)}
      </span>

      {/* 公司 & 职位 */}
      <h3 className="mt-3 font-heading text-xl font-semibold text-text-primary">
        {exp.position}
        <span className="mx-2 text-text-muted">·</span>
        {exp.companyUrl ? (
          <a
            href={exp.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline-offset-4 transition-colors hover:underline"
          >
            {exp.company}
          </a>
        ) : (
          <span className="text-accent">{exp.company}</span>
        )}
      </h3>

      {/* 关键成果 */}
      <ul className="mt-4 space-y-2.5">
        {exp.highlights.map((h, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
            <span className="mt-[9px] h-px w-4 shrink-0 bg-accent/60" />
            {h}
          </li>
        ))}
      </ul>

      {/* 技术栈 */}
      {exp.techs && exp.techs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {exp.techs.map((t) => (
            <Tag key={t} variant="chip">
              {t}
            </Tag>
          ))}
        </div>
      )}
    </div>
  );
}
