'use client';

import React from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  MessageCircle,
  Code2,
  ExternalLink,
} from 'lucide-react';
import {
  siteConfig,
  getActiveSocialLinks,
  buildWhatsAppUrl,
  type Language,
} from '@/lib/site-config';
import type { SiteTranslation } from '@/lib/translations';
import { BrandMark } from './BrandMark';

interface FoundersContactFooterProps {
  lang: Language;
  foundersCopy: SiteTranslation['founders'];
  contactCopy: SiteTranslation['contact'];
  footerCopy: SiteTranslation['footer'];
  navItems: SiteTranslation['nav']['items'];
}

export function FoundersContactFooter({
  lang,
  foundersCopy,
  contactCopy,
  footerCopy,
  navItems,
}: FoundersContactFooterProps) {
  const activeSocials = getActiveSocialLinks();
  const whatsappHref = buildWhatsAppUrl(
    siteConfig.contact.whatsappUrl,
    contactCopy.whatsappPrefill
  );

  return (
    <>
      {/* Section 10: Meet Our Founders (four architectural studio cards) */}
      <section
        id="founders"
        aria-labelledby="founders-heading"
        className="scroll-mt-20 border-b border-[#DCE7F5] bg-[#F2F7FF]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#2476E8]">
              {foundersCopy.eyebrow}
            </p>
            <h2
              id="founders-heading"
              className="mt-4 text-balance font-display text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#10264F] sm:text-4xl"
            >
              {foundersCopy.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#53657D]">
              {foundersCopy.subheading}
            </p>
          </div>

          <div
            data-testid="founders-grid"
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {siteConfig.founders.map((founder, idx) => {
              const displayName =
                founder.name ??
                `${foundersCopy.placeholderNamePrefix} 0${idx + 1}`;
              const displayRole =
                founder.role?.[lang] ?? foundersCopy.placeholderRole;
              const displayBio =
                founder.bio?.[lang] ?? foundersCopy.placeholderBio;

              return (
                <article
                  key={founder.id}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCE7F5] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    {founder.photoSrc ? (
                      <div className="relative aspect-[4/3] w-full border-b border-[#DCE7F5] bg-[#EAF1FC]">
                        <Image
                          src={founder.photoSrc}
                          alt={displayName}
                          fill
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1B3A] to-[#173972] p-5 text-white">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#2476E8]/30 blur-xl"
                        />
                        <div className="relative flex items-center justify-between text-xs font-semibold text-[#9AC2FA]">
                          <span className="tabular-nums">0{idx + 1}</span>
                          <span>{siteConfig.brand.name}</span>
                        </div>
                        <div className="relative flex items-end justify-between gap-2">
                          <span className="font-display text-2xl font-bold tracking-tight text-white tabular-nums">
                            F·0{idx + 1}
                          </span>
                          <span className="text-[11px] text-[#D7E4F8]/85">
                            {foundersCopy.placeholderPhotoLabel}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="p-6">
                      <h3 className="font-display text-lg font-bold text-[#10264F]">
                        {displayName}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#2476E8]">
                        {displayRole}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#53657D]">
                        {displayBio}
                      </p>
                    </div>
                  </div>

                  {founder.profileUrl && (
                    <div className="border-t border-[#DCE7F5] px-6 py-4">
                      <a
                        href={founder.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10264F] transition-colors duration-150 hover:text-[#2476E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8]"
                      >
                        <span>{foundersCopy.profileLinkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 11: Contact and Confirmed Social Links */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-sm font-semibold tracking-wide text-[#2476E8]">
                  {contactCopy.eyebrow}
                </p>
                <h2
                  id="contact-heading"
                  className="mt-4 text-balance font-display text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#10264F] sm:text-4xl"
                >
                  {contactCopy.heading}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#53657D]">
                  {contactCopy.subheading}
                </p>
              </div>

              <div className="mt-10">
                <h3 className="font-display text-sm font-bold text-[#10264F]">
                  {contactCopy.channelsTitle}
                </h3>

                <ul className="mt-4 divide-y divide-[#DCE7F5] border-y border-[#DCE7F5]">
                  {activeSocials.map((channel) => (
                    <li key={channel.id}>
                      <a
                        href={channel.href ?? '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[56px] items-center justify-between gap-4 py-3 text-sm transition-colors duration-150 hover:text-[#2476E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8]"
                      >
                        <span className="flex items-center gap-3 font-semibold text-[#10264F]">
                          {channel.id === 'whatsapp' ? (
                            <MessageCircle
                              className="h-4 w-4 text-[#2476E8]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Code2
                              className="h-4 w-4 text-[#2476E8]"
                              aria-hidden="true"
                            />
                          )}
                          <span>{channel.label}</span>
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-[#53657D]">
                          <span>{channel.displayValue}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs leading-relaxed text-[#53657D]">
                  {contactCopy.pendingNote}
                </p>
              </div>
            </div>

            {/* Primary WhatsApp conversion card in high-contrast studio navy */}
            <div className="lg:col-span-6">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#0B1B3A] p-8 text-white sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#2476E8]/30 blur-3xl"
                />

                <div className="relative">
                  <p className="text-xs font-semibold text-[#9AC2FA]">
                    WhatsApp · {siteConfig.contact.whatsappNumberDisplay}
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {contactCopy.whatsappCardTitle}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#D7E4F8]">
                    {contactCopy.whatsappCardDescription}
                  </p>
                </div>

                <div className="relative mt-10">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#2476E8] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(36,118,232,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#3686F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AC2FA] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{contactCopy.whatsappButtonLabel}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: Footer */}
      <footer className="bg-[#0B1B3A] text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-3">
                <BrandMark size="md" surface="dark" />
                <p className="font-display text-xl font-bold tracking-tight text-white">
                  {siteConfig.brand.name}
                </p>
              </div>
              <p className="mt-3 text-sm font-semibold text-[#9AC2FA]">
                {siteConfig.brand.slogan}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D7E4F8]">
                {footerCopy.tagline}
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-semibold text-white">
                {footerCopy.quickLinksTitle}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#D7E4F8]">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AC2FA]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-semibold text-white">
                {footerCopy.connectTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#D7E4F8]">
                {activeSocials.map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.href ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AC2FA]"
                    >
                      <span>{channel.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/15 pt-6 text-xs text-[#B6CAE8]">
            <p>
              © {new Date().getFullYear()} {footerCopy.copyright}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
