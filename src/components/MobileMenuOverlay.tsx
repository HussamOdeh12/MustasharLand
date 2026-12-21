'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowRight, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from '@/src/i18n/navigation';
import { navRoutes, siteConfig, type Locale } from '@/src/config/site';
import { useI18n } from '@/src/hooks/useI18n';
import { useTheme } from '@/src/components/ThemeProvider';
import { Logo } from '@/src/components/Logo';

interface MobileMenuOverlayProps {
  open: boolean;
  locale: Locale;
  activePath: string;
  onClose: () => void;
  onSwitchLanguage: () => void;
  alternateLocale: Locale;
}

export function MobileMenuOverlay({
  open,
  locale,
  activePath,
  onClose,
  onSwitchLanguage,
  alternateLocale,
}: MobileMenuOverlayProps) {
  const { content } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const previouslyFocused = document.activeElement as HTMLElement | null;

    // Move focus to the close button once rendered
    const frameId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={content.common.openMenu}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] text-[var(--ink)] lg:hidden overflow-y-auto"
        >
          {/* Top bar inside overlay */}
          <div className="ml-container flex h-[76px] items-center justify-between border-b border-[var(--border)]">
            <Link href="/" onClick={onClose} className="inline-flex min-h-[44px] items-center">
              <Logo locale={locale} variant="auto" />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={content.common.closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Primary navigation links */}
          <nav className="ml-container flex flex-1 flex-col justify-center py-10">
            <ul className="flex flex-col gap-2">
              {navRoutes.map((route) => {
                const isActive = activePath === route.href;
                return (
                  <li key={route.key}>
                    <Link
                      href={route.href}
                      onClick={onClose}
                      className={`group flex min-h-[56px] items-center justify-between border-b border-[var(--border)] py-3 text-[28px] font-medium transition-colors ${
                        isActive ? 'text-[var(--brand-ink)]' : 'text-[var(--ink)] hover:text-[var(--brand-ink)]'
                      }`}
                    >
                      <span>{content.nav[route.key]}</span>
                      <ArrowRight
                        className="h-5 w-5 text-[var(--muted)] transition-transform duration-150 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Theme & language controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={activePath || '/'}
                locale={alternateLocale}
                scroll={false}
                onClick={() => {
                  onSwitchLanguage();
                  onClose();
                }}
                aria-label={content.common.switchLanguage}
                className="btn-pill btn-secondary"
              >
                <span>{content.common.languageLabel}</span>
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === 'dark' ? content.common.toggleThemeToLight : content.common.toggleThemeToDark
                }
                className="btn-pill btn-secondary"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{theme === 'dark' ? (locale === 'ar' ? 'فاتح' : 'Light') : locale === 'ar' ? 'داكن' : 'Dark'}</span>
              </button>
            </div>
          </nav>

          {/* Contact details footer block inside overlay */}
          <div className="border-t border-[var(--border)] bg-[var(--surface)] py-8">
            <div className="ml-container flex flex-col gap-2.5 text-sm text-[var(--muted)]">
              <p className="font-medium text-[var(--ink)]">{siteConfig.city[locale]}</p>
              <p>
                <span className="text-[var(--ink)]">{content.contactInfo.phoneLabel}: </span>
                <a href={siteConfig.contact.phone.href} className="bidi-ltr hover:text-[var(--ink)]">
                  {siteConfig.contact.phone.display}
                </a>
              </p>
              <p>
                <span className="text-[var(--ink)]">{content.contactInfo.mobileLabel}: </span>
                <a href={siteConfig.contact.mobile.href} className="bidi-ltr hover:text-[var(--ink)]">
                  {siteConfig.contact.mobile.display}
                </a>
              </p>
              <p>
                <span className="text-[var(--ink)]">{content.contactInfo.emailLabel}: </span>
                <a href={siteConfig.contact.email.href} className="bidi-ltr hover:text-[var(--ink)]">
                  {siteConfig.contact.email.value}
                </a>
              </p>
              <p>{content.contactInfo.addressValue}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
