'use client';

import React from 'react';
import { Info, MessageCircle, ArrowRight, Check } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/lib/site-config';
import {
  parseStartingPriceAmount,
  type SiteTranslation,
} from '@/lib/translations';
import { CountUpNumber } from './CountUpNumber';

interface PricingSectionProps {
  copy: SiteTranslation['pricing'];
}

export function PricingSection({ copy }: PricingSectionProps) {
  const whatsappHref = buildWhatsAppUrl(
    siteConfig.contact.whatsappUrl,
    copy.ctaPrefill
  );

  const starterIds = [
    'simple-landing',
    'company-profile',
    'digital-catalog',
  ] as const;

  const starterCards = copy.rows.filter(
    (
      r
    ): r is typeof r & {
      id: 'simple-landing' | 'company-profile' | 'digital-catalog';
    } => (starterIds as readonly string[]).includes(r.id)
  );

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-20 border-b border-[#DCE7F5] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#2476E8]">
              {copy.eyebrow}
            </p>
            <h2
              id="pricing-heading"
              className="mt-4 text-balance font-display text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#10264F] sm:text-4xl"
            >
              {copy.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#53657D]">
              {copy.subheading}
            </p>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-xl bg-[#2476E8] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1B62C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.ctaLabel}</span>
          </a>
        </div>

        {/* 3-Card UMKM Starting Overview with CountUp Animation */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {starterCards.map((card) => {
            const isNavySpotlight = card.id === 'company-profile';
            const parsedPrice = parseStartingPriceAmount(card.price);
            const highlights = copy.starterHighlights[card.id] ?? [];

            return (
              <div
                key={card.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8 ${
                  isNavySpotlight
                    ? 'border-[#0B1B3A] bg-[#0B1B3A] text-white shadow-[0_18px_40px_-20px_rgba(11,27,58,0.55)]'
                    : 'border-[#DCE7F5] bg-[#F2F7FF]/55 text-[#10264F]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`text-xs font-semibold ${
                        isNavySpotlight ? 'text-[#9AC2FA]' : 'text-[#2476E8]'
                      }`}
                    >
                      {copy.startFromLabel}
                    </p>
                    {isNavySpotlight && (
                      <span className="text-xs font-semibold text-[#60A5FA]">
                        {copy.recommendedTag}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2 font-display text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${
                      isNavySpotlight ? 'text-white' : 'text-[#10264F]'
                    }`}
                  >
                    {parsedPrice ? (
                      <CountUpNumber
                        target={parsedPrice.amount}
                        prefix={parsedPrice.prefix}
                        suffix={parsedPrice.suffix}
                        formatThousands
                        duration={1.25}
                      />
                    ) : (
                      card.price
                    )}
                  </p>

                  <h3
                    className={`mt-4 font-display text-xl font-bold ${
                      isNavySpotlight ? 'text-white' : 'text-[#10264F]'
                    }`}
                  >
                    {card.service}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isNavySpotlight ? 'text-[#D7E4F8]' : 'text-[#53657D]'
                    }`}
                  >
                    {card.note}
                  </p>

                  <ul
                    className={`mt-6 space-y-2.5 border-t pt-5 text-sm ${
                      isNavySpotlight
                        ? 'border-white/15 text-[#D7E4F8]'
                        : 'border-[#DCE7F5] text-[#53657D]'
                    }`}
                  >
                    {highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isNavySpotlight
                              ? 'text-[#60A5FA]'
                              : 'text-[#2476E8]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href={buildWhatsAppUrl(
                      siteConfig.contact.whatsappUrl,
                      `${copy.ctaPrefill} (${card.service})`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8] ${
                      isNavySpotlight
                        ? 'bg-[#2476E8] text-white hover:bg-[#3686F5]'
                        : 'border border-[#DCE7F5] bg-white text-[#10264F] hover:border-[#2476E8] hover:text-[#2476E8]'
                    }`}
                  >
                    <span>{copy.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete Transparent Rate Sheet (All 8 Services with CountUp) */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#DCE7F5] bg-white">
          <div className="hidden border-b border-[#DCE7F5] bg-[#F2F7FF] px-6 py-4 text-xs font-semibold text-[#10264F] md:grid md:grid-cols-12 md:gap-4">
            <div className="md:col-span-4">{copy.tableHeaders.service}</div>
            <div className="md:col-span-3">{copy.tableHeaders.estimate}</div>
            <div className="md:col-span-5">{copy.tableHeaders.scope}</div>
          </div>

          <div className="divide-y divide-[#DCE7F5]">
            {copy.rows.map((row) => {
              const parsed = row.isNumericStart
                ? parseStartingPriceAmount(row.price)
                : null;

              return (
                <div
                  key={row.id}
                  className="grid grid-cols-1 gap-2 px-5 py-5 transition-colors duration-150 hover:bg-[#F2F7FF]/55 sm:px-6 md:grid-cols-12 md:items-center md:gap-4"
                >
                  <div className="font-display text-base font-bold text-[#10264F] md:col-span-4">
                    {row.service}
                  </div>

                  <div className="md:col-span-3">
                    {row.isNumericStart ? (
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="text-xs font-medium text-[#53657D]">
                          {copy.startFromLabel}
                        </span>
                        <span className="font-display text-lg font-bold text-[#2476E8] tabular-nums">
                          {parsed ? (
                            <CountUpNumber
                              target={parsed.amount}
                              prefix={parsed.prefix}
                              suffix={parsed.suffix}
                              formatThousands
                              duration={1.15}
                            />
                          ) : (
                            row.price
                          )}
                        </span>
                      </div>
                    ) : (
                      <span className="font-display text-sm font-semibold text-[#10264F]">
                        {row.price}
                      </span>
                    )}
                  </div>

                  <div className="text-sm leading-relaxed text-[#53657D] md:col-span-5">
                    {row.note}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scope caveats & separate third-party costs */}
        <div className="mt-6 rounded-2xl border border-[#DCE7F5] bg-[#F2F7FF] p-6 sm:p-7">
          <div className="flex items-start gap-3.5">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#2476E8]"
              aria-hidden="true"
            />
            <div className="space-y-2 text-sm leading-relaxed text-[#53657D]">
              <h3 className="font-display text-sm font-bold text-[#10264F]">
                {copy.scopeNoticeTitle}
              </h3>
              <p>{copy.scopeNoticeBody}</p>
              <p className="font-medium text-[#10264F]">
                {copy.thirdPartyNoticeBody}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
