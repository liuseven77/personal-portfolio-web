import { Suspense, lazy } from 'react';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// 3D 场景体积大，懒加载：首屏不阻塞
const Scene = lazy(() => import('./Scene3DCanvas'));

/**
 * Hero 3D 装饰：桌面端渲染 R3F 旋转几何体。
 * 移动端 / 减少动效 → 静态 CSS 光晕替代。
 */
export function Scene3D() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  if (isMobile || reduced) {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl md:block"
      />
    );
  }

  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block">
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </div>
  );
}
