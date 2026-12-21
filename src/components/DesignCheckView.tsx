import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { designTokens } from '@/src/config/theme';
import type { Locale } from '@/src/config/site';
import { contact, coreServices, getContent } from '@/src/content';
import { getContrastRatio } from '@/src/lib/contrast';
import { Logo } from '@/src/components/Logo';
import { MediaSlot } from '@/src/components/MediaSlot';

interface Swatch {
  name: string;
  hex: string;
  against: string;
  note?: string;
}

export function DesignCheckView({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const dc = content.pages.designCheck;

  const lightSwatches: Swatch[] = [
    { name: '--bg', hex: designTokens.light.bg, against: designTokens.light.ink },
    { name: '--surface', hex: designTokens.light.surface, against: designTokens.light.ink },
    { name: '--ink', hex: designTokens.light.ink, against: designTokens.light.bg },
    { name: '--muted', hex: designTokens.light.muted, against: designTokens.light.bg },
    { name: '--brand', hex: designTokens.light.brand, against: designTokens.light.onBrand, note: 'Fills / rings only' },
    { name: '--brand-ink', hex: designTokens.light.brandInk, against: designTokens.light.bg, note: 'Text on light' },
    { name: '--dark-section', hex: designTokens.light.darkSection, against: '#F2F5F0' },
  ];

  const darkSwatches: Swatch[] = [
    { name: '--bg', hex: designTokens.dark.bg, against: designTokens.dark.ink },
    { name: '--surface', hex: designTokens.dark.surface, against: designTokens.dark.ink },
    { name: '--ink', hex: designTokens.dark.ink, against: designTokens.dark.bg },
    { name: '--muted', hex: designTokens.dark.muted, against: designTokens.dark.bg },
    { name: '--brand', hex: designTokens.dark.brand, against: designTokens.dark.bg },
    { name: '--on-brand', hex: designTokens.dark.onBrand, against: designTokens.dark.brand },
    { name: '--dark-section', hex: designTokens.dark.darkSection, against: designTokens.dark.ink },
  ];

  return (
    <div className="pt-[120px] md:pt-[148px]">
      <section className="ml-container space-y-16">
        {/* Heading */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="type-eyebrow mb-4">{dc.eyebrow}</p>
          <h1 className="type-hero text-[var(--ink)]">
            <span className="block">{dc.heading}</span>
            <span className="type-hero-accent mt-1 block">{dc.accentLine}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-[var(--muted)]">{dc.body}</p>
        </header>

        {/* Color Tokens */}
        <section className="space-y-8 border-t border-[var(--border)] pt-12">
          <h2 className="type-h2 text-[var(--ink)]">{dc.colorsHeading}</h2>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-[var(--muted)]">{dc.lightVariantLabel}</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {lightSwatches.map((swatch) => (
                  <div
                    key={`light-${swatch.name}`}
                    className="flex items-center gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <span
                      className="h-12 w-12 shrink-0 rounded-2xl border border-black/10"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--ink)]">{swatch.name}</p>
                      <p className="bidi-ltr text-xs text-[var(--muted)] tabular-nums">
                        {swatch.hex} · {getContrastRatio(swatch.hex, swatch.against)}:1
                      </p>
                      {swatch.note && (
                        <p className="text-[11px] text-[var(--brand-ink)]">{swatch.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-medium text-[var(--muted)]">{dc.darkVariantLabel}</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {darkSwatches.map((swatch) => (
                  <div
                    key={`dark-${swatch.name}`}
                    className="flex items-center gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <span
                      className="h-12 w-12 shrink-0 rounded-2xl border border-white/15"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--ink)]">{swatch.name}</p>
                      <p className="bidi-ltr text-xs text-[var(--muted)] tabular-nums">
                        {swatch.hex} · {getContrastRatio(swatch.hex, swatch.against)}:1
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Typography Scale */}
        <section className="space-y-6 border-t border-[var(--border)] pt-12">
          <h2 className="type-h2 text-[var(--ink)]">{dc.typeHeading}</h2>
          <div className="space-y-6 rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-8">
            <div>
              <p className="text-xs text-[var(--muted)] mb-2">Hero H1 — clamp(40px, 5.4vw, 76px)</p>
              <p className="type-hero text-[var(--ink)]">
                {content.pages.home.heroLine1}{' '}
                <span className="type-hero-accent">{content.pages.home.heroLine2}</span>
              </p>
            </div>
            <div className="border-t border-[var(--border)] pt-5">
              <p className="text-xs text-[var(--muted)] mb-2">Section H2 — clamp(32px, 4vw, 52px)</p>
              <p className="type-h2 text-[var(--ink)]">{content.brand.tagline}</p>
            </div>
            <div className="border-t border-[var(--border)] pt-5">
              <p className="text-xs text-[var(--muted)] mb-2">Section H3 — clamp(24px, 2.6vw, 36px)</p>
              <p className="type-h3 text-[var(--ink)]">{content.nav.servicesMenuLabel}</p>
            </div>
            <div className="border-t border-[var(--border)] pt-5">
              <p className="text-xs text-[var(--muted)] mb-2">Card title (20px / 400) & Body (16px)</p>
              <p className="type-card-title text-[var(--ink)]">{coreServices[0].title[locale]}</p>
              <p className="mt-2 max-w-2xl text-base text-[var(--muted)]">{content.pages.home.sectionBody}</p>
            </div>
            <div className="border-t border-[var(--border)] pt-5 text-sm text-[var(--ink)]">
              <p className="tabular-nums">{dc.numbersNote}</p>
              <p className="mt-2">
                {dc.ltrNote}{' '}
                <span className="bidi-ltr font-medium text-[var(--brand-ink)]">{contact.phone.display}</span>
                {' · '}
                <span className="bidi-ltr font-medium text-[var(--brand-ink)]">{contact.email.value}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-6 border-t border-[var(--border)] pt-12">
          <h2 className="type-h2 text-[var(--ink)]">{dc.buttonsHeading}</h2>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" className="btn-pill btn-primary btn-primary-lg">
              <span>{dc.primaryLabel}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
            <button type="button" className="btn-pill btn-secondary">
              <span>{dc.secondaryLabel}</span>
            </button>
            <div className="rounded-full bg-[var(--dark-section)] p-3">
              <button type="button" className="btn-pill btn-accent">
                <span>{dc.accentLabel}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Radii & Glass */}
        <section className="space-y-6 border-t border-[var(--border)] pt-12">
          <h2 className="type-h2 text-[var(--ink)]">{dc.radiiHeading}</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-8">
              <p className="text-sm font-medium text-[var(--ink)]">{dc.cardRadiusLabel}</p>
            </div>
            <div className="radius-asymmetric border border-[var(--border)] bg-[var(--dark-section)] p-8 text-[var(--dark-ink)]">
              <p className="text-sm font-medium">{dc.asymmetricRadiusLabel}</p>
            </div>
            <div className="relative overflow-hidden rounded-[28px] border border-[var(--border)] p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -end-10 -top-10 h-44 w-44 rounded-full bg-[var(--brand)] opacity-30 blur-3xl"
              />
              <div className="glass-panel relative rounded-[24px] p-6">
                <p className="text-sm font-medium text-[var(--ink)]">{dc.glassLabel}</p>
              </div>
            </div>
            <div className="radius-footer bg-[var(--dark-section)] p-8 text-[var(--dark-ink)]">
              <p className="text-sm font-medium">{dc.footerRadiusLabel}</p>
            </div>
          </div>
        </section>

        {/* Logo Variants */}
        <section className="space-y-6 border-t border-[var(--border)] pt-12">
          <h2 className="type-h2 text-[var(--ink)]">{dc.logoHeading}</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-[var(--border)] bg-[#FFFFFF] p-8 flex flex-col gap-6">
              <p className="text-xs text-[#5C5C5C]">{dc.lightVariantLabel}</p>
              <Logo locale={locale} variant="dark" />
              <Logo locale={locale === 'en' ? 'ar' : 'en'} variant="dark" />
            </div>
            <div className="rounded-[28px] border border-[var(--dark-border)] bg-[#141A15] p-8 flex flex-col gap-6">
              <p className="text-xs text-[#A3AAA4]">{dc.darkVariantLabel}</p>
              <Logo locale={locale} variant="light" />
              <Logo locale={locale === 'en' ? 'ar' : 'en'} variant="light" />
            </div>
          </div>
        </section>

        {/* Blueprint Illustration Slot */}
        <section className="space-y-6 border-t border-[var(--border)] pt-12">
          <h2 className="type-h2 text-[var(--ink)]">{dc.blueprintHeading}</h2>
          <MediaSlot slot="hero-blueprint" locale={locale} className="radius-asymmetric" />
        </section>
      </section>
    </div>
  );
}
