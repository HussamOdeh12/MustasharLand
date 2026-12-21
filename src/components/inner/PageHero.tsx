import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '@/src/i18n/navigation';
import { getContent, type Locale } from '@/src/content';
import type { BlueprintVariant } from '@/src/lib/home';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';

interface PageHeroProps {
  locale: Locale;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  intro: string;
  breadcrumbLabel: string;
  variant: BlueprintVariant;
}

export function PageHero({
  locale,
  eyebrow,
  headingLine1,
  headingLine2,
  intro,
  breadcrumbLabel,
  variant,
}: PageHeroProps) {
  const content = getContent(locale);

  return (
    <section className="ml-container pt-[124px] pb-8 md:pt-[152px] md:pb-12">
      {/* Accessible breadcrumb */}
      <nav aria-label={content.common.breadcrumbAria} className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)] md:text-sm">
          <li>
            <Link
              href="/"
              className="inline-flex min-h-[32px] items-center transition-colors hover:text-[var(--ink)]"
            >
              {content.nav.home}
            </Link>
          </li>
          <li aria-hidden="true" className="text-[var(--muted)]/60">
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </li>
          <li aria-current="page" className="font-medium text-[var(--ink)]">
            {breadcrumbLabel}
          </li>
        </ol>
      </nav>

      {/* Compact editorial two-line hero matching Home */}
      <div className="max-w-4xl">
        <p className="type-eyebrow mb-4">{eyebrow}</p>
        <h1 className="type-hero text-[var(--ink)]">
          <span className="ml-hero-rise block" style={{ animationDelay: '0ms' }}>
            {headingLine1}
          </span>
          <span
            className="ml-hero-rise type-hero-accent mt-1 block"
            style={{ animationDelay: '100ms' }}
          >
            {headingLine2}
          </span>
        </h1>
        <p
          className="ml-hero-rise mt-5 max-w-[720px] text-base leading-relaxed text-[var(--muted)] md:text-lg"
          style={{ animationDelay: '220ms' }}
        >
          {intro}
        </p>
      </div>

      {/* Subtle blueprint art strip */}
      <div className="radius-asymmetric mt-10 h-28 w-full overflow-hidden border border-[var(--border)] bg-[var(--surface)] md:mt-12 md:h-36">
        <BlueprintArt variant={variant} tone="surface" />
      </div>
    </section>
  );
}
