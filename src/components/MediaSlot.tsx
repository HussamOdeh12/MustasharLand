import React from 'react';
import Image from 'next/image';
import { mediaOverrides, type MediaSlotId } from '@/src/config/media';
import type { Locale } from '@/src/config/site';
import { BlueprintSlot } from './illustrations/BlueprintSlot';

interface MediaSlotProps {
  slot: MediaSlotId;
  locale: Locale;
  caption?: string;
  className?: string;
}

/**
 * Renders a local image override from src/config/media.ts if configured,
 * otherwise falls back seamlessly to the original engineering blueprint SVG illustration.
 */
export function MediaSlot({ slot, locale, caption, className = '' }: MediaSlotProps) {
  const override = mediaOverrides[slot];

  if (override) {
    return (
      <figure className={`relative w-full overflow-hidden border border-[var(--border)] ${className}`}>
        <div className="relative aspect-[16/9] md:aspect-[21/9] w-full">
          <Image
            src={override.src}
            alt={override.alt[locale]}
            fill
            referrerPolicy="no-referrer"
            className="object-cover media-dim"
          />
        </div>
        {caption && (
          <figcaption className="border-t border-[var(--border)] px-6 py-3 text-xs text-[var(--muted)]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return <BlueprintSlot slot={slot} caption={caption} className={className} />;
}
