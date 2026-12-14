'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  Globe,
  FileImage,
  PanelTop,
  Compass,
  Check,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/lib/site-config';
import type { SiteTranslation, ServiceItem } from '@/lib/translations';

interface AboutServicesSectionProps {
  aboutCopy: SiteTranslation['about'];
  servicesCopy: SiteTranslation['services'];
}

const serviceIcons: Record<
  ServiceItem['id'],
  React.ComponentType<{ className?: string }>
> = {
  'website-software': Globe,
  'poster-design': FileImage,
  'banner-design': PanelTop,
  'logo-design': Compass,
};

export function AboutServicesSection({
  aboutCopy,
  servicesCopy,
}: AboutServicesSectionProps) {
  return (
    <>
      {/* Section 5: About Niraspire Labs */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-20 border-b border-[#DCE7F5] bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <p className="text-sm font-semibold tracking-wide text-[#2476E8]">
                {aboutCopy.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="mt-4 max-w-xl text-balance font-display text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#10264F] sm:text-4xl"
              >
                {aboutCopy.heading}
              </h2>
              <div className="mt-7 space-y-5 text-base leading-[1.75] text-[#53657D]">
                {aboutCopy.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-6"
            >
              <p className="text-sm font-semibold text-[#10264F]">
                {aboutCopy.principlesTitle}
              </p>
              <div className="mt-5 divide-y divide-[#DCE7F5] border-t border-[#DCE7F5]">
                {aboutCopy.principles.map((principle, idx) => (
                  <div key={principle.title} className="py-6">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-sm font-bold text-[#2476E8] tabular-nums">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#10264F]">
                          {principle.title}
                        </h3>
                        <p className="mt-2 text-sm leading-[1.7] text-[#53657D] sm:text-base">
                          {principle.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 6: Revised 4-Category Products & Services */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="scroll-mt-20 border-b border-[#DCE7F5] bg-[#F2F7FF]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#2476E8]">
                {servicesCopy.eyebrow}
              </p>
              <h2
                id="services-heading"
                className="mt-4 text-balance font-display text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#10264F] sm:text-4xl"
              >
                {servicesCopy.heading}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[#53657D]">
              {servicesCopy.subheading}
            </p>
          </div>

          {/* Balanced 2x2 Product Catalog Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {servicesCopy.items.map((service) => {
              const Icon = serviceIcons[service.id] ?? Globe;
              const isNavySpotlight = service.id === 'website-software';
              const productWhatsappHref = buildWhatsAppUrl(
                siteConfig.contact.whatsappUrl,
                `${servicesCopy.cardCtaPrefillPrefix} ${service.title}.`
              );

              return (
                <article
                  key={service.id}
                  data-testid={`product-card-${service.id}`}
                  className={`flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8 ${
                    isNavySpotlight
                      ? 'border-[#0B1B3A] bg-[#0B1B3A] text-white shadow-[0_18px_42px_-20px_rgba(11,27,58,0.55)]'
                      : 'border-[#DCE7F5] bg-white text-[#10264F] shadow-[0_12px_30px_-20px_rgba(16,38,79,0.14)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <p
                        className={`text-xs font-semibold ${
                          isNavySpotlight ? 'text-[#9AC2FA]' : 'text-[#2476E8]'
                        }`}
                      >
                        <span className="tabular-nums">{service.number}</span>
                        {service.featuredForUmkm && (
                          <>
                            {' '}
                            <span aria-hidden="true">·</span>{' '}
                            {servicesCopy.umkmFocusTag}
                          </>
                        )}
                      </p>

                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          isNavySpotlight
                            ? 'bg-white/10 text-[#9AC2FA]'
                            : 'bg-[#F2F7FF] text-[#2476E8]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3
                      className={`mt-5 font-display text-2xl font-bold tracking-tight ${
                        isNavySpotlight ? 'text-white' : 'text-[#10264F]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`mt-3 text-base leading-relaxed ${
                        isNavySpotlight ? 'text-[#D7E4F8]' : 'text-[#53657D]'
                      }`}
                    >
                      {service.description}
                    </p>

                    {/* Structured Sub-Items List */}
                    <ul
                      className={`mt-6 grid grid-cols-1 gap-2.5 rounded-2xl border p-4 sm:grid-cols-2 ${
                        isNavySpotlight
                          ? 'border-white/15 bg-white/5 text-white'
                          : 'border-[#DCE7F5] bg-[#F2F7FF]/70 text-[#10264F]'
                      }`}
                    >
                      {service.subItems.map((subItem) => (
                        <li
                          key={subItem}
                          className="flex items-start gap-2.5 text-sm font-medium leading-snug"
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isNavySpotlight
                                ? 'text-[#60A5FA]'
                                : 'text-[#2476E8]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{subItem}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Subtle Visual Format Strip per Product */}
                    <div
                      className={`mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium ${
                        isNavySpotlight ? 'text-[#9AC2FA]' : 'text-[#53657D]'
                      }`}
                    >
                      <span>
                        {service.id === 'website-software' &&
                          servicesCopy.previewWebsiteTitle}
                        {service.id === 'poster-design' &&
                          servicesCopy.previewPosterLabel}
                        {service.id === 'banner-design' &&
                          servicesCopy.previewBannerLabel}
                        {service.id === 'logo-design' &&
                          servicesCopy.previewLogoLabel}
                      </span>
                      <span>{service.audienceNote}</span>
                    </div>
                  </div>

                  <div
                    className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${
                      isNavySpotlight ? 'border-white/15' : 'border-[#DCE7F5]'
                    }`}
                  >
                    <a
                      href={productWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8] ${
                        isNavySpotlight
                          ? 'bg-[#2476E8] text-white hover:bg-[#3686F5]'
                          : 'border border-[#DCE7F5] bg-[#F2F7FF] text-[#10264F] hover:border-[#2476E8] hover:bg-[#2476E8] hover:text-white'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{servicesCopy.cardCtaLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
