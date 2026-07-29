import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { profile } from '../../data/profile';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact'];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 打开移动菜单时锁定滚动
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/5 bg-bg-primary/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-2 font-heading text-lg font-bold text-text-primary"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent font-mono text-sm font-bold text-bg-primary transition-transform duration-300 group-hover:rotate-6">
            M
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        {/* 桌面端导航 */}
        <ul className="hidden items-center gap-1 md:flex">
          {siteConfig.nav.map((item) => {
            const id = item.href.slice(1);
            const isActive = active === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {item.label}
                  {/* 激活态下划线 */}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
          {profile.resumeUrl && (
            <li className="ml-3">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-accent/50 px-4 py-2 text-sm font-medium text-accent transition-all duration-200 hover:bg-accent hover:text-bg-primary"
              >
                Resume
              </a>
            </li>
          )}
        </ul>

        {/* 移动端汉堡按钮 */}
        <button
          type="button"
          aria-label="切换菜单"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-text-primary md:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* 移动端抽屉菜单 */}
      <div
        className={`fixed inset-0 top-16 z-40 bg-bg-primary/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-2 px-6 pt-8">
          {siteConfig.nav.map((item, i) => (
            <li
              key={item.href}
              style={{
                transitionDelay: menuOpen ? `${i * 50}ms` : '0ms',
              }}
              className={`transition-all duration-300 ${
                menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
              }`}
            >
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`block rounded-lg px-4 py-4 font-heading text-2xl font-semibold ${
                  active === item.href.slice(1) ? 'text-accent' : 'text-text-primary'
                }`}
              >
                <span className="mr-3 font-mono text-sm text-accent">0{i + 1}.</span>
                {item.label}
              </a>
            </li>
          ))}
          {profile.resumeUrl && (
            <li
              style={{ transitionDelay: menuOpen ? `${siteConfig.nav.length * 50}ms` : '0ms' }}
              className={`mt-4 transition-all duration-300 ${
                menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
              }`}
            >
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg border border-accent px-4 py-4 text-center font-heading text-xl font-semibold text-accent"
              >
                Resume
              </a>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
