import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/src/config/site';
import { getContent } from '@/src/content';
import { buildPageMetadata } from '@/src/lib/metadata';
import { HeroSection } from '@/src/components/home/HeroSection';
import { ShowcaseSlider } from '@/src/components/home/ShowcaseSlider';
import { KeyFigures } from '@/src/components/home/KeyFigures';
import { ExpandingServices } from '@/src/components/home/ExpandingServices';
import { DarkValuesSection } from '@/src/components/home/DarkValuesSection';
import { StandardsStrip } from '@/src/components/home/StandardsStrip';
import { ProjectsPreview } from '@/src/components/home/ProjectsPreview';
import { FieldGlassFeature } from '@/src/components/home/FieldGlassFeature';
import { ContactCta } from '@/src/components/home/ContactCta';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  const content = getContent(locale);
  return buildPageMetadata({
    locale,
    routePath: '/',
    title: content.pages.home.title,
    description: content.pages.home.description,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);

  return (
    <>
      <HeroSection locale={locale} />
      <ShowcaseSlider locale={locale} />
      <KeyFigures locale={locale} />
      <ExpandingServices locale={locale} />
      <DarkValuesSection locale={locale} />
      <StandardsStrip locale={locale} />
      <ProjectsPreview locale={locale} />
      <FieldGlassFeature locale={locale} />
      <ContactCta locale={locale} />
    </>
  );
}
