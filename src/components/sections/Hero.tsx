import { ArrowDown, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { Typewriter } from '../effects/Typewriter';
import { ParticleBackground } from '../effects/ParticleBackground';
import { Scene3D } from '../effects/Scene3D';
import { ErrorBoundary } from '../effects/ErrorBoundary';

export function Hero() {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* 特效背景：粒子 + 3D（移动端自动降级） */}
      <ParticleBackground />
      <ErrorBoundary>
        <Scene3D />
      </ErrorBoundary>

      {/* 渐变光晕 + 网格纹理 */}
      <div className="pointer-events-none absolute inset-0" data-hero-bg>
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black, transparent)',
          }}
        />
      </div>

      {/* 内容 */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* 打招呼 */}
          <p className="mb-5 font-mono text-sm text-accent md:text-base">
            <span className="mr-2 inline-block h-px w-8 translate-y-[-3px] bg-accent" />
            Hi, my name is
          </p>

          {/* 姓名 */}
          <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-text-primary sm:text-6xl md:text-7xl">
            {profile.name}
            <span className="text-accent">.</span>
          </h1>

          {/* 打字机角色 */}
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-text-secondary sm:text-4xl md:text-5xl">
            I&apos;m a{' '}
            <Typewriter
              texts={profile.roles}
              className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent"
            />
          </h2>

          {/* Tagline */}
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            {profile.tagline}。专注于将设计与工程结合，打造既美观又高性能的数字产品。
          </p>

          {/* CTA 按钮组 */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('#projects')}
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 font-medium text-bg-primary shadow-glow-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-light"
            >
              查看作品
              <ArrowDown
                size={18}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center gap-2 rounded-md border border-accent/50 px-7 py-3.5 font-medium text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent/10"
            >
              <Mail size={18} />
              联系我
            </button>
          </div>
        </div>
      </div>

      {/* 底部滚动提示 */}
      <button
        type="button"
        onClick={() => scrollTo('#about')}
        aria-label="向下滚动"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-text-muted transition-colors hover:text-accent"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">scroll</span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-current p-1">
            <span className="h-2 w-1 animate-bounce rounded-full bg-current" />
          </span>
        </div>
      </button>
    </section>
  );
}
