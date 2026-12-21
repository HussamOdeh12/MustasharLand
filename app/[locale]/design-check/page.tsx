import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/src/config/site';
import { getContent } from '@/src/content';
import { buildPageMetadata } from '@/src/lib/metadata';
import { DesignCheckView } from '@/src/components/DesignCheckView';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  const page = getContent(locale).pages.designCheck;
  return buildPageMetadata({
    locale,
    routePath: '/design-check',
    title: page.title,
    description: page.description,
    noIndex: true,
  });
}

export default async function DesignCheckPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);
  return <DesignCheckView locale={locale} />;
}
