export type Language = 'id' | 'en';

export type ProjectStatus = 'live' | 'in_development' | 'concept';

export interface ProjectConfig {
  id: 'muaraku' | 'hadir' | 'teman';
  name: string;
  status: ProjectStatus;
  /** Set to null until a live release URL is confirmed */
  liveUrl: string | null;
  /** Optional path under /public (e.g. '/assets/muaraku.png'). Leave null until real screenshot is uploaded. */
  screenshotSrc: string | null;
}

export interface FounderConfig {
  id: string;
  /** Replace null with real photo path (e.g. '/assets/founders/name.jpg') */
  photoSrc: string | null;
  /** Replace null with real founder name */
  name: string | null;
  /** Replace null with real role/title */
  role: { id: string; en: string } | null;
  /** Replace null with short bio */
  bio: { id: string; en: string } | null;
  /** Optional profile URL (LinkedIn, GitHub, personal site) */
  profileUrl: string | null;
}

export interface SocialLinkConfig {
  id: 'whatsapp' | 'github' | 'facebook' | 'instagram' | 'x' | 'email';
  label: string;
  displayValue: string;
  /** Set to null while pending owner-provided URL; unavailable links are automatically hidden in the UI */
  href: string | null;
}

/**
 * Editable Studio Configuration
 * Update stats, logo path, project URLs/screenshots, founders, and contact links here.
 */
export const siteConfig = {
  brand: {
    name: 'Niraspire Labs',
    slogan: 'Explore. Create. Aspire.',
    /** Official transparent logo processed from owner-supplied asset */
    logoSrc: '/assets/niraspire-mark.png' as string | null,
    logoAlt: 'Niraspire Labs logo',
  },

  /**
   * Editable Statistics
   * Set clientCount to a real integer when available (e.g. 12).
   * Keep null to display honest neutral text without fabricating numbers.
   */
  stats: {
    clientCount: null as number | null,
    featuredProjectCount: 3 as number | null,
    serviceCategoriesCount: 4 as number | null,
  },

  contact: {
    whatsappNumberDisplay: '+62 851-2939-6916',
    whatsappUrl: 'https://wa.me/6285129396916',
    socials: [
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        displayValue: '+62 851-2939-6916',
        href: 'https://wa.me/6285129396916',
      },
      {
        id: 'github',
        label: 'GitHub',
        displayValue: 'github.com/Konatsu13',
        href: 'https://github.com/Konatsu13',
      },
      {
        id: 'facebook',
        label: 'Facebook',
        displayValue: '',
        href: null,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        displayValue: '',
        href: null,
      },
      {
        id: 'x',
        label: 'X',
        displayValue: '',
        href: null,
      },
      {
        id: 'email',
        label: 'Email',
        displayValue: '',
        href: null,
      },
    ] as SocialLinkConfig[],
  },

  projects: [
    {
      id: 'muaraku',
      name: 'MuaraKu',
      status: 'live',
      liveUrl: 'https://muaraku.id',
      screenshotSrc: null,
    },
    {
      id: 'hadir',
      name: 'HADIR',
      status: 'in_development',
      liveUrl: null,
      screenshotSrc: null,
    },
    {
      id: 'teman',
      name: 'TEMAN',
      status: 'in_development',
      liveUrl: null,
      screenshotSrc: null,
    },
  ] as ProjectConfig[],

  founders: [
    {
      id: 'founder-1',
      photoSrc: null,
      name: null,
      role: null,
      bio: null,
      profileUrl: null,
    },
    {
      id: 'founder-2',
      photoSrc: null,
      name: null,
      role: null,
      bio: null,
      profileUrl: null,
    },
    {
      id: 'founder-3',
      photoSrc: null,
      name: null,
      role: null,
      bio: null,
      profileUrl: null,
    },
    {
      id: 'founder-4',
      photoSrc: null,
      name: null,
      role: null,
      bio: null,
      profileUrl: null,
    },
  ] as FounderConfig[],
} as const;

export function getActiveSocialLinks(
  socials: readonly SocialLinkConfig[] = siteConfig.contact.socials
): SocialLinkConfig[] {
  return socials.filter(
    (item): item is SocialLinkConfig & { href: string } =>
      typeof item.href === 'string' && item.href.trim().length > 0
  );
}

export function buildWhatsAppUrl(
  baseUrl: string = siteConfig.contact.whatsappUrl,
  message?: string
): string {
  if (!message || message.trim().length === 0) {
    return baseUrl;
  }
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}text=${encodeURIComponent(message.trim())}`;
}
