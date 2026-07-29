import { Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { BrandIcon } from './BrandIcon';

interface SocialLinksProps {
  size?: number;
  className?: string;
}

/** 社交链接图标组：GitHub / LinkedIn / Twitter / Email */
export function SocialLinks({ size = 20, className = '' }: SocialLinksProps) {
  const { socials } = profile;
  const items = [
    socials.github && { href: socials.github, label: 'GitHub', icon: <BrandIcon brand="github" size={size} /> },
    socials.linkedin && { href: socials.linkedin, label: 'LinkedIn', icon: <BrandIcon brand="linkedin" size={size} /> },
    socials.twitter && { href: socials.twitter, label: 'Twitter / X', icon: <BrandIcon brand="twitter" size={size} /> },
    { href: `mailto:${socials.email}`, label: 'Email', icon: <Mail size={size} className="text-text-secondary transition-colors group-hover:text-accent" /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target={item.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={item.label}
            title={item.label}
            className="group flex h-11 w-11 items-center justify-center rounded-md border border-bg-tertiary bg-bg-secondary transition-all duration-200 hover:-translate-y-1 hover:border-accent/50"
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
