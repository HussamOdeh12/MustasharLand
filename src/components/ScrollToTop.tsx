'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from '@/src/i18n/navigation';

/**
 * Scrolls the viewport to the top on client-side pathname transitions
 * while leaving same-page or cross-page hash navigation (#design, etc.) intact.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    const prev = prevPathRef.current;
    prevPathRef.current = pathname;

    if (prev === null || prev === pathname) return;
    if (typeof window === 'undefined') return;
    if (window.location.hash) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [pathname]);

  return null;
}
