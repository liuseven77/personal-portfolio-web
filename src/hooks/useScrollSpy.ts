import { useEffect, useState } from 'react';

/** 滚动侦测：返回当前可视区域对应的 section id，用于导航高亮 */
export function useScrollSpy(sectionIds: string[], offset = 120): string {
  const [active, setActive] = useState<string>(sectionIds[0] ?? '');

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + offset;
      let current = sectionIds[0] ?? '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      // 滚到底部时强制选中最后一个
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionIds, offset]);

  return active;
}
