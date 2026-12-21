import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/src/i18n/navigation';
import { company, getContent, type Locale } from '@/src/content';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';
import { Reveal } from '@/src/components/home/Reveal';

export function FieldGlassFeature({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const feature = content.pages.home.fieldFeature;

  return (
    <section className="ml-container py-6 md:py-10">
      <div className="radius-asymmetric relative flex min-h-[540px] w-full flex-col justify-center overflow-hidden border border-[var(--border)] bg-[var(--surface)] px-5 pt-12 pb-12 sm:px-8 md:px-14 md:pt-14 md:pb-24 theme-surface">
        {/* Full-bleed blueprint artwork backdrop (theme-aware so frosted glass keeps WCAG AA contrast in both themes) */}
        <div className="pointer-events-none absolute inset-0">
          <BlueprintArt variant="survey" tone="surface" />
          <div
            aria-hidden="true"
            className="absolute -end-24 -top-24 h-80 w-80 rounded-full bg-[var(--brand)] opacity-[0.18] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 start-1/3 h-72 w-72 rounded-full bg-[var(--brand)] opacity-[0.10] blur-3xl"
          />
        </div>

        {/* Frosted-glass feature card */}
        <Reveal className="relative z-10 w-full max-w-[520px]">
          <div className="glass-panel rounded-[28px] p-7 sm:p-9 md:p-10">
            <p className="type-eyebrow mb-3">{feature.eyebrow}</p>
            <h3 className="type-h3 text-[var(--ink)]">{feature.heading}</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--muted)]">
              {company.field[locale]}
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-[var(--brand-ink)]"
            >
              <span className="link-underline">{content.common.learnMore}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Subtle bottom-start caption chip */}
        <span className="glass-panel relative z-10 mt-6 w-fit rounded-full px-4 py-1.5 text-xs font-medium text-[var(--ink)] md:absolute md:bottom-6 md:start-8 md:mt-0">
          {feature.caption}
        </span>
      </div>
    </section>
  );
}
