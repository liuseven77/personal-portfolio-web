import { useState } from 'react';
import { Globe } from 'lucide-react';

/** 品牌 slug → simple-icons 标识 */
const SLUGS: Record<string, string> = {
  github: 'github',
  linkedin: 'linkedin',
  twitter: 'x', // 新 X 标识
  x: 'x',
  email: 'gmail', // 仅作兜底，Contact 里 email 用 lucide Mail
};

interface BrandIconProps {
  brand: keyof typeof SLUGS | string;
  size?: number;
  className?: string;
  /** 图标颜色（simple-icons 支持 hex，不带 #） */
  color?: string;
}

/**
 * 品牌图标（lucide 已移除品牌 logo）。
 * 用 simple-icons CDN 渲染，加载失败回退为 Globe。
 * 颜色随 currentColor 思路：默认用 text-secondary 的 hex，可在 hover 组切 accent。
 */
export function BrandIcon({ brand, size = 18, className = '', color = 'A3A3A3' }: BrandIconProps) {
  const [error, setError] = useState(false);
  const slug = SLUGS[brand] ?? brand;

  if (error) {
    return <Globe size={size} className={className} />;
  }
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/${color}`}
      alt={brand}
      width={size}
      height={size}
      loading="lazy"
      style={{ width: size, height: size }}
      className={className}
      onError={() => setError(true)}
    />
  );
}
