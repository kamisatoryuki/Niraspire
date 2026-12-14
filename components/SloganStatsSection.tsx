'use client';

import React from 'react';
import { motion } from 'motion/react';
import { siteConfig } from '@/lib/site-config';
import { formatOptionalStatValue, type SiteTranslation } from '@/lib/translations';
import { CountUpNumber } from './CountUpNumber';
import { BrandMark } from './BrandMark';

interface SloganStatsSectionProps {
  sloganCopy: SiteTranslation['slogan'];
  statsCopy: SiteTranslation['stats'];
}

export function SloganStatsSection({
  sloganCopy,
  statsCopy,
}: SloganStatsSectionProps) {
  const clientStat = formatOptionalStatValue(
    siteConfig.stats.clientCount,
    statsCopy.clientsNeutralValue
  );
  const projectStat = formatOptionalStatValue(
    siteConfig.stats.featuredProjectCount,
    '—'
  );
  const serviceStat = formatOptionalStatValue(
    siteConfig.stats.serviceCategoriesCount,
    '—'
  );

  const sloganWords = sloganCopy.statement.split(' ');

  return (
    <>
      {/* Section 3: Architectural Typographic Slogan Band */}
      <section
        aria-labelledby="slogan-heading"
        className="relative overflow-hidden bg-[#0B1B3A] text-white"
      >
        {/* Crisp architectural hairline grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:64px_64px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#2476E8]/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <BrandMark size="sm" surface="dark" />
                <p className="text-sm font-semibold tracking-wide text-[#9AC2FA]">
                  {sloganCopy.eyebrow}
                </p>
              </div>

              <h2
                id="slogan-heading"
                className="mt-5 font-display text-[clamp(2.35rem,5vw,4.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
              >
                {sloganWords.map((word, idx) => (
                  <span
                    key={word}
                    className={`mr-3 inline-block ${
                      idx === 1 ? 'text-[#60A5FA]' : 'text-white'
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-w-lg text-base leading-[1.7] text-[#D7E4F8] lg:col-span-5"
            >
              {sloganCopy.description}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Section 4: Editable Studio Statistics Strip with Count-Up Animation */}
      <section
        aria-labelledby="stats-heading"
        className="border-b border-[#DCE7F5] bg-[#F2F7FF]"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 id="stats-heading" className="sr-only">
            {statsCopy.heading}
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#DCE7F5]">
            <div className="md:pr-10">
              <p className="text-xs font-semibold tracking-wide text-[#2476E8]">
                {statsCopy.clientsLabel}
              </p>
              <p
                data-testid="client-stat-value"
                className={`mt-3 font-display font-bold tracking-tight text-[#10264F] ${
                  clientStat.hasNumber
                    ? 'text-4xl sm:text-5xl tabular-nums'
                    : 'text-xl sm:text-2xl'
                }`}
              >
                {clientStat.hasNumber && siteConfig.stats.clientCount !== null ? (
                  <CountUpNumber
                    target={siteConfig.stats.clientCount}
                    suffix="+"
                    duration={1.1}
                  />
                ) : (
                  clientStat.display
                )}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#53657D]">
                {clientStat.hasNumber
                  ? statsCopy.clientsConfirmedHint
                  : statsCopy.clientsNeutralHint}
              </p>
            </div>

            <div className="md:px-10">
              <p className="text-xs font-semibold tracking-wide text-[#2476E8]">
                {statsCopy.projectsLabel}
              </p>
              <p className="mt-3 font-display text-4xl font-bold tracking-tight text-[#10264F] tabular-nums sm:text-5xl">
                {projectStat.hasNumber &&
                siteConfig.stats.featuredProjectCount !== null ? (
                  <CountUpNumber
                    target={siteConfig.stats.featuredProjectCount}
                    duration={1.0}
                  />
                ) : (
                  projectStat.display
                )}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#53657D]">
                {statsCopy.projectsHint}
              </p>
            </div>

            <div className="md:pl-10">
              <p className="text-xs font-semibold tracking-wide text-[#2476E8]">
                {statsCopy.servicesLabel}
              </p>
              <p className="mt-3 font-display text-4xl font-bold tracking-tight text-[#10264F] tabular-nums sm:text-5xl">
                {serviceStat.hasNumber &&
                siteConfig.stats.serviceCategoriesCount !== null ? (
                  <CountUpNumber
                    target={siteConfig.stats.serviceCategoriesCount}
                    duration={1.1}
                  />
                ) : (
                  serviceStat.display
                )}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#53657D]">
                {statsCopy.servicesHint}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
