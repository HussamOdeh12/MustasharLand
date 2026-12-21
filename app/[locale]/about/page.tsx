import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import {
  Building2,
  Calendar,
  Compass,
  Eye,
  Layers,
  ShieldCheck,
  Target,
} from 'lucide-react';
import type { Locale } from '@/src/config/site';
import { company, getContent, team, values } from '@/src/content';
import { buildPageMetadata } from '@/src/lib/metadata';
import { formatPanelIndex } from '@/src/lib/i18n';
import { getTeamInitials } from '@/src/lib/projects';
import { PageHero } from '@/src/components/inner/PageHero';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';
import { Reveal } from '@/src/components/home/Reveal';
import { ContactCta } from '@/src/components/home/ContactCta';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  const page = getContent(locale).pages.about;
  return buildPageMetadata({
    locale,
    routePath: '/about',
    title: page.title,
    description: page.description,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);
  const content = getContent(locale);
  const page = content.pages.about;

  const factCards = [
    {
      id: 'established',
      icon: Calendar,
      label: page.facts.establishedLabel,
      value: page.facts.establishedValue,
      isBigNumber: true,
    },
    {
      id: 'ownership',
      icon: Building2,
      label: page.facts.ownershipLabel,
      heading: page.facts.ownershipHeading,
      text: company.ownership[locale],
    },
    {
      id: 'vision',
      icon: Eye,
      label: page.facts.visionLabel,
      text: company.vision[locale],
    },
    {
      id: 'mission',
      icon: Target,
      label: page.facts.missionLabel,
      text: company.mission[locale],
    },
    {
      id: 'core-services',
      icon: Layers,
      label: page.facts.coreServicesLabel,
      text: company.coreServicesSummary[locale],
    },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={page.eyebrow}
        headingLine1={page.heading}
        headingLine2={page.accentLine}
        intro={page.body}
        breadcrumbLabel={content.nav.about}
        variant="villa"
      />

      {/* Who we are + tagline pull-quote */}
      <section className="ml-container py-12 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="type-h2 text-[var(--ink)]">{page.whoWeAreHeading}</h2>
            <p className="mt-6 text-base leading-relaxed text-[var(--ink)] md:text-lg">
              {company.whoWeAre[locale]}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[var(--muted)]">
              {company.intro[locale]}
            </p>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5 lg:self-center">
            <blockquote className="border-s-2 border-[var(--brand)] ps-6 md:ps-8">
              <p className="type-hero-accent text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.22]">
                “{company.tagline[locale]}”
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Facts grid */}
      <section className="ml-container py-10 md:py-16">
        <Reveal>
          <h2 className="type-h2 mb-10 text-[var(--ink)]">{page.factsHeading}</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {factCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal
                key={card.id}
                delayMs={idx * 70}
                className={card.id === 'core-services' ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <article className="flex h-full flex-col rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8 theme-surface">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--brand-ink)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="type-eyebrow mt-6">{card.label}</p>
                  {card.isBigNumber && card.value && (
                    <p className="bidi-ltr mt-2 text-5xl font-medium tabular-nums tracking-[-0.03em] text-[var(--ink)]">
                      {card.value}
                    </p>
                  )}
                  {card.heading && (
                    <h3 className="type-card-title mt-2 font-medium text-[var(--ink)]">
                      {card.heading}
                    </h3>
                  )}
                  {card.text && (
                    <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">
                      {card.text}
                    </p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Our team and approach + standards chips */}
      <section className="w-full bg-[var(--dark-section)] py-20 text-[var(--dark-ink)] theme-surface my-12 md:my-16">
        <div className="ml-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5DE200]">
                {page.standardsLabel}
              </p>
              <h2 className="type-h2 mt-3 text-[var(--dark-ink)]">
                {page.teamApproachHeading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--dark-muted)] md:text-lg">
                {company.teamSummary[locale]}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {company.standards.map((std) => (
                  <span
                    key={std}
                    className="bidi-ltr inline-flex min-h-[40px] items-center rounded-full border border-[#5DE200]/45 bg-[#5DE200]/12 px-5 text-sm font-medium text-[#5DE200]"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[var(--dark-border)]">
                <BlueprintArt variant="municipal" tone="deep-green" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* In the field */}
      <section className="ml-container py-10 md:py-16">
        <div className="radius-asymmetric relative overflow-hidden border border-[var(--border)] bg-[var(--surface)] px-6 py-12 md:px-14 md:py-16 theme-surface">
          <div className="pointer-events-none absolute inset-0 opacity-60">
            <BlueprintArt variant="survey" tone="surface" />
          </div>
          <Reveal className="glass-panel relative z-10 max-w-3xl rounded-[28px] p-7 md:p-10">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--brand-ink)]">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="type-h2 text-[var(--ink)]">{page.inTheFieldHeading}</h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
              {company.field[locale]}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values: three large numbered rows */}
      <section className="ml-container py-12 md:py-20">
        <Reveal>
          <h2 className="type-h2 mb-10 text-[var(--ink)]">{page.valuesHeading}</h2>
        </Reveal>
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {values.map((val, idx) => (
            <Reveal key={val.id} delayMs={idx * 80}>
              <div className="grid grid-cols-1 gap-4 py-9 md:grid-cols-12 md:items-baseline md:gap-8 md:py-11">
                <span className="bidi-ltr text-3xl font-medium tabular-nums text-[var(--brand-ink)] md:col-span-2 md:text-4xl">
                  {formatPanelIndex(idx + 1)}
                </span>
                <h3 className="type-h3 text-[var(--ink)] md:col-span-4">{val.title[locale]}</h3>
                <p className="text-base leading-relaxed text-[var(--muted)] md:col-span-6 md:text-lg">
                  {val.description[locale]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Our people: initials monogram cards (no photos, personal credentials only) */}
      <section className="ml-container py-10 md:py-16">
        <Reveal>
          <h2 className="type-h2 mb-10 text-[var(--ink)]">{page.peopleHeading}</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {team.map((member, idx) => {
            const initials = getTeamInitials(member.id);
            const badgeText =
              page.memberBadges[member.id as keyof typeof page.memberBadges];
            return (
              <Reveal key={member.id} delayMs={idx * 90}>
                <article className="flex h-full flex-col rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8 theme-surface">
                  <div
                    aria-hidden="true"
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--brand)]/50 bg-[var(--brand)]/18 text-lg font-medium tracking-wide text-[var(--brand-ink)]"
                  >
                    <span dir="ltr">{initials}</span>
                  </div>
                  <h3 className="type-h3 mt-6 text-[var(--ink)]">{member.name[locale]}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--muted)]">
                    {member.role[locale]}
                  </p>
                  <div className="mt-6 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--ink)] w-fit">
                    <ShieldCheck
                      className="h-3.5 w-3.5 shrink-0 text-[var(--brand-ink)]"
                      aria-hidden="true"
                    />
                    <span>{badgeText}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
