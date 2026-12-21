import React from 'react';
import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import {
  Hanken_Grotesk,
  IBM_Plex_Sans_Arabic,
  Instrument_Serif,
  Noto_Naskh_Arabic,
} from 'next/font/google';
import '../globals.css';
import { routing } from '@/src/i18n/routing';
import { THEME_INIT_SCRIPT } from '@/src/config/theme';
import { siteConfig, type Locale } from '@/src/config/site';
import { getContent } from '@/src/content';
import { getDirection } from '@/src/lib/i18n';
import { ThemeProvider } from '@/src/components/ThemeProvider';
import { SkipLink } from '@/src/components/SkipLink';
import { Header } from '@/src/components/Header';
import { Footer } from '@/src/components/Footer';
import { PageTransition } from '@/src/components/PageTransition';
import { ScrollToTop } from '@/src/components/ScrollToTop';
import { SmoothScrollProvider } from '@/src/components/SmoothScrollProvider';

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-hanken-grotesk',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-arabic',
  display: 'swap',
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['500'],
  variable: '--font-noto-naskh-arabic',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const content = getContent(locale);

  return {
    title: content.meta.siteTitle,
    description: content.meta.siteDescription,
    metadataBase: new URL(siteConfig.baseUrl),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) {
    notFound();
  }

  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);

  const messages = await getMessages();
  const content = getContent(locale);
  const dir = getDirection(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.fullName.en,
    alternateName: siteConfig.fullName.ar,
    foundingDate: String(siteConfig.establishedYear),
    telephone: '+97126588099',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+97126588099',
        contactType: 'office',
        areaServed: 'AE',
        availableLanguage: ['en', 'ar'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+971544441374',
        contactType: 'mobile',
        areaServed: 'AE',
        availableLanguage: ['en', 'ar'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Abu Dhabi',
      addressCountry: 'AE',
    },
    description: content.meta.siteDescription,
  };

  return (
    <html
      lang={locale}
      dir={dir}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${hankenGrotesk.variable} ${instrumentSerif.variable} ${ibmPlexArabic.variable} ${notoNaskhArabic.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] antialiased">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <SmoothScrollProvider />
            <ScrollToTop />
            <SkipLink label={content.common.skipToContent} />
            <Header />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer locale={locale} />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
