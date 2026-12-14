'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDownRight,
  MessageCircle,
  Globe,
  FileImage,
  Compass,
  ArrowUpRight,
  Check,
  Smartphone,
  Monitor,
  Layers,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/lib/site-config';
import type { SiteTranslation } from '@/lib/translations';
import { BrandMark } from './BrandMark';

interface HeroSectionProps {
  copy: SiteTranslation['hero'];
}

export function HeroSection({ copy }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const whatsappHref = buildWhatsAppUrl(
    siteConfig.contact.whatsappUrl,
    copy.primaryCtaPrefill
  );

  const lineIcons = [Globe, FileImage, Compass];
  const activeLine = copy.showcaseLines[activeIndex] ?? copy.showcaseLines[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Clean architectural dot-grid accent in top right corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#2476E8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.06] [mask-image:radial-gradient(ellipse_65%_55%_at_78%_28%,#000_35%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#DCE7F5]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial headline & conversion block */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-semibold tracking-wide text-[#2476E8]"
            >
              {copy.positioning}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-5 max-w-xl text-balance font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#10264F]"
            >
              {copy.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-lg text-base leading-[1.7] text-[#53657D] sm:text-lg"
            >
              {copy.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#2476E8] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(36,118,232,0.55)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1B62C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.primaryCta}</span>
              </a>

              <a
                href="#projects"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#DCE7F5] bg-white px-5 py-3 text-sm font-semibold text-[#10264F] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2476E8] hover:bg-[#F2F7FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8] sm:w-auto"
              >
                <span>{copy.secondaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Right studio dual-device visual showcase (Desktop + Mobile preview) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-[#DCE7F5] bg-[#F2F7FF] p-4 sm:p-6">
              {/* Showcase Header & Interactive Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                <div className="flex items-center gap-2.5">
                  <BrandMark size="sm" surface="light" />
                  <span className="font-display text-xs font-semibold text-[#10264F]">
                    {copy.showcaseTitle}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label={copy.showcaseTitle}
                  className="flex items-center gap-1 rounded-lg border border-[#DCE7F5] bg-white p-1"
                >
                  {copy.showcaseLines.map((line, index) => {
                    const IconComponent = lineIcons[index] ?? Globe;
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={line.title}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={line.title}
                        onClick={() => setActiveIndex(index)}
                        className={`relative flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8] ${
                          isActive
                            ? 'text-white'
                            : 'text-[#53657D] hover:text-[#10264F]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-showcase-tab"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-md bg-[#2476E8]"
                          />
                        )}
                        <IconComponent
                          className="relative z-10 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="relative z-10 hidden sm:inline tabular-nums">
                          0{index + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Layered Desktop Frame + Mobile Companion Frame */}
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-[#DCE7F5] bg-white shadow-[0_16px_40px_-16px_rgba(16,38,79,0.16)]">
                  {/* Browser Bar */}
                  <div className="flex items-center justify-between border-b border-[#DCE7F5] bg-[#0B1B3A] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-[11px] font-medium text-[#9AC2FA]">
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.showcaseDesktopLabel}</span>
                    </div>
                    <span className="text-[11px] font-medium text-white/80">
                      {siteConfig.brand.name} · {siteConfig.brand.slogan}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#9AC2FA]"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Interactive Stage Content */}
                  <div className="p-5 sm:p-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-semibold text-[#2476E8] tabular-nums">
                            0{activeIndex + 1} / 0{copy.showcaseLines.length}
                          </span>
                          <span className="text-xs font-medium text-[#53657D]">
                            {activeLine?.sampleTag}
                          </span>
                        </div>

                        <h2 className="mt-1.5 font-display text-lg font-bold text-[#10264F] sm:text-xl">
                          {activeLine?.title}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#53657D]">
                          {activeLine?.subtitle}
                        </p>

                        {/* Realistic Interactive Sample Card inside Browser */}
                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12">
                          <div className="rounded-xl border border-[#DCE7F5] bg-[#F2F7FF] p-4 sm:col-span-8">
                            <p className="font-display text-sm font-bold leading-snug text-[#10264F]">
                              {activeLine?.sampleHeading}
                            </p>

                            {activeIndex === 0 && (
                              <div className="mt-3 space-y-2">
                                {activeLine.samplePoints.map((pt) => (
                                  <div
                                    key={pt}
                                    className="flex items-center gap-2 text-xs font-medium text-[#53657D]"
                                  >
                                    <Check
                                      className="h-3.5 w-3.5 shrink-0 text-[#2476E8]"
                                      aria-hidden="true"
                                    />
                                    <span>{pt}</span>
                                  </div>
                                ))}
                                <div className="pt-1.5">
                                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#2476E8] px-3 py-1.5 text-xs font-semibold text-white">
                                    <MessageCircle
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                    <span>{activeLine.sampleCta}</span>
                                  </span>
                                </div>
                              </div>
                            )}

                            {activeIndex === 1 && (
                              <div className="mt-3 space-y-2">
                                <div className="grid grid-cols-1 gap-2">
                                  {activeLine.samplePoints.map((item) => (
                                    <div
                                      key={item}
                                      className="flex items-center justify-between rounded-lg border border-[#DCE7F5] bg-white px-3 py-2"
                                    >
                                      <span className="text-xs font-semibold text-[#10264F]">
                                        {item}
                                      </span>
                                      <Layers
                                        className="h-3.5 w-3.5 text-[#2476E8]"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {activeIndex === 2 && (
                              <div className="mt-3 space-y-2">
                                <div className="grid grid-cols-1 gap-2">
                                  {activeLine.samplePoints.map((pt, idx) => (
                                    <div
                                      key={pt}
                                      className="flex items-center gap-2.5 rounded-lg border border-[#DCE7F5] bg-white px-3 py-2 text-xs font-semibold text-[#10264F]"
                                    >
                                      <span className="text-[11px] font-bold text-[#2476E8] tabular-nums">
                                        0{idx + 1}
                                      </span>
                                      <span>{pt}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Crisp Mobile Companion Card */}
                          <div className="flex flex-col justify-between rounded-xl bg-[#0B1B3A] p-3.5 text-white sm:col-span-4">
                            <div className="flex items-center justify-between text-[11px] text-[#9AC2FA]">
                              <span className="inline-flex items-center gap-1 font-medium">
                                <Smartphone
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                <span>{copy.showcaseMobileLabel}</span>
                              </span>
                            </div>

                            <div className="my-3 space-y-1.5">
                              <p className="font-display text-xs font-bold text-white">
                                {activeLine?.tabLabel}
                              </p>
                              <div className="h-1.5 w-full rounded bg-white/15">
                                <div className="h-full w-3/4 rounded bg-[#2476E8]" />
                              </div>
                              <p className="text-[11px] leading-snug text-[#D7E4F8]">
                                {activeLine?.samplePoints[0]}
                              </p>
                            </div>

                            <div className="rounded-md bg-[#2476E8] px-2.5 py-1.5 text-center text-[11px] font-semibold text-white">
                              WhatsApp
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Clean Selector Cards (Full Readable Labels, No Clipping) */}
                    <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {copy.showcaseLines.map((line, index) => {
                        const isActive = index === activeIndex;
                        return (
                          <button
                            key={line.title}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            className={`rounded-xl border px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8] ${
                              isActive
                                ? 'border-[#2476E8]/45 bg-[#F2F7FF] text-[#10264F]'
                                : 'border-[#DCE7F5] bg-white text-[#53657D] hover:bg-[#FAFBFD] hover:text-[#10264F]'
                            }`}
                          >
                            <span className="block text-[11px] font-semibold text-[#2476E8] tabular-nums">
                              0{index + 1}
                            </span>
                            <span className="mt-0.5 block whitespace-nowrap text-xs font-semibold">
                              {line.tabLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
