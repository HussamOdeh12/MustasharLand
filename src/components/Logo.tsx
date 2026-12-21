import React from 'react';
import type { Locale } from '@/src/config/site';

export interface LogoProps {
  locale: Locale;
  /**
   * 'auto' follows active theme tokens.
   * 'light' forces light typography for dark backgrounds (e.g. footer / dark contrast sections).
   * 'dark' forces dark typography for light backgrounds.
   */
  variant?: 'auto' | 'light' | 'dark';
  /** Render icon mark only (compact) or full wordmark lockup */
  mode?: 'lockup' | 'mark';
  className?: string;
}

/**
 * Single swappable MUSTASHAR LAND logo component.
 * Mark: double green chevron check-mark (two nested V-shaped strokes pointing down-left to up-right).
 * Replace this file's SVG markup when official vector logo files are supplied.
 */
export function Logo({
  locale,
  variant = 'auto',
  mode = 'lockup',
  className = '',
}: LogoProps) {
  const isLightOnDark = variant === 'light';
  const isDarkOnLight = variant === 'dark';

  const primaryTextColor = isLightOnDark
    ? 'text-[#F2F5F0]'
    : isDarkOnLight
      ? 'text-[#111111]'
      : 'text-[var(--ink)]';

  const mutedTextColor = isLightOnDark
    ? 'text-[#A3AAA4]'
    : isDarkOnLight
      ? 'text-[#5C5C5C]'
      : 'text-[var(--muted)]';

  const brandWordColor = isLightOnDark
    ? 'text-[#5DE200]'
    : isDarkOnLight
      ? 'text-[#2F7D00]'
      : 'text-[var(--brand-ink)]';

  const markStroke = isLightOnDark ? '#5DE200' : 'var(--brand)';

  return (
    <span
      className={`inline-flex items-center gap-2 sm:gap-3 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      {/* Double green chevron check-mark */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-7 w-7 sm:h-9 sm:w-9 shrink-0"
      >
        {/* Outer V-shaped chevron stroke pointing down-left to up-right */}
        <path
          d="M6.5 22.5L15.2 31.2L34.5 9.5"
          stroke={markStroke}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner nested chevron stroke */}
        <path
          d="M14.5 18.8L19.6 23.9L31.5 10.6"
          stroke={markStroke}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.88"
        />
      </svg>

      {mode === 'lockup' && (
        <span className="flex flex-col leading-none text-start">
          {locale === 'ar' ? (
            <>
              <span
                className={`text-[15px] sm:text-[17px] font-semibold leading-[1.2] ${primaryTextColor}`}
                style={{ fontFamily: 'var(--font-ibm-plex-arabic), system-ui, sans-serif' }}
              >
                مستشار{' '}
                <span className={brandWordColor}>لاند</span>
              </span>
              <span
                dir="ltr"
                lang="en"
                className={`mt-0.5 text-[9px] sm:text-[10px] font-semibold tracking-[0.12em] sm:tracking-[0.16em] uppercase ${mutedTextColor}`}
                style={{ fontFamily: 'var(--font-hanken-grotesk), system-ui, sans-serif' }}
              >
                MUSTASHAR LAND
              </span>
            </>
          ) : (
            <>
              <span
                className={`text-[11.5px] sm:text-[13.5px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase leading-[1.15] ${primaryTextColor}`}
                style={{ fontFamily: 'var(--font-hanken-grotesk), system-ui, sans-serif' }}
              >
                MUSTASHAR{' '}
                <span className={brandWordColor}>LAND</span>
              </span>
              <span
                className={`mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] font-medium tracking-[0.04em] sm:tracking-[0.06em] ${mutedTextColor}`}
                style={{ fontFamily: 'var(--font-hanken-grotesk), system-ui, sans-serif' }}
              >
                Engineering Consultancy
              </span>
            </>
          )}
        </span>
      )}
    </span>
  );
}
