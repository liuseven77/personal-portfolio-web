import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** 返回顶部按钮：滚出首屏后淡入 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="返回顶部"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-md border border-accent/40 bg-bg-secondary/80 text-accent shadow-glow-accent backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-bg-primary ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={19} />
    </button>
  );
}
