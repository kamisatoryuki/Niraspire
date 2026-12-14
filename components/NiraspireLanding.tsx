'use client';

import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { Language } from '@/lib/site-config';
import { translations } from '@/lib/translations';
import { SiteHeader } from './SiteHeader';
import { HeroSection } from './HeroSection';
import { SloganStatsSection } from './SloganStatsSection';
import { AboutServicesSection } from './AboutServicesSection';
import { ProjectsProcessSection } from './ProjectsProcessSection';
import { PricingSection } from './PricingSection';
import { FoundersContactFooter } from './FoundersContactFooter';

export function NiraspireLanding() {
  const [lang, setLang] = useState<Language>('id');
  const copy = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy.metaTitle;
  }, [lang, copy.metaTitle]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#53657D]">
        <SiteHeader
          lang={lang}
          onChangeLang={setLang}
          copy={copy.nav}
          whatsappPrefill={copy.hero.primaryCtaPrefill}
        />

        <main>
          <HeroSection copy={copy.hero} />

          <SloganStatsSection
            sloganCopy={copy.slogan}
            statsCopy={copy.stats}
          />

          <AboutServicesSection
            aboutCopy={copy.about}
            servicesCopy={copy.services}
          />

          <ProjectsProcessSection
            projectsCopy={copy.projects}
            processCopy={copy.process}
          />

          <PricingSection copy={copy.pricing} />

          <FoundersContactFooter
            lang={lang}
            foundersCopy={copy.founders}
            contactCopy={copy.contact}
            footerCopy={copy.footer}
            navItems={copy.nav.items}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
