import { useMemo } from 'react';
import { Particles, ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { ISourceOptions, Engine } from '@tsparticles/engine';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/** 注册 slim 插件（v4 API） */
const initParticles = async (engine: Engine): Promise<void> => {
  await loadSlim(engine);
};

/**
 * Hero 粒子背景：亮橙色粒子缓慢漂浮 + 细连线，鼠标聚拢(grab)交互。
 * 移动端粒子减半、关闭 hover 交互；减少动效时不渲染。
 */
export function ParticleBackground() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: false, // 只在 Hero 容器内
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: { value: isMobile ? 28 : 60, density: { enable: true, width: 1200, height: 800 } },
        color: { value: '#FF6B2B' },
        opacity: { value: { min: 0.15, max: 0.5 } },
        size: { value: { min: 1, max: 3 } },
        move: {
          enable: true,
          speed: 0.6,
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'out' },
        },
        links: {
          enable: true,
          color: '#FF6B2B',
          opacity: 0.12,
          distance: 150,
          width: 1,
        },
      },
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: { enable: !isMobile, mode: 'grab' },
          resize: { enable: true },
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.3 } },
        },
      },
    }),
    [isMobile],
  );

  if (reduced) return null;

  return (
    <ParticlesProvider init={initParticles}>
      <Particles id="hero-particles" className="absolute inset-0" options={options} />
    </ParticlesProvider>
  );
}
