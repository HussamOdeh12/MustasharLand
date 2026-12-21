'use client';

import React, { useEffect, useRef, useState } from 'react';
import { company, getContent, values, type Locale } from '@/src/content';
import { formatPanelIndex } from '@/src/lib/i18n';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';
import { Reveal } from '@/src/components/home/Reveal';

export function DarkValuesSection({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const home = content.pages.home;

  const schematicRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = schematicRef.current;
    if (!el || drawn) return;

    if (typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setDrawn(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [drawn]);

  return (
    <section className="w-full bg-[var(--dark-section)] py-20 text-[var(--dark-ink)] theme-surface">
      <div className="ml-container">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5DE200]">
            {home.valuesEyebrow}
          </p>
          <h2 className="type-h2 mt-4 text-[var(--dark-ink)]">{company.tagline[locale]}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--dark-muted)] md:text-lg">
            {company.vision[locale]}
          </p>
        </Reveal>

        {/* Animated self-drawing blueprint schematic */}
        <div
          ref={schematicRef}
          className="mt-12 aspect-[16/7] w-full overflow-hidden rounded-[32px] border border-[var(--dark-border)] bg-[#0F1711]"
        >
          <BlueprintArt
            variant="network"
            tone="deep-green"
            animated
            drawn={drawn}
            alt={home.valuesBlueprintLabel}
          />
        </div>

        {/* Three value cards (Responsive, Rigorous, Reliable) with 100ms stagger */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {values.map((val, idx) => (
            <Reveal key={val.id} delayMs={idx * 100}>
              <article className="flex h-full flex-col rounded-[28px] border border-[var(--dark-border)] bg-[#141D16]/75 p-7 md:p-8">
                <span className="bidi-ltr inline-flex h-8 w-fit items-center rounded-full border border-[#5DE200]/45 bg-[#5DE200]/12 px-3 text-xs font-medium tabular-nums text-[#5DE200]">
                  {formatPanelIndex(idx + 1)}
                </span>
                <h3 className="type-h3 mt-6 text-[var(--dark-ink)]">{val.title[locale]}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--dark-muted)]">
                  {val.description[locale]}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
