import React from 'react';
import { company, getContent, type Locale } from '@/src/content';

export const StandardsStrip = React.memo(function StandardsStrip({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const home = content.pages.home;

  const chips = [
    ...company.standards,
    home.standardsExtras.abuDhabiRegulations,
    home.standardsExtras.internationalStandards,
  ];

  return (
    <section
      aria-label={home.standardsAria}
      className="ml-marquee-container w-full overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-7 theme-surface"
    >
      <div className="ml-marquee-track items-center gap-4 px-4">
        <div className="flex shrink-0 items-center gap-4 pe-4">
          {chips.map((label) => {
            const isLatin = /^[A-Z\s]+$/.test(label);
            return (
              <span
                key={`a-${label}`}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg)] px-6 text-sm font-medium text-[var(--ink)]"
              >
                <span className={isLatin ? 'bidi-ltr' : ''} lang={isLatin ? 'en' : undefined}>
                  {label}
                </span>
              </span>
            );
          })}
        </div>

        {/* Seamless duplicate loop (hidden under prefers-reduced-motion) */}
        <div
          aria-hidden="true"
          className="ml-marquee-duplicate flex shrink-0 items-center gap-4 pe-4"
        >
          {chips.map((label) => {
            const isLatin = /^[A-Z\s]+$/.test(label);
            return (
              <span
                key={`b-${label}`}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg)] px-6 text-sm font-medium text-[var(--ink)]"
              >
                <span className={isLatin ? 'bidi-ltr' : ''} lang={isLatin ? 'en' : undefined}>
                  {label}
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
});
