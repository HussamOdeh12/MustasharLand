import type { Metadata } from 'next';
import { siteConfig, type Locale } from '@/src/config/site';
import { buildLocalePath } from '@/src/lib/i18n';

interface PageMetadataOptions {
  locale: Locale;
  routePath: string;
  title: string;
  description: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  locale,
  routePath,
  title,
  description,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalPath = buildLocalePath(locale, routePath);
  const enPath = buildLocalePath('en', routePath);
  const arPath = buildLocalePath('ar', routePath);

  return {
    title,
    description,
    metadataBase: new URL(siteConfig.baseUrl),
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: enPath,
        ar: arPath,
        'x-default': enPath,
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'ar' ? 'ar_AE' : 'en_AE',
      url: canonicalPath,
      siteName: siteConfig.fullName[locale],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : undefined,
  };
}
