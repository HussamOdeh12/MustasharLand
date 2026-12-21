import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/src/i18n/navigation';
import type { Locale } from '@/src/config/site';
import type { MediaSlotId } from '@/src/config/media';
import { getContent } from '@/src/content';
import { MediaSlot } from '@/src/components/MediaSlot';

interface PlaceholderPageViewProps {
  locale: Locale;
  eyebrow: string;
  heading: string;
  accentLine: string;
  body: string;
  slot: MediaSlotId;
  children?: React.ReactNode;
}

export function PlaceholderPageView({
  locale,
  eyebrow,
  heading,
  accentLine,
  body,
  slot,
  children,
}: PlaceholderPageViewProps) {
  const content = getContent(locale);

  return (
    <div className="pt-[120px] md:pt-[148px]">
      <section className="ml-container">
        <div className="mx-auto max-w-4xl text-center">
          <p className="type-eyebrow mb-5">{eyebrow}</p>
          <h1 className="type-hero text-[var(--ink)]">
            <span className="block">{heading}</span>
            <span className="type-hero-accent block mt-1">{accentLine}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
            {body}
          </p>
        </div>

        <div className="mt-12 md:mt-16">
          <MediaSlot
            slot={slot}
            locale={locale}
            caption={content.common.placeholderNotice}
            className="radius-asymmetric"
          />
        </div>

        {children && <div className="mt-14">{children}</div>}

        <div className="mt-12 flex justify-center">
          <Link href="/" className="btn-pill btn-secondary">
            <span>{content.common.backHome}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
