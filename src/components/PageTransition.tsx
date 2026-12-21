'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { usePathname } from '@/src/i18n/navigation';
import { usePrefersReducedMotion } from '@/src/hooks/useReducedMotion';

/**
 * Editorial route transition:
 * - Outgoing page fades out & rises 12px over 250ms.
 * - Incoming page fades up from 24px over 500ms with cubic-bezier(.4,0,.2,1).
 * - Thin 2px brand-green progress line sweeps across top of viewport during change.
 * - Because next-intl's usePathname() excludes the locale prefix, switching EN <-> AR
 *   preserves scroll position without triggering a full-page route exit.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const reducedMotion = usePrefersReducedMotion();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [transitionToken, setTransitionToken] = useState(0);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setTransitionToken((n) => n + 1);
  }

  const handleExitComplete = () => {
    if (typeof window === 'undefined') return;
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  if (reducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <>
      {/* 2px brand-green top progress sweep on route change */}
      {transitionToken > 0 && (
        <motion.div
          key={`progress-${transitionToken}`}
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{
            scaleX: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
            opacity: { duration: 0.2, delay: 0.5 },
          }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left rtl:origin-right bg-[var(--brand)]"
        />
      )}

      <AnimatePresence mode="wait" initial={false} onExitComplete={handleExitComplete}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12, transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] } }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
