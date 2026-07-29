import { useEffect, useRef } from 'react';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * 全局鼠标光晕：requestAnimationFrame 平滑跟随，亮橙色径向渐变。
 * 移动端 / 减少动效偏好时不渲染。
 */
export function MouseGlow() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobile || reduced) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const tick = () => {
      // 缓动跟随
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      el.style.background = `radial-gradient(240px at ${pos.x}px ${pos.y}px, rgba(255,107,43,0.07), transparent 70%)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [isMobile, reduced]);

  if (isMobile || reduced) return null;
  return <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[60]" />;
}
