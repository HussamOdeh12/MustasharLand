import {
  company,
  contact,
  EMAIL_PLACEHOLDER,
  POBOX_PLACEHOLDER,
  type Locale,
} from '@/src/content';

export type { Locale };
export { EMAIL_PLACEHOLDER, POBOX_PLACEHOLDER };

export const siteConfig = {
  brandName: {
    en: 'MUSTASHAR LAND',
    ar: 'مستشار لاند',
  },
  brandSuffix: {
    en: 'Engineering Consultancy',
    ar: 'للاستشارات الهندسية',
  },
  fullName: {
    en: company.nameEn,
    ar: company.nameAr,
  },
  tagline: company.tagline,
  city: {
    en: 'Abu Dhabi, UAE',
    ar: 'أبوظبي، الإمارات',
  },
  establishedYear: company.established,
  baseUrl: process.env.APP_URL || 'https://mustasharland.example',
  contact,
  // Feature flags
  flags: {
    showDesignCheckInNav: false,
    enableBlueprints: true,
  },
} as const;

export const navRoutes = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'services', href: '/services' },
  { key: 'projects', href: '/projects' },
  { key: 'contact', href: '/contact' },
] as const;

export type NavRouteKey = (typeof navRoutes)[number]['key'];
