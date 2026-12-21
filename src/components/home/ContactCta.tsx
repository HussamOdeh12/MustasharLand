import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { Link } from '@/src/i18n/navigation';
import { contact, getContent, type Locale } from '@/src/content';
import { Reveal } from '@/src/components/home/Reveal';

export function ContactCta({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const cta = content.pages.home.contactCta;

  return (
    <section className="ml-container pt-16 pb-6 md:pt-24 md:pb-8">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-8 rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-8 md:flex-row md:items-center md:p-14 theme-surface">
          <div className="max-w-xl">
            <h2 className="type-h2 text-[var(--ink)]">{cta.heading}</h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)] md:text-lg">
              {cta.body}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn-pill btn-primary btn-primary-lg">
              <span>{content.common.contactUs}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>

            <a
              href={contact.phone.href}
              aria-label={`${cta.callLabel}: ${contact.phone.display}`}
              className="btn-pill btn-secondary"
            >
              <Phone className="h-4 w-4 text-[var(--brand-ink)]" aria-hidden="true" />
              <span className="bidi-ltr tabular-nums">{contact.phone.display}</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
