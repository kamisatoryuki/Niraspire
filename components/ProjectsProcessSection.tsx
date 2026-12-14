'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Code2,
  Clock,
  CheckCircle2,
  Search,
  Users,
  CalendarCheck,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import type { SiteTranslation } from '@/lib/translations';

interface ProjectsProcessSectionProps {
  projectsCopy: SiteTranslation['projects'];
  processCopy: SiteTranslation['process'];
}

export function ProjectsProcessSection({
  projectsCopy,
  processCopy,
}: ProjectsProcessSectionProps) {
  const githubChannel = siteConfig.contact.socials.find(
    (s) => s.id === 'github' && s.href
  );

  const flagshipProject = siteConfig.projects.find((p) => p.id === 'muaraku');
  const conceptProjects = siteConfig.projects.filter((p) => p.id !== 'muaraku');

  return (
    <>
      {/* Section 7: Selected Projects (Flagship + Concept Pair) */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-20 border-b border-[#DCE7F5] bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#2476E8]">
                {projectsCopy.eyebrow}
              </p>
              <h2
                id="projects-heading"
                className="mt-4 text-balance font-display text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#10264F] sm:text-4xl"
              >
                {projectsCopy.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#53657D]">
                {projectsCopy.subheading}
              </p>
            </div>

            {githubChannel?.href && (
              <a
                href={githubChannel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-xl border border-[#DCE7F5] bg-white px-4 py-2.5 text-sm font-semibold text-[#10264F] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2476E8] hover:bg-[#F2F7FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8]"
              >
                <Code2 className="h-4 w-4 text-[#2476E8]" aria-hidden="true" />
                <span>{projectsCopy.githubLinkLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>

          {/* Flagship Live Project: MuaraKu */}
          {flagshipProject && (
            <article className="mt-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#DCE7F5] bg-white shadow-[0_14px_36px_-20px_rgba(16,38,79,0.2)] lg:grid-cols-12">
              {/* Visual showcase pane in Studio Navy */}
              <div className="relative border-b border-[#DCE7F5] bg-[#0B1B3A] p-6 text-white sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
                {flagshipProject.screenshotSrc ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-white">
                    <Image
                      src={flagshipProject.screenshotSrc}
                      alt={`${flagshipProject.name} preview`}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#10264F] p-5 sm:p-6">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="font-display text-xs font-semibold text-white">
                        muaraku.id
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9AC2FA]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{projectsCopy.statusLabels.live}</span>
                      </span>
                    </div>

                    <div className="my-5 space-y-3">
                      <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#0B1B3A] px-4 py-3">
                        <Search className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                        <span className="truncate text-xs font-medium text-[#D7E4F8] sm:text-sm">
                          {projectsCopy.previewLabels.muarakuSearchPrompt}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#9AC2FA]">
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>01 · AI Match</span>
                          </div>
                          <p className="mt-2 font-display text-sm font-semibold text-white">
                            {projectsCopy.previewLabels.muarakuMatchOne}
                          </p>
                        </div>

                        <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#9AC2FA]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>02 · Structured Report</span>
                          </div>
                          <p className="mt-2 font-display text-sm font-semibold text-white">
                            {projectsCopy.previewLabels.muarakuMatchTwo}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#9AC2FA]/85">
                      {projectsCopy.items.muaraku.previewNote}
                    </p>
                  </div>
                )}
              </div>

              {/* Content details pane */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                    <span className="text-[#53657D]">
                      {projectsCopy.items.muaraku.category}
                    </span>
                    <span aria-hidden="true" className="text-[#DCE7F5]">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1565C0]">
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#2476E8]"
                        aria-hidden="true"
                      />
                      <span>{projectsCopy.items.muaraku.statusLabel}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#10264F] sm:text-3xl">
                    {flagshipProject.name}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#53657D]">
                    {projectsCopy.items.muaraku.summary}
                  </p>
                </div>

                {flagshipProject.liveUrl && (
                  <div className="mt-8 border-t border-[#DCE7F5] pt-6">
                    <a
                      href={flagshipProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2476E8] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1B62C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2476E8]"
                    >
                      <span>{projectsCopy.items.muaraku.ctaLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                )}
              </div>
            </article>
          )}

          {/* In-Development / Concept Pair: HADIR & TEMAN */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {conceptProjects.map((project) => {
              const itemCopy = projectsCopy.items[project.id];
              const isHadir = project.id === 'hadir';
              const ConceptIcon = isHadir ? CalendarCheck : Users;
              const columns = isHadir
                ? projectsCopy.previewLabels.hadirColumns
                : projectsCopy.previewLabels.temanColumns;

              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCE7F5] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2476E8]/45 hover:shadow-sm sm:p-8"
                >
                  <div>
                    {/* Domain-Matched Concept UI Board */}
                    <div className="rounded-2xl border border-[#DCE7F5] bg-[#F2F7FF] p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE7F5] bg-white text-[#2476E8]">
                            <ConceptIcon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="font-display text-sm font-bold text-[#10264F]">
                            {project.name}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[#53657D]">
                          {projectsCopy.statusLabels[project.status]}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2">
                        {columns.map((col, idx) => (
                          <div
                            key={col}
                            className="rounded-lg border border-[#DCE7F5] bg-white p-2.5"
                          >
                            <span className="block text-[10px] font-semibold text-[#2476E8] tabular-nums">
                              0{idx + 1}
                            </span>
                            <span className="mt-1 block truncate text-xs font-semibold text-[#10264F]">
                              {col}
                            </span>
                          </div>
                        ))}
                      </div>

                      <p className="mt-3 text-xs text-[#53657D]">
                        {itemCopy.previewNote}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                        <span className="text-[#53657D]">
                          {itemCopy.category}
                        </span>
                        <span aria-hidden="true" className="text-[#DCE7F5]">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#53657D]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{itemCopy.statusLabel}</span>
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-[#10264F]">
                        {project.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#53657D] sm:text-base">
                        {itemCopy.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#DCE7F5] pt-4 text-sm font-medium text-[#53657D]">
                    {itemCopy.ctaLabel}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Four-Step Process (Discuss, Plan, Build, Launch) */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="border-b border-[#DCE7F5] bg-[#F2F7FF]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#2476E8]">
              {processCopy.eyebrow}
            </p>
            <h2
              id="process-heading"
              className="mt-4 text-balance font-display text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#10264F] sm:text-4xl"
            >
              {processCopy.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#53657D]">
              {processCopy.subheading}
            </p>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-9 hidden h-[2px] bg-[#DCE7F5] lg:block"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#2476E8]/55"
              />
            </div>

            <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processCopy.steps.map((step) => (
                <li
                  key={step.title}
                  className="group rounded-2xl border border-[#DCE7F5] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2476E8]/45 hover:shadow-sm"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1B3A] font-display text-sm font-bold text-white tabular-nums transition-colors duration-200 group-hover:bg-[#2476E8]">
                    {step.number}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#10264F]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#53657D]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
