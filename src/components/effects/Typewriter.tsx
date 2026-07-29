import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TypewriterProps {
  texts: string[];
  typeSpeed?: number; // 打字间隔 ms
  deleteSpeed?: number; // 删除间隔 ms
  pauseTime?: number; // 打完后停留 ms
  className?: string;
}

/** 打字机效果：逐字打出 → 停留 → 逐字删除 → 切换下一句，循环 */
export function Typewriter({
  texts,
  typeSpeed = 90,
  deleteSpeed = 45,
  pauseTime = 2000,
  className = '',
}: TypewriterProps) {
  const [display, setDisplay] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');
  const reduced = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (reduced) {
      setDisplay(texts[0] ?? '');
      return;
    }
    const current = texts[textIndex] ?? '';

    if (phase === 'typing') {
      if (display.length < current.length) {
        timer.current = setTimeout(
          () => setDisplay(current.slice(0, display.length + 1)),
          typeSpeed,
        );
      } else {
        timer.current = setTimeout(() => setPhase('pausing'), pauseTime);
      }
    } else if (phase === 'pausing') {
      setPhase('deleting');
    } else if (phase === 'deleting') {
      if (display.length > 0) {
        timer.current = setTimeout(
          () => setDisplay(current.slice(0, display.length - 1)),
          deleteSpeed,
        );
      } else {
        setTextIndex((i) => (i + 1) % texts.length);
        setPhase('typing');
      }
    }

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [display, phase, textIndex, texts, typeSpeed, deleteSpeed, pauseTime, reduced]);

  return (
    <span className={className} aria-label={texts[0]}>
      {display}
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.15em] animate-pulse bg-accent"
      />
    </span>
  );
}
