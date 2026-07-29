import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ScrollRevealProps {
  children: ReactNode;
  /** 入场方向 */
  direction?: 'up' | 'left' | 'right' | 'none';
  /** 延迟（秒） */
  delay?: number;
  /** 位移距离 px */
  distance?: number;
  className?: string;
  /** 作为哪个标签渲染 */
  as?: 'div' | 'section' | 'li' | 'span';
}

const dirOffset = {
  up: { x: 0, y: 40 },
  left: { x: -40, y: 0 },
  right: { x: 40, y: 0 },
  none: { x: 0, y: 0 },
};

/** 滚动进入视口时淡入 + 位移 */
export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  distance,
  className,
  as = 'div',
}: ScrollRevealProps) {
  const reduced = useReducedMotion();
  const offset = dirOffset[direction];
  const dist = distance ?? 40;

  const variants: Variants = {
    hidden: {
      opacity: 0,
      x: direction === 'left' ? -dist : direction === 'right' ? dist : offset.x,
      y: direction === 'up' ? dist : offset.y,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.7, delay, ease: [0.21, 0.65, 0.35, 1] },
    },
  };

  if (reduced) {
    const Tag = as as 'div';
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}
