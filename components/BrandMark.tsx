import React from 'react';
import Image from 'next/image';
import { siteConfig } from '@/lib/site-config';

interface BrandMarkProps {
  size?: 'sm' | 'md';
  surface?: 'light' | 'dark';
  priority?: boolean;
}

export function BrandMark({
  size = 'md',
  surface = 'light',
  priority = false,
}: BrandMarkProps) {
  if (!siteConfig.brand.logoSrc) {
    return null;
  }

  const isSmall = size === 'sm';
  const imgWidth = isSmall ? 28 : 36;
  const imgHeight = isSmall ? 18 : 23;

  const containerClasses = [
    'inline-flex shrink-0 items-center justify-center transition-transform duration-150',
    isSmall ? 'rounded-lg px-2 py-1.5' : 'rounded-xl px-2.5 py-1.5',
    surface === 'light'
      ? 'bg-[#0B1B3A] shadow-[0_4px_12px_-4px_rgba(11,27,58,0.45)] ring-1 ring-[#173972]/30'
      : 'bg-[#07142E] ring-1 ring-white/15',
  ].join(' ');

  return (
    <span className={containerClasses}>
      <Image
        src={siteConfig.brand.logoSrc}
        alt={siteConfig.brand.logoAlt}
        width={imgWidth}
        height={imgHeight}
        className={
          isSmall
            ? 'h-[18px] w-[28px] object-contain'
            : 'h-[23px] w-[36px] object-contain'
        }
        referrerPolicy="no-referrer"
        priority={priority}
      />
    </span>
  );
}
