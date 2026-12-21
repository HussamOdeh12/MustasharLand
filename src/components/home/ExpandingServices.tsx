'use client';

import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { Link } from '@/src/i18n/navigation';
import { coreServices, getContent, type Locale } from '@/src/content';
import { getServicePanelVisual, stepCyclicIndex } from '@/src/lib/home';
import { formatPanelIndex } from '@/src/lib/i18n';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';
import { Reveal } from '@/src/components/home/Reveal';

export function ExpandingServices({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const home = content.pages.home;
  const isRtl = locale === 'ar';

  const [activeIndex, setActiveIndex] = useState(0);
  const panelRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectPanel = (idx: number) => {
    setActiveIndex(idx);
  };

  const handleDesktopKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = stepCyclicIndex(activeIndex, isRtl ? -1 : 1, coreServices.length);
    } else if (e.key === 'ArrowLeft') {
      nextIdx = stepCyclicIndex(activeIndex, isRtl ? 1 : -1, coreServices.length);
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = coreServices.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIndex(nextIdx);
      panelRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section className="ml-container py-16 md:py-24">
      <Reveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="type-h2 text-[var(--ink)]">{home.servicesHeading}</h2>
        <Link href="/services" className="btn-pill btn-secondary w-fit">
          <span>{content.common.viewAllServices}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </Reveal>

      {/* Desktop horizontal expanding panels (>= 768px) */}
      <div
        role="region"
        aria-label={home.servicesTablistAria}
        onKeyDown={handleDesktopKeyDown}
        className="hidden h-[520px] gap-3 md:flex lg:gap-4"
      >
        {coreServices.map((service, idx) => {
          const isActive = idx === activeIndex;
          const visual = getServicePanelVisual(service.slug);
          const number = formatPanelIndex(service.index);
          const title = service.title[locale];
          const description = service.description[locale];

          return (
            <div
              key={service.slug}
              onMouseEnter={() => selectPanel(idx)}
              data-panel-active={isActive ? 'true' : 'false'}
              style={{
                flexGrow: isActive ? 5 : 1,
                flexBasis: 0,
              }}
              className={`group relative overflow-hidden border border-[var(--border)] transition-[flex-grow,border-radius] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isActive ? 'min-w-[340px] rounded-[32px]' : 'min-w-[78px] rounded-[40px]'
              }`}
            >
              {/* Background Blueprint artwork + distinct brand palette tint */}
              <div className="pointer-events-none absolute inset-0">
                <BlueprintArt variant={visual.variant} tone={visual.tone} />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#0A0E0B]/92 via-[#0A0E0B]/48 to-[#0A0E0B]/18 opacity-100'
                      : 'bg-gradient-to-t from-[#0A0E0B]/84 via-[#0A0E0B]/45 to-[#0A0E0B]/35 opacity-100'
                  }`}
                />
              </div>

              {/* Collapsed trigger overlay (no nested links inside button) */}
              {!isActive && (
                <button
                  ref={(el) => {
                    panelRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => selectPanel(idx)}
                  onFocus={() => selectPanel(idx)}
                  aria-expanded={false}
                  aria-label={`${number} ${title}`}
                  className="relative z-10 flex h-full w-full flex-col items-center justify-between px-2 py-5 text-[#F2F5F0] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#5DE200]"
                >
                  <span className="bidi-ltr text-sm font-medium tabular-nums text-[#5DE200]">
                    {number}
                  </span>

                  <span className="ml-vertical-title max-h-[360px] overflow-hidden text-ellipsis whitespace-nowrap text-[14px] font-medium text-[#F2F5F0]">
                    {title}
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0F1411]/45 text-[#F2F5F0] transition-colors group-hover:border-[#5DE200] group-hover:text-[#5DE200]"
                  >
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </span>
                </button>
              )}

              {/* Active expanded panel content */}
              {isActive && (
                <div className="relative z-10 flex h-full flex-col justify-between p-8 text-[#F2F5F0] lg:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <span className="bidi-ltr text-[56px] font-medium leading-none tracking-[-0.04em] text-[#5DE200] tabular-nums lg:text-[68px]">
                      {number}
                    </span>
                    <button
                      ref={(el) => {
                        panelRefs.current[idx] = el;
                      }}
                      type="button"
                      aria-expanded={true}
                      aria-label={`${number} ${title}`}
                      className="sr-only focus:not-sr-only focus:rounded-full focus:border focus:border-[#5DE200] focus:px-3 focus:py-1 focus:text-xs"
                    >
                      {number}
                    </button>
                  </div>

                  <div
                    key={service.slug}
                    style={{ animationDelay: '150ms' }}
                    className="ml-panel-content max-w-lg"
                  >
                    <h3 className="type-h3 text-[#F2F5F0]">{title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#E2E8E0] md:text-base">
                      {description}
                    </p>
                    <div className="mt-7">
                      <Link
                        href={`/services#${service.slug}`}
                        className="btn-pill btn-accent"
                      >
                        <span>{content.common.explore}</span>
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile vertical accordion (< 768px) */}
      <div className="flex flex-col gap-3 md:hidden">
        {coreServices.map((service, idx) => {
          const isOpen = idx === activeIndex;
          const visual = getServicePanelVisual(service.slug);
          const number = formatPanelIndex(service.index);
          const title = service.title[locale];
          const description = service.description[locale];

          return (
            <div
              key={service.slug}
              className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
            >
              <button
                type="button"
                onClick={() => selectPanel(idx)}
                aria-expanded={isOpen}
                aria-controls={`mobile-service-panel-${service.slug}`}
                className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-start"
              >
                <span className="flex items-center gap-4">
                  <span className="bidi-ltr text-base font-medium tabular-nums text-[var(--brand-ink)]">
                    {number}
                  </span>
                  <span className="text-[16px] font-medium leading-snug text-[var(--ink)]">
                    {title}
                  </span>
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[var(--muted)] transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-[var(--brand-ink)]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                id={`mobile-service-panel-${service.slug}`}
                hidden={!isOpen}
                className="relative h-[360px] w-full overflow-hidden border-t border-[var(--border)]"
              >
                <div className="pointer-events-none absolute inset-0">
                  <BlueprintArt variant={visual.variant} tone={visual.tone} />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0E0B]/94 via-[#0A0E0B]/62 to-[#0A0E0B]/30"
                  />
                </div>
                <div className="relative z-10 flex h-full flex-col justify-between p-6 text-[#F2F5F0]">
                  <span className="bidi-ltr text-4xl font-medium tabular-nums text-[#5DE200]">
                    {number}
                  </span>
                  <div>
                    <p className="text-sm leading-relaxed text-[#E2E8E0]">{description}</p>
                    <div className="mt-5">
                      <Link
                        href={`/services#${service.slug}`}
                        className="btn-pill btn-accent"
                      >
                        <span>{content.common.explore}</span>
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
