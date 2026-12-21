import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from '@/src/i18n/navigation';
import type { Locale } from '@/src/config/site';
import {
  additionalCapabilities,
  company,
  coreServices,
  getContent,
  portfolioFocus,
} from '@/src/content';
import { buildPageMetadata } from '@/src/lib/metadata';
import { getServicePanelVisual } from '@/src/lib/home';
import { formatPanelIndex } from '@/src/lib/i18n';
import { PageHero } from '@/src/components/inner/PageHero';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';
import { Reveal } from '@/src/components/home/Reveal';
import { ServicesStickyNav } from '@/src/components/services/ServicesStickyNav';
import { ContactCta } from '@/src/components/home/ContactCta';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  const page = getContent(locale).pages.services;
  return buildPageMetadata({
    locale,
    routePath: '/services',
    title: page.title,
    description: page.description,
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);
  const content = getContent(locale);
  const page = content.pages.services;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={page.eyebrow}
        headingLine1={page.heading}
        headingLine2={page.accentLine}
        intro={company.coreServicesSummary[locale]}
        breadcrumbLabel={content.nav.services}
        variant="network"
      />

      <ServicesStickyNav locale={locale} />

      {/* Five core services as large alternating rows (mirrored in RTL) */}
      <section className="ml-container py-12 md:py-20">
        <div className="flex flex-col gap-16 md:gap-24">
          {coreServices.map((service, idx) => {
            const visual = getServicePanelVisual(service.slug);
            const reverseOnDesktop = idx % 2 === 1;

            return (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-36 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                <Reveal
                  className={`md:col-span-6 ${reverseOnDesktop ? 'md:order-2' : 'md:order-1'}`}
                >
                  <div className="radius-asymmetric aspect-[4/3] w-full overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                    <BlueprintArt
                      variant={visual.variant}
                      tone={visual.tone}
                      alt={service.title[locale]}
                    />
                  </div>
                </Reveal>

                <Reveal
                  delayMs={100}
                  className={`md:col-span-6 ${reverseOnDesktop ? 'md:order-1' : 'md:order-2'}`}
                >
                  <span className="bidi-ltr inline-flex h-8 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-medium tabular-nums text-[var(--brand-ink)]">
                    {formatPanelIndex(service.index)}
                  </span>
                  <h2 className="type-h2 mt-5 text-[var(--ink)]">
                    {service.title[locale]}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
                    {service.description[locale]}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-7 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-[var(--brand-ink)] underline-offset-4 transition-all duration-150 hover:gap-3 hover:underline"
                  >
                    <span>{page.enquireLink}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* Additional capabilities: 3-column grid (last two have title only) */}
      <section className="w-full bg-[var(--surface)] py-16 md:py-24 border-y border-[var(--border)] theme-surface">
        <div className="ml-container">
          <Reveal>
            <h2 className="type-h2 mb-10 text-[var(--ink)]">{page.additionalHeading}</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {additionalCapabilities.map((cap, idx) => (
              <Reveal key={cap.id} delayMs={(idx % 3) * 70}>
                <article className="flex h-full flex-col rounded-[28px] border border-[var(--border)] bg-[var(--bg)] p-7 theme-surface">
                  <h3 className="type-card-title font-medium text-[var(--ink)]">
                    {cap.title[locale]}
                  </h3>
                  {cap.description && (
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] md:text-[15px]">
                      {cap.description[locale]}
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio focus: 5 items with check-chevron icons in brand green */}
      <section className="ml-container py-16 md:py-20">
        <Reveal>
          <h2 className="type-h2 mb-8 text-[var(--ink)]">{page.portfolioFocusHeading}</h2>
        </Reveal>
        <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {portfolioFocus.map((item, idx) => (
            <Reveal key={item.en} delayMs={idx * 60}>
              <li className="flex items-start gap-4 py-5 md:py-6">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/20 text-[var(--brand-ink)]"
                >
                  <Check className="h-4 w-4 stroke-[2.5]" />
                </span>
                <span className="text-base leading-relaxed text-[var(--ink)] md:text-lg">
                  {item[locale]}
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
