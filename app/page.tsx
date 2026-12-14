import React from 'react';
import { NiraspireLanding } from '@/components/NiraspireLanding';
import { siteConfig } from '@/lib/site-config';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.brand.name,
  slogan: siteConfig.brand.slogan,
  description:
    'Creative Technology Studio specializing in Website & Software Development, Poster Design, Banner Design, and Logo Design for UMKM, organizations, and growing businesses.',
  sameAs: ['https://github.com/Konatsu13'],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: '+62-851-2939-6916',
      availableLanguage: ['Indonesian', 'English'],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <NiraspireLanding />
    </>
  );
}
