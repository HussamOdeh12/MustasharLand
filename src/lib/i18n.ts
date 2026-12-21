import type { Locale } from '@/src/config/site';

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'en' ? 'ar' : 'en';
}

/**
 * Builds the canonical URL pathname for a locale and internal route.
 * English lives at root ('/', '/about'), Arabic under '/ar' ('/ar', '/ar/about').
 */
export function buildLocalePath(locale: Locale, routePath: string): string {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  const clean = normalized === '/' ? '' : normalized.replace(/\/+$/, '');
  if (locale === 'ar') {
    return clean ? `/ar${clean}` : '/ar';
  }
  return clean || '/';
}

/**
 * Formats numbers using Western/Latin digits (0-9) in both English and Arabic.
 */
export function formatLatinNumber(value: number, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat('en-US', options).format(value);
}

/**
 * Pads service panel numbers as 2-digit Latin digits ('01', '02', ...).
 */
export function formatPanelIndex(index: number): string {
  return String(index).padStart(2, '0');
}
