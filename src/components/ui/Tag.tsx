import type { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  variant?: 'pill' | 'chip';
  className?: string;
}

/** 通用标签：pill=胶囊(兴趣/分类)，chip=小方块(技术栈) */
export function Tag({ children, variant = 'pill', className = '' }: TagProps) {
  const base =
    variant === 'pill'
      ? 'rounded-full border border-bg-tertiary bg-bg-secondary px-4 py-1.5 text-sm text-text-secondary transition-colors duration-200 hover:border-accent/50 hover:text-accent'
      : 'rounded-sm bg-bg-tertiary/60 px-2.5 py-1 font-mono text-xs text-text-secondary';
  return <span className={`${base} ${className}`}>{children}</span>;
}
