import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/src/config/site';
import { getContent, projectsSectionTitle } from '@/src/content';
import { buildPageMetadata } from '@/src/lib/metadata';
import { PageHero } from '@/src/components/inner/PageHero';
import { ProjectsFilterGrid } from '@/src/components/projects/ProjectsFilterGrid';
import { ContactCta } from '@/src/components/home/ContactCta';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  const page = getContent(locale).pages.projects;
  return buildPageMetadata({
    locale,
    routePath: '/projects',
    title: page.title,
    description: page.description,
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);
  const content = getContent(locale);
  const page = content.pages.projects;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={page.eyebrow}
        headingLine1={projectsSectionTitle[locale]}
        headingLine2={page.accentLine}
        intro={page.body}
        breadcrumbLabel={content.nav.projects}
        variant="stadium"
      />

      <ProjectsFilterGrid locale={locale} />

      <ContactCta locale={locale} />
    </>
  );
}
