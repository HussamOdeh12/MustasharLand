import React from 'react';
import type { MediaSlotId } from '@/src/config/media';

interface BlueprintSlotProps {
  slot: MediaSlotId;
  caption?: string;
  className?: string;
}

/**
 * Original inline SVG engineering blueprint line-art.
 * Uses fine orthogonal grids, dimension markers, contour curves, and simplified plan geometry
 * in brand greens and neutral hairlines. Zero arch motifs, zero photography, zero third-party marks.
 */
export function BlueprintSlot({ slot, caption, className = '' }: BlueprintSlotProps) {
  const variant =
    slot === 'about-blueprint'
      ? 'plan'
      : slot === 'services-blueprint'
        ? 'network'
        : slot === 'projects-blueprint'
          ? 'contour'
          : 'masterplan';

  return (
    <figure
      className={`relative w-full overflow-hidden bg-[var(--surface)] border border-[var(--border)] theme-surface ${className}`}
    >
      <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
        <svg
          viewBox="0 0 1200 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={caption || 'Engineering blueprint line-art illustration'}
          className="h-full w-full media-dim"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id={`grid-minor-${slot}`} width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" stroke="var(--blueprint-grid)" strokeWidth="1" />
            </pattern>
            <pattern id={`grid-major-${slot}`} width="150" height="150" patternUnits="userSpaceOnUse">
              <rect width="150" height="150" fill={`url(#grid-minor-${slot})`} />
              <path d="M 150 0 L 0 0 0 150" stroke="var(--blueprint-grid)" strokeWidth="1.5" />
            </pattern>
          </defs>

          {/* Engineering drawing grid */}
          <rect width="1200" height="520" fill={`url(#grid-major-${slot})`} />

          {/* Outer drafting frame & tick marks */}
          <rect
            x="40"
            y="40"
            width="1120"
            height="440"
            stroke="var(--blueprint-stroke)"
            strokeWidth="1"
            strokeDasharray="6 6"
          />

          {/* Horizontal datum axis */}
          <line x1="40" y1="260" x2="1160" y2="260" stroke="var(--blueprint-stroke)" strokeWidth="1" />
          <line x1="600" y1="40" x2="600" y2="480" stroke="var(--blueprint-stroke)" strokeWidth="1" />

          {variant === 'masterplan' && (
            <g>
              {/* Concentric urban site contour rings */}
              <circle cx="600" cy="260" r="190" stroke="var(--blueprint-stroke)" strokeWidth="1" />
              <circle
                cx="600"
                cy="260"
                r="142"
                stroke="var(--blueprint-stroke-strong)"
                strokeWidth="1.25"
                strokeDasharray="10 6"
              />
              <circle cx="600" cy="260" r="96" stroke="var(--blueprint-stroke)" strokeWidth="1" />

              {/* Orthogonal site plan blocks */}
              <rect
                x="150"
                y="120"
                width="260"
                height="110"
                stroke="var(--blueprint-stroke-strong)"
                strokeWidth="1.5"
              />
              <line x1="215" y1="120" x2="215" y2="230" stroke="var(--blueprint-stroke)" strokeWidth="1" />
              <line x1="280" y1="120" x2="280" y2="230" stroke="var(--blueprint-stroke)" strokeWidth="1" />
              <line x1="345" y1="120" x2="345" y2="230" stroke="var(--blueprint-stroke)" strokeWidth="1" />

              <rect
                x="150"
                y="290"
                width="210"
                height="120"
                stroke="var(--blueprint-stroke)"
                strokeWidth="1.25"
              />
              <line x1="150" y1="330" x2="360" y2="330" stroke="var(--blueprint-stroke)" strokeWidth="1" />
              <line x1="150" y1="370" x2="360" y2="370" stroke="var(--blueprint-stroke)" strokeWidth="1" />

              {/* Municipal / district parcel network */}
              <rect
                x="790"
                y="110"
                width="260"
                height="140"
                stroke="var(--blueprint-stroke-strong)"
                strokeWidth="1.5"
              />
              <path
                d="M790 180 H1050 M876 110 V250 M962 110 V250"
                stroke="var(--blueprint-stroke)"
                strokeWidth="1"
              />

              {/* Diagonal corridor & addressing vectors */}
              <path
                d="M150 440 L490 260 L710 260 L1050 90"
                stroke="var(--blueprint-stroke-strong)"
                strokeWidth="1.75"
              />
              <path
                d="M410 175 L504 260 L600 164 L790 180"
                stroke="var(--brand)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Nodes */}
              <circle cx="490" cy="260" r="6" fill="var(--brand)" />
              <circle cx="600" cy="260" r="9" stroke="var(--brand)" strokeWidth="2.5" fill="var(--surface)" />
              <circle cx="710" cy="260" r="6" fill="var(--brand)" />
              <circle cx="600" cy="164" r="4.5" fill="var(--blueprint-stroke-strong)" />
              <circle cx="876" cy="180" r="4.5" fill="var(--blueprint-stroke-strong)" />

              {/* Dimension lines */}
              <g stroke="var(--blueprint-stroke-strong)" strokeWidth="1">
                <line x1="150" y1="88" x2="410" y2="88" />
                <line x1="150" y1="80" x2="150" y2="96" />
                <line x1="410" y1="80" x2="410" y2="96" />
                <line x1="790" y1="432" x2="1050" y2="432" />
                <line x1="790" y1="424" x2="790" y2="440" />
                <line x1="1050" y1="424" x2="1050" y2="440" />
              </g>
            </g>
          )}

          {variant === 'plan' && (
            <g>
              <rect
                x="180"
                y="110"
                width="840"
                height="300"
                stroke="var(--blueprint-stroke-strong)"
                strokeWidth="1.5"
              />
              <path
                d="M180 210 H1020 M180 310 H1020 M390 110 V410 M600 110 V410 M810 110 V410"
                stroke="var(--blueprint-stroke)"
                strokeWidth="1"
              />
              <path
                d="M285 210 L600 110 L915 210 L600 410 Z"
                stroke="var(--brand)"
                strokeWidth="1.5"
              />
              <circle cx="600" cy="260" r="64" stroke="var(--blueprint-stroke-strong)" strokeWidth="1.25" />
            </g>
          )}

          {variant === 'network' && (
            <g>
              <path
                d="M120 340 L310 180 L520 260 L720 140 L930 290 L1080 180"
                stroke="var(--blueprint-stroke-strong)"
                strokeWidth="1.75"
              />
              <path
                d="M180 150 L360 320 L600 210 L840 350 L1020 150"
                stroke="var(--brand)"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              {[
                [120, 340],
                [310, 180],
                [520, 260],
                [720, 140],
                [930, 290],
                [1080, 180],
              ].map(([cx, cy]) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r="6"
                  fill="var(--brand)"
                  stroke="var(--surface)"
                  strokeWidth="2"
                />
              ))}
            </g>
          )}

          {variant === 'contour' && (
            <g stroke="var(--blueprint-stroke-strong)" strokeWidth="1.2" fill="none">
              <path d="M40 390 Q280 280 540 340 T1160 220" />
              <path d="M40 340 Q320 220 590 290 T1160 170" />
              <path d="M40 290 Q360 160 640 240 T1160 120" stroke="var(--brand)" />
              <path d="M40 240 Q400 100 690 190 T1160 80" stroke="var(--blueprint-stroke)" />
            </g>
          )}

          {/* Drafting corner crosshairs */}
          {[
            [40, 40],
            [1160, 40],
            [40, 480],
            [1160, 480],
          ].map(([x, y]) => (
            <g key={`cross-${x}-${y}`} stroke="var(--blueprint-stroke-strong)" strokeWidth="1.5">
              <line x1={x - 10} y1={y} x2={x + 10} y2={y} />
              <line x1={x} y1={y - 10} x2={x} y2={y + 10} />
            </g>
          ))}
        </svg>
      </div>

      {caption && (
        <figcaption className="border-t border-[var(--border)] px-6 py-3 text-xs text-[var(--muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
