'use client';

import React from 'react';
import { useLocale } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/src/i18n/navigation';
import { getContent, type Locale } from '@/src/content';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';

export default function LocalizedNotFound() {
  const rawLocale = useLocale();
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const copy = getContent(locale).pages.notFound;

  return (
    <section className="ml-container pt-[140px] pb-16 md:pt-[176px] md:pb-24">
      <div className="radius-asymmetric relative overflow-hidden border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center md:px-14 md:py-24 theme-surface">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <BlueprintArt variant="survey" tone="surface" />
        </div>

        <div className="glass-panel relative z-10 mx-auto max-w-xl rounded-[28px] p-8 md:p-12">
          <p className="type-eyebrow bidi-ltr mb-4">{copy.eyebrow}</p>
          <h1 className="type-hero text-[var(--ink)]">
            <span className="block">{copy.heading}</span>
            <span className="type-hero-accent mt-1 block">{copy.accentLine}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[var(--muted)]">
            {copy.body}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/" className="btn-pill btn-primary btn-primary-lg">
              <span>{copy.homeCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-pill btn-secondary">
              <span>{copy.contactCta}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
