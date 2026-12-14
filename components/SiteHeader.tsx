'use client';

import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl, type Language } from '@/lib/site-config';
import type { SiteTranslation } from '@/lib/translations';
import { BrandMark } from './BrandMark';

interface SiteHeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  copy: SiteTranslation['nav'];
  whatsappPrefill: string;
}

export function SiteHeader({
  lang,
  onChangeLang,
  copy,
  whatsappPrefill,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const whatsappHref = buildWhatsAppUrl(
    siteConfig.contact.whatsappUrl,
    whatsappPrefill
  );

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE7F5] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand mark (logo with studio navy badge + wordmark) */}
        <a
          href="#home"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-[#10264F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2476E8]"
        >
          <BrandMark size="md" surface="light" priority />
          <span>{siteConfig.brand.name}</span>
        </a>

        {/* Zone 2: Desktop single-line anchor navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {copy.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#53657D] underline-offset-4 transition-colors duration-150 hover:text-[#10264F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2476E8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Animated ID/EN switcher + WhatsApp primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            role="group"
            aria-label={copy.langSwitchLabel}
            className="relative inline-flex items-center rounded-lg border border-[#DCE7F5] bg-[#F2F7FF] p-0.5"
          >
            {(['id', 'en'] as const).map((code) => {
              const isActive = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={isActive}
                  className={`relative z-10 min-h-[32px] rounded-md px-2.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8] ${
                    isActive
                      ? 'text-[#10264F]'
                      : 'text-[#53657D] hover:text-[#10264F]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-language-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-md bg-white shadow-xs"
                    />
                  )}
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#2476E8] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1B62C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.whatsappCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={
              mobileMenuOpen ? copy.menuCloseLabel : copy.menuOpenLabel
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#DCE7F5] text-[#10264F] transition-colors duration-150 hover:bg-[#F2F7FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#2476E8]"
      />

      {/* Mobile & tablet navigation drawer */}
      {mobileMenuOpen && (
        <motion.div
          id="mobile-navigation-panel"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-[#DCE7F5] bg-white px-4 py-4 lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            {copy.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={handleMobileNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#10264F] transition-colors duration-150 hover:bg-[#F2F7FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#DCE7F5] pt-4 sm:hidden">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleMobileNavClick}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2476E8] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1B62C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.whatsappCta}</span>
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
