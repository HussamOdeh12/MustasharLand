import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Mail, Mailbox, MapPin, Phone, Smartphone } from 'lucide-react';
import type { Locale } from '@/src/config/site';
import { contact, getContent } from '@/src/content';
import { buildPageMetadata } from '@/src/lib/metadata';
import { PageHero } from '@/src/components/inner/PageHero';
import { ContactForm } from '@/src/components/contact/ContactForm';
import { ContactCta } from '@/src/components/home/ContactCta';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  const page = getContent(locale).pages.contact;
  return buildPageMetadata({
    locale,
    routePath: '/contact',
    title: page.title,
    description: page.description,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);
  const content = getContent(locale);
  const page = content.pages.contact;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={page.eyebrow}
        headingLine1={page.heading}
        headingLine2={page.accentLine}
        intro={page.body}
        breadcrumbLabel={content.nav.contact}
        variant="municipal"
      />

      <section className="ml-container py-10 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left/Start column: Contact detail cards (no map, no hours, no social links) */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h2 className="type-h3 mb-2 text-[var(--ink)]">{page.detailsHeading}</h2>

            {/* Phone */}
            <article className="flex items-start gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 theme-surface">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--brand-ink)]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--brand-ink)]">
                  {content.contactInfo.phoneLabel}
                </p>
                <a
                  href={contact.phone.href}
                  className="bidi-ltr mt-1 inline-flex min-h-[36px] items-center text-lg font-medium text-[var(--ink)] transition-colors hover:text-[var(--brand-ink)]"
                >
                  {contact.phone.display}
                </a>
              </div>
            </article>

            {/* Mobile */}
            <article className="flex items-start gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 theme-surface">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--brand-ink)]">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--brand-ink)]">
                  {content.contactInfo.mobileLabel}
                </p>
                <a
                  href={contact.mobile.href}
                  className="bidi-ltr mt-1 inline-flex min-h-[36px] items-center text-lg font-medium text-[var(--ink)] transition-colors hover:text-[var(--brand-ink)]"
                >
                  {contact.mobile.display}
                </a>
              </div>
            </article>

            {/* Email */}
            <article className="flex items-start gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 theme-surface">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--brand-ink)]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--brand-ink)]">
                  {content.contactInfo.emailLabel}
                </p>
                <a
                  href={contact.email.href}
                  className="bidi-ltr mt-1 inline-flex min-h-[36px] items-center text-base font-medium text-[var(--ink)] transition-colors hover:text-[var(--brand-ink)]"
                >
                  {contact.email.value}
                </a>
                {contact.email.isPlaceholder && (
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    [{content.common.toBeConfirmed}]
                  </p>
                )}
              </div>
            </article>

            {/* Address */}
            <article className="flex items-start gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 theme-surface">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--brand-ink)]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--brand-ink)]">
                  {content.contactInfo.addressLabel}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-[var(--ink)]">
                  {contact.address[locale]}
                </p>
                {contact.address.toBeConfirmed && (
                  <p className="mt-1.5 text-xs text-[var(--muted)]">
                    [{content.common.toBeConfirmed}]
                  </p>
                )}
              </div>
            </article>

            {/* P.O. Box */}
            <article className="flex items-start gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 theme-surface">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--brand-ink)]">
                <Mailbox className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--brand-ink)]">
                  {content.contactInfo.poBoxLabel}
                </p>
                <p className="mt-1 text-[15px] text-[var(--ink)]">
                  {contact.poBox.formatted[locale]}
                </p>
                {contact.poBox.isPlaceholder && (
                  <p className="mt-1.5 text-xs text-[var(--muted)]">
                    [{content.common.toBeConfirmed}]
                  </p>
                )}
              </div>
            </article>
          </div>

          {/* Right/End column: Client-side mailto form */}
          <div className="lg:col-span-7">
            <ContactForm locale={locale} />
          </div>
        </div>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
