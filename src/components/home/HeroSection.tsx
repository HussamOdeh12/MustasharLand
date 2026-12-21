import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/src/i18n/navigation';
import { company, getContent, type Locale } from '@/src/content';

export function HeroSection({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const home = content.pages.home;

  return (
    <section className="ml-container pt-[132px] pb-10 md:pt-[168px] md:pb-14">
      <div className="mx-auto max-w-4xl text-center">
        {/* Centered two-line headline (NO eyebrow per Design Lock) */}
        <h1 className="type-hero text-[var(--ink)]">
          <span className="ml-hero-rise block" style={{ animationDelay: '0ms' }}>
            {home.heroLine1}
          </span>
          <span
            className="ml-hero-rise type-hero-accent mt-1 block"
            style={{ animationDelay: '120ms' }}
          >
            {home.heroLine2}
          </span>
        </h1>

        <p
          className="ml-hero-rise mx-auto mt-6 max-w-[720px] text-base leading-relaxed text-[var(--muted)] md:text-lg"
          style={{ animationDelay: '260ms' }}
        >
          {company.whoWeAre[locale]}
        </p>

        <div
          className="ml-hero-rise mt-9 flex items-center justify-center"
          style={{ animationDelay: '380ms' }}
        >
          <Link href="/about" className="btn-pill btn-primary btn-primary-lg">
            <span>{content.common.discoverMoreAboutUs}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
