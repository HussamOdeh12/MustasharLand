'use client';

import React, { useEffect, useState } from 'react';
import { coreServices, getContent, type CoreServiceSlug, type Locale } from '@/src/content';
import { formatPanelIndex } from '@/src/lib/i18n';

export function ServicesStickyNav({ locale }: { locale: Locale }) {
  const copy = getContent(locale).pages.services;
  const [activeSlug, setActiveSlug] = useState<CoreServiceSlug>('design');

  useEffect(() => {
    const sections = coreServices
      .map((s) => document.getElementById(s.slug))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSlug(visible[0].target.id as CoreServiceSlug);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, slug: CoreServiceSlug) => {
    e.preventDefault();
    setActiveSlug(slug);
    const target = document.getElementById(slug);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${slug}`);
    }
  };

  return (
    <div className="sticky top-[72px] z-30 border-y border-[var(--border)] bg-[var(--header-scrolled)] backdrop-blur-lg saturate-150 theme-surface">
      <nav
        aria-label={copy.stickyNavAria}
        className="ml-container flex items-center gap-1.5 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {coreServices.map((service) => {
          const isActive = activeSlug === service.slug;
          return (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              onClick={(e) => handleJump(e, service.slug)}
              aria-current={isActive ? 'true' : undefined}
              className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors duration-150 ${
                isActive
                  ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                  : 'border-[var(--border)] bg-[var(--bg)]/60 text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
              }`}
            >
              <span dir="ltr" className="tabular-nums opacity-75">
                {formatPanelIndex(service.index)}
              </span>
              <span className="whitespace-nowrap">{service.title[locale]}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
