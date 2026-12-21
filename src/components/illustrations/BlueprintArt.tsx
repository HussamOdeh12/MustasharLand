'use client';

import React, { useId, useState } from 'react';
import type { BlueprintTone, BlueprintVariant } from '@/src/lib/home';

export interface BlueprintArtProps {
  variant: BlueprintVariant;
  tone?: BlueprintTone;
  animated?: boolean;
  /** When true on animated blueprint, triggers the stroke-dashoffset self-draw animation. */
  drawn?: boolean;
  /** Optional approved image URL replacing the generated SVG artwork without code changes. */
  image?: string;
  alt?: string;
  className?: string;
  svgClassName?: string;
  /** Subtle ambient parallax/drift motion for showcase slides. */
  drift?: boolean;
}

interface TonePalette {
  bg: string;
  grid: string;
  stroke: string;
  strokeStrong: string;
  accent: string;
  fillSoft: string;
}

const TONE_PALETTES: Record<BlueprintTone, TonePalette> = {
  surface: {
    bg: 'var(--surface)',
    grid: 'var(--blueprint-grid)',
    stroke: 'var(--blueprint-stroke)',
    strokeStrong: 'var(--blueprint-stroke-strong)',
    accent: 'var(--brand)',
    fillSoft: 'rgba(93, 226, 0, 0.08)',
  },
  green: {
    bg: '#1c3b13',
    grid: 'rgba(242, 245, 240, 0.065)',
    stroke: 'rgba(242, 245, 240, 0.28)',
    strokeStrong: 'rgba(93, 226, 0, 0.72)',
    accent: '#5DE200',
    fillSoft: 'rgba(93, 226, 0, 0.14)',
  },
  'deep-green': {
    bg: '#122416',
    grid: 'rgba(242, 245, 240, 0.06)',
    stroke: 'rgba(182, 224, 162, 0.28)',
    strokeStrong: 'rgba(93, 226, 0, 0.68)',
    accent: '#5DE200',
    fillSoft: 'rgba(93, 226, 0, 0.10)',
  },
  charcoal: {
    bg: '#161b18',
    grid: 'rgba(242, 245, 240, 0.055)',
    stroke: 'rgba(242, 245, 240, 0.24)',
    strokeStrong: 'rgba(242, 245, 240, 0.56)',
    accent: '#5DE200',
    fillSoft: 'rgba(242, 245, 240, 0.06)',
  },
  sage: {
    bg: '#233326',
    grid: 'rgba(242, 245, 240, 0.06)',
    stroke: 'rgba(210, 228, 206, 0.30)',
    strokeStrong: 'rgba(143, 232, 92, 0.70)',
    accent: '#5DE200',
    fillSoft: 'rgba(93, 226, 0, 0.11)',
  },
  'mid-green': {
    bg: '#183022',
    grid: 'rgba(242, 245, 240, 0.06)',
    stroke: 'rgba(196, 228, 198, 0.28)',
    strokeStrong: 'rgba(93, 226, 0, 0.70)',
    accent: '#5DE200',
    fillSoft: 'rgba(93, 226, 0, 0.12)',
  },
};

