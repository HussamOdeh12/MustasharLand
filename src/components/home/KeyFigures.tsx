'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getKeyFigures, type Locale } from '@/src/content';
import { getCounterDisplayValue } from '@/src/lib/home';
import { formatLatinNumber } from '@/src/lib/i18n';
import { usePrefersReducedMotion } from '@/src/hooks/useReducedMotion';

const COUNT_DURATION_MS = 1400;

export function KeyFigures({ locale }: { locale: Locale }) {
  const figures = useMemo(() => getKeyFigures(), []);
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const hasStartedRef = useRef(false);

  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasStartedRef.current) return;

    const trigger = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;
      setInView(true);

      if (reducedMotion) {
        setProgress(1);
        return;
      }

      const start = performance.now();
      let rafId = 0;

      const tick = (now: number) => {
        const ratio = Math.min(1, (now - start) / COUNT_DURATION_MS);
        setProgress(ratio);
        if (ratio < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    };

    if (typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(trigger);
      return () => cancelAnimationFrame(frame);
    }

    let cancelAnim: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          cancelAnim = trigger();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (cancelAnim) cancelAnim();
    };
  }, [reducedMotion]);

  return (
    <section className="ml-container py-20 md:py-24">
      <div
        ref={containerRef}
        className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-10"
      >
        {figures.map((item) => {
          const displayNum = reducedMotion
            ? item.value
            : getCounterDisplayValue(item.value, inView ? progress : 0);
          return (
            <div
              key={item.id}
              className="flex flex-col border-t border-[var(--border)] pt-6"
            >
              <span
                className="font-normal tabular-nums leading-none tracking-[-0.03em] text-[var(--ink)]"
                style={{
                  fontSize: 'clamp(40px, 5vw, 72px)',
                  fontWeight: 500,
                }}
              >
                <span className="sr-only">
                  {formatLatinNumber(item.value, { useGrouping: false })}
                  {item.suffix ?? ''}
                </span>
                <span className="bidi-ltr" aria-hidden="true">
                  {formatLatinNumber(displayNum, { useGrouping: false })}
                  {item.suffix ?? ''}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`ml-figure-underline mt-4 mb-3 block ${inView ? 'is-visible' : ''}`}
              />
              <p className="max-w-[260px] text-sm leading-relaxed text-[var(--muted)] md:text-[15px]">
                {item.label[locale]}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
