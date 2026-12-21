export const THEME_STORAGE_KEY = 'ml-theme';
export const LOCALE_COOKIE_NAME = 'NEXT_LOCALE';

export type ThemeMode = 'light' | 'dark';

/**
 * Inline script executed in <head> before first paint to apply the persisted or system theme
 * without flash of incorrect color scheme.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=window.localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);document.documentElement.classList.toggle('dark',t==='dark');}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export const designTokens = {
  light: {
    bg: '#FFFFFF',
    surface: '#F5F6F2',
    ink: '#111111',
    muted: '#5C5C5C',
    border: 'rgba(17,17,17,0.12)',
    brand: '#5DE200',
    brandInk: '#2F7D00',
    onBrand: '#111111',
    darkSection: '#141A15',
    glassBg: 'rgba(255,255,255,0.5)',
  },
  dark: {
    bg: '#0F1411',
    surface: '#171E19',
    ink: '#F2F5F0',
    muted: '#A3AAA4',
    border: 'rgba(242,245,240,0.14)',
    brand: '#5DE200',
    brandInk: '#5DE200',
    onBrand: '#0F1411',
    darkSection: '#0A0E0B',
    glassBg: 'rgba(15,20,17,0.55)',
  },
} as const;