export const BlueprintArt = React.memo(function BlueprintArt({
  variant,
  tone = 'deep-green',
  animated = false,
  drawn = true,
  image,
  alt = '',
  className = '',
  svgClassName = '',
  drift = false,
}: BlueprintArtProps) {
  const uid = useId().replace(/:/g, '');
  const [imageLoaded, setImageLoaded] = useState(false);
  const p = TONE_PALETTES[tone];

  const drawClass = animated ? (drawn ? 'ml-draw-path is-drawn' : 'ml-draw-path') : '';
  const pulseClass = animated ? 'ml-node-pulse' : '';

  if (image) {
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${className}`}
        style={{ backgroundColor: p.bg }}
      >
        {!imageLoaded && <div className="ml-skeleton absolute inset-0" aria-hidden="true" />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          className={`media-dim h-full w-full object-cover transition-opacity duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          } ${svgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ backgroundColor: p.bg }}
    >
      <svg
        viewBox="0 0 1200 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={`h-full w-full ${drift ? 'ml-blueprint-drift' : ''} ${svgClassName}`}
      >
        <defs>
          <pattern id={`gm-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" stroke={p.grid} strokeWidth="1" />
          </pattern>
          <pattern id={`gM-${uid}`} width="160" height="160" patternUnits="userSpaceOnUse">
            <rect width="160" height="160" fill={`url(#gm-${uid})`} />
            <path d="M 160 0 L 0 0 0 160" stroke={p.grid} strokeWidth="1.5" />
          </pattern>
          <radialGradient id={`rad-${uid}`} cx="50%" cy="48%" r="58%">
            <stop offset="0%" stopColor={p.accent} stopOpacity="0.16" />
            <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Orthogonal engineering grid + soft radial tint */}
        <rect width="1200" height="640" fill={`url(#gM-${uid})`} />
        <rect width="1200" height="640" fill={`url(#rad-${uid})`} />

        {/* Outer drafting border & datum axes */}
        <rect
          x="36"
          y="36"
          width="1128"
          height="568"
          stroke={p.stroke}
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <line x1="36" y1="320" x2="1164" y2="320" stroke={p.stroke} strokeWidth="0.9" />
        <line x1="600" y1="36" x2="600" y2="604" stroke={p.stroke} strokeWidth="0.9" />

        {/* Variant 1: Stadium Bowl & Structural Truss Plan */}
        {variant === 'stadium' && (
          <g>
            <ellipse
              cx="600"
              cy="320"
              rx="380"
              ry="205"
              stroke={p.strokeStrong}
              strokeWidth="1.6"
              pathLength={100}
              className={drawClass}
            />
            <ellipse
              cx="600"
              cy="320"
              rx="315"
              ry="165"
              stroke={p.stroke}
              strokeWidth="1.2"
              strokeDasharray="10 6"
              pathLength={100}
              className={drawClass}
            />
            <ellipse
              cx="600"
              cy="320"
              rx="250"
              ry="125"
              fill={p.fillSoft}
              stroke={p.accent}
              strokeWidth="1.5"
              pathLength={100}
              className={drawClass}
            />
            <rect
              x="440"
              y="228"
              width="320"
              height="184"
              stroke={p.strokeStrong}
              strokeWidth="1.5"
              pathLength={100}
              className={drawClass}
            />
            <line x1="600" y1="228" x2="600" y2="412" stroke={p.stroke} strokeWidth="1.1" />
            <circle cx="600" cy="320" r="42" stroke={p.strokeStrong} strokeWidth="1.2" />
            <rect x="440" y="274" width="46" height="92" stroke={p.stroke} strokeWidth="1" />
            <rect x="714" y="274" width="46" height="92" stroke={p.stroke} strokeWidth="1" />
            {/* Radial structural bays */}
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i * Math.PI * 2) / 16;
              const x1 = 600 + Math.cos(angle) * 250;
              const y1 = 320 + Math.sin(angle) * 125;
              const x2 = 600 + Math.cos(angle) * 380;
              const y2 = 320 + Math.sin(angle) * 205;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={i % 4 === 0 ? p.accent : p.stroke}
                  strokeWidth={i % 4 === 0 ? '1.3' : '0.9'}
                />
              );
            })}
            {/* Dimension markers */}
            <g stroke={p.strokeStrong} strokeWidth="1">
              <line x1="220" y1="88" x2="980" y2="88" />
              <line x1="220" y1="78" x2="220" y2="98" />
              <line x1="980" y1="78" x2="980" y2="98" />
              <line x1="1030" y1="115" x2="1030" y2="525" />
              <line x1="1020" y1="115" x2="1040" y2="115" />
              <line x1="1020" y1="525" x2="1040" y2="525" />
            </g>
            <circle cx="600" cy="320" r="6" fill={p.accent} className={pulseClass} />
            <circle cx="220" cy="320" r="4.5" fill={p.accent} />
            <circle cx="980" cy="320" r="4.5" fill={p.accent} />
          </g>
        )}

        {/* Variant 2: Municipal District & Permitting Grid */}
        {variant === 'municipal' && (
          <g>
            {/* Three linked municipal zone blocks */}
            {[
              { x: 140, y: 150, w: 250, h: 300 },
              { x: 475, y: 120, w: 250, h: 360 },
              { x: 810, y: 165, w: 250, h: 270 },
            ].map((b, i) => (
              <g key={i}>
                <rect
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={b.h}
                  fill={p.fillSoft}
                  stroke={i === 1 ? p.accent : p.strokeStrong}
                  strokeWidth="1.5"
                  pathLength={100}
                  className={drawClass}
                />
                <line
                  x1={b.x + b.w / 2}
                  y1={b.y}
                  x2={b.x + b.w / 2}
                  y2={b.y + b.h}
                  stroke={p.stroke}
                  strokeWidth="1"
                />
                <line
                  x1={b.x}
                  y1={b.y + b.h * 0.35}
                  x2={b.x + b.w}
                  y2={b.y + b.h * 0.35}
                  stroke={p.stroke}
                  strokeWidth="1"
                />
                <line
                  x1={b.x}
                  y1={b.y + b.h * 0.7}
                  x2={b.x + b.w}
                  y2={b.y + b.h * 0.7}
                  stroke={p.stroke}
                  strokeWidth="1"
                />
              </g>
            ))}
            {/* Linking approval corridor lines */}
            <path
              d="M 265 300 L 475 300 M 725 300 L 935 300"
              stroke={p.accent}
              strokeWidth="2"
              strokeDasharray="6 5"
              pathLength={100}
              className={drawClass}
            />
            <path
              d="M 140 520 L 475 480 L 725 480 L 1060 435"
              stroke={p.strokeStrong}
              strokeWidth="1.2"
              pathLength={100}
              className={drawClass}
            />
            {/* Three municipal hub nodes */}
            {[
              [265, 300],
              [600, 300],
              [935, 300],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="14" stroke={p.accent} strokeWidth="1.5" fill={p.bg} />
                <circle cx={cx} cy={cy} r="5" fill={p.accent} className={pulseClass} />
              </g>
            ))}
            <g stroke={p.strokeStrong} strokeWidth="1">
              <line x1="140" y1="88" x2="1060" y2="88" />
              <line x1="140" y1="78" x2="140" y2="98" />
              <line x1="1060" y1="78" x2="1060" y2="98" />
            </g>
          </g>
        )}

        {/* Variant 3: Residential Villa Plan (orthogonal modular layout) */}
        {variant === 'villa' && (
          <g>
            {/* Plot perimeter */}
            <rect
              x="190"
              y="110"
              width="820"
              height="420"
              stroke={p.stroke}
              strokeWidth="1.2"
              strokeDasharray="8 6"
              pathLength={100}
              className={drawClass}
            />
            {/* Main villa footprint */}
            <rect
              x="290"
              y="180"
              width="420"
              height="260"
              fill={p.fillSoft}
              stroke={p.strokeStrong}
              strokeWidth="1.8"
              pathLength={100}
              className={drawClass}
            />
            {/* Interior structural walls & grid */}
            <path
              d="M 290 270 H 710 M 430 180 V 440 M 570 180 V 440 M 430 355 H 710"
              stroke={p.strokeStrong}
              strokeWidth="1.2"
              pathLength={100}
              className={drawClass}
            />
            {/* Courtyard terrace & secondary annex */}
            <rect
              x="710"
              y="220"
              width="200"
              height="180"
              stroke={p.accent}
              strokeWidth="1.5"
              pathLength={100}
              className={drawClass}
            />
            <line x1="740" y1="220" x2="740" y2="400" stroke={p.stroke} strokeWidth="0.9" />
            <line x1="770" y1="220" x2="770" y2="400" stroke={p.stroke} strokeWidth="0.9" />
            <line x1="800" y1="220" x2="800" y2="400" stroke={p.stroke} strokeWidth="0.9" />
            <line x1="830" y1="220" x2="830" y2="400" stroke={p.stroke} strokeWidth="0.9" />
            <line x1="860" y1="220" x2="860" y2="400" stroke={p.stroke} strokeWidth="0.9" />
            {/* Dimension lines */}
            <g stroke={p.strokeStrong} strokeWidth="1">
              <line x1="290" y1="145" x2="910" y2="145" />
              <line x1="290" y1="136" x2="290" y2="154" />
              <line x1="910" y1="136" x2="910" y2="154" />
              <line x1="245" y1="180" x2="245" y2="440" />
              <line x1="236" y1="180" x2="254" y2="180" />
              <line x1="236" y1="440" x2="254" y2="440" />
            </g>
            <circle cx="430" cy="270" r="5" fill={p.accent} className={pulseClass} />
            <circle cx="570" cy="355" r="5" fill={p.accent} />
            <circle cx="710" cy="220" r="5" fill={p.accent} />
          </g>
        )}

        {/* Variant 4: Underground Pipeline / GIS Addressing Network */}
        {variant === 'network' && (
          <g>
            {/* Topographic contour curves */}
            <path
              d="M 36 470 Q 320 340 600 410 T 1164 290"
              stroke={p.stroke}
              strokeWidth="1"
              pathLength={100}
              className={drawClass}
            />
            <path
              d="M 36 410 Q 340 270 640 345 T 1164 230"
              stroke={p.stroke}
              strokeWidth="1"
              pathLength={100}
              className={drawClass}
            />
            <path
              d="M 36 350 Q 360 205 680 280 T 1164 170"
              stroke={p.stroke}
              strokeWidth="1"
              pathLength={100}
              className={drawClass}
            />
            {/* Primary utility network spine */}
            <path
              d="M 110 420 L 290 250 L 500 320 L 700 180 L 900 340 L 1090 210"
              stroke={p.accent}
              strokeWidth="2.1"
              pathLength={100}
              className={drawClass}
            />
            {/* Secondary addressing / feeder lines */}
            <path
              d="M 180 180 L 290 250 L 420 460 M 500 320 L 580 140 M 700 180 L 760 440 L 900 340 L 1040 470"
              stroke={p.strokeStrong}
              strokeWidth="1.35"
              strokeDasharray="6 5"
              pathLength={100}
              className={drawClass}
            />
            {[
              [110, 420],
              [290, 250],
              [500, 320],
              [700, 180],
              [900, 340],
              [1090, 210],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="13" stroke={p.strokeStrong} strokeWidth="1.1" fill="none" />
                <circle
                  cx={cx}
                  cy={cy}
                  r="5.5"
                  fill={p.accent}
                  className={i % 2 === 0 ? pulseClass : undefined}
                />
              </g>
            ))}
          </g>
        )}

        {/* Variant 5: Site Survey & Elevation Datum Cross-Section */}
        {variant === 'survey' && (
          <g>
            {/* Survey triangulation mesh */}
            <path
              d="M 120 460 L 340 200 L 560 420 L 780 170 L 1000 390 L 1080 230"
              stroke={p.accent}
              strokeWidth="1.8"
              pathLength={100}
              className={drawClass}
            />
            <path
              d="M 120 460 H 1080 M 340 200 H 780 M 340 200 V 460 M 560 420 V 460 M 780 170 V 460 M 1000 390 V 460"
              stroke={p.strokeStrong}
              strokeWidth="1.2"
              pathLength={100}
              className={drawClass}
            />
            {/* Elevation contour step */}
            <rect
              x="250"
              y="260"
              width="700"
              height="160"
              stroke={p.stroke}
              strokeWidth="1"
              strokeDasharray="6 5"
            />
            {/* Station markers */}
            {[
              [340, 200],
              [780, 170],
              [560, 420],
              [1000, 390],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <line x1={cx - 12} y1={cy} x2={cx + 12} y2={cy} stroke={p.accent} strokeWidth="1.5" />
                <line x1={cx} y1={cy - 12} x2={cx} y2={cy + 12} stroke={p.accent} strokeWidth="1.5" />
                <circle cx={cx} cy={cy} r="5" fill={p.accent} className={pulseClass} />
              </g>
            ))}
          </g>
        )}

        {/* Variant 6: Landscape & Irrigation Masterplan */}
        {variant === 'landscape' && (
          <g>
            {/* Contour pathways */}
            <path
              d="M 80 510 Q 380 300 620 350 T 1120 140"
              stroke={p.accent}
              strokeWidth="2"
              pathLength={100}
              className={drawClass}
            />
            <path
              d="M 80 160 Q 360 320 620 290 T 1120 490"
              stroke={p.strokeStrong}
              strokeWidth="1.4"
              strokeDasharray="8 5"
              pathLength={100}
              className={drawClass}
            />
            {/* Planting zone circles (modular landscape clusters) */}
            {[
              { cx: 280, cy: 260, r: 72 },
              { cx: 430, cy: 400, r: 54 },
              { cx: 640, cy: 230, r: 88 },
              { cx: 860, cy: 360, r: 68 },
              { cx: 960, cy: 200, r: 46 },
            ].map((c, i) => (
              <g key={i}>
                <circle
                  cx={c.cx}
                  cy={c.cy}
                  r={c.r}
                  fill={p.fillSoft}
                  stroke={i % 2 === 0 ? p.accent : p.strokeStrong}
                  strokeWidth="1.25"
                  pathLength={100}
                  className={drawClass}
                />
                <circle cx={c.cx} cy={c.cy} r={c.r * 0.55} stroke={p.stroke} strokeWidth="0.9" strokeDasharray="4 4" />
                <circle cx={c.cx} cy={c.cy} r="4" fill={p.accent} className={i === 2 ? pulseClass : undefined} />
              </g>
            ))}
          </g>
        )}

        {/* Corner drafting crosshairs */}
        {[
          [36, 36],
          [1164, 36],
          [36, 604],
          [1164, 604],
        ].map(([x, y]) => (
          <g key={`c-${x}-${y}`} stroke={p.strokeStrong} strokeWidth="1.4">
            <line x1={x - 10} y1={y} x2={x + 10} y2={y} />
            <line x1={x} y1={y - 10} x2={x} y2={y + 10} />
          </g>
        ))}
      </svg>
    </div>
  );
});
