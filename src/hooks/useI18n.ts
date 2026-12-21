'use client';

import { useLocale } from 'next-intl';
import { useCallback } from 'react';
import type { Locale } from '@/src/config/site';
import { getContent, type ContentSchema } from '@/src/content';
import { getDirection } from '@/src/lib/i18n';

function lookupKey(obj: Record<string, unknown>, path: string): string {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }
  return typeof current === 'string' ? current : path;
}

export interface UseI18nResult {
  lang: Locale;
  dir: 'ltr' | 'rtl';
  content: ContentSchema;
  t: (key: string) => string;
}

export function useI18n(): UseI18nResult {
  const rawLocale = useLocale();
  const lang: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const dir = getDirection(lang);
  const dict = getContent(lang);

  const t = useCallback(
    (key: string): string => lookupKey(dict as unknown as Record<string, unknown>, key),
    [dict],
  );

  return { lang, dir, content: dict, t };
}
