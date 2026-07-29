import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

/** 通用 Section 容器：统一 id、最大宽度、上下间距 */
export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-20 py-24 md:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

/** 分区标题：编号 + 标题 + 装饰线 */
export function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-sm text-accent">{index}</span>
        <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl">
          {title}
        </h2>
        <span className="ml-2 hidden h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent sm:block" />
      </div>
      {subtitle && <p className="mt-3 max-w-xl text-text-secondary">{subtitle}</p>}
    </div>
  );
}
