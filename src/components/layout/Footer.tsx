import { profile } from '../../data/profile';
import { SocialLinks } from '../ui/SocialLinks';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-bg-tertiary/60 py-10">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 px-4 sm:px-6 lg:px-8">
        <SocialLinks size={18} className="md:hidden" />
        <p className="text-center font-mono text-xs leading-relaxed text-text-muted">
          Designed &amp; Built by <span className="text-text-secondary">{profile.name}</span>
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> · </span>© {year} All rights reserved.
        </p>
        <p className="font-mono text-[11px] text-text-muted/60">
          React · TypeScript · Tailwind CSS · Vite
        </p>
      </div>
    </footer>
  );
}
