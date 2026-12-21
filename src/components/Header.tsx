'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, usePathname } from '@/src/i18n/navigation';
import { LOCALE_COOKIE_NAME } from '@/src/config/theme';
import { navRoutes } from '@/src/config/site';
import { getAlternateLocale } from '@/src/lib/i18n';
import { useI18n } from '@/src/hooks/useI18n';
import { useTheme } from '@/src/components/ThemeProvider';
import { Logo } from '@/src/components/Logo';
import { ServicesMegaMenu } from '@/src/components/ServicesMegaMenu';
import { MobileMenuOverlay } from '@/src/components/MobileMenuOverlay';

export function Header() {
  const { lang, content } = useI18n();
  const { theme, mounted, toggleTheme } = useTheme();
  const pathname = usePathname() || '/';
  const alternateLocale = getAlternateLocale(lang);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const lastScrollY = useRef(0);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaPinnedRef = useRef(false);
  const headerRef = useRef<HTMLElement>(null);

  // Persist language choice in cookie when toggled
  const handlePersistLocale = useCallback(() => {
    try {
      document.cookie = `${LOCALE_COOKIE_NAME}=${alternateLocale}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore cookie errors
    }
  }, [alternateLocale]);

  // Track scroll for hero translucent gradient vs glass bar and hide-on-scroll-down
  useEffect(() => {
    // Initialize lastScrollY to current position so switching language mid-page never hides the header immediately
    lastScrollY.current = window.scrollY;
    const initRaf = window.requestAnimationFrame(() => {
      setScrolled(window.scrollY > 24);
    });

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (megaOpen || mobileOpen) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (currentY <= 24) {
        setHidden(false);
        lastScrollY.current = currentY;
      } else if (currentY > 120 && delta > 12) {
        setHidden(true);
        lastScrollY.current = currentY;
      } else if (delta < -12) {
        setHidden(false);
        lastScrollY.current = currentY;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initRaf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [megaOpen, mobileOpen]);

  // Close mega menu on Escape or outside focus/click
  useEffect(() => {
    if (!megaOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        megaPinnedRef.current = false;
        setMegaOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        megaPinnedRef.current = false;
        setMegaOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [megaOpen]);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  const scheduleMegaClose = () => {
    if (megaPinnedRef.current) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const cancelMegaClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };

  const isDark = mounted && theme === 'dark';

  return (
    <div ref={headerRef as React.RefObject<HTMLDivElement>} onMouseLeave={scheduleMegaClose}>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-[76px] transition-transform duration-200 ease-out ${
          hidden ? 'header-hidden' : 'header-visible'
        }`}
      >
        {/* Backdrop surface layer */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-all duration-200 ${
            scrolled ? 'header-scrolled-surface' : 'header-hero-backdrop'
          }`}
        />

        <div className="ml-container relative z-10 flex h-full items-center justify-between gap-4">
          {/* Start: Logo */}
          <Link
            href="/"
            aria-label={content.meta.siteTitle}
            className="inline-flex min-h-[44px] items-center shrink-0"
          >
            <Logo locale={lang} variant="auto" />
          </Link>

          {/* Center: Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {navRoutes.map((route) => {
              const isActive = pathname === route.href;

              if (route.key === 'services') {
                return (
                  <div
                    key={route.key}
                    className="relative flex items-center"
                    onMouseEnter={() => {
                      cancelMegaClose();
                      setMegaOpen(true);
                    }}
                  >
                    <Link
                      href={route.href}
                      onFocus={() => {
                        cancelMegaClose();
                        setMegaOpen(true);
                      }}
                      className={`type-nav relative inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                        isActive ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span>{content.nav[route.key]}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-2 h-[2px] origin-left rtl:origin-right bg-[var(--brand)] transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </Link>
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-label={content.nav.servicesMenuLabel}
                      onClick={() => {
                        if (megaPinnedRef.current && megaOpen) {
                          megaPinnedRef.current = false;
                          setMegaOpen(false);
                        } else {
                          megaPinnedRef.current = true;
                          setMegaOpen(true);
                        }
                      }}
                      className="inline-flex h-8 w-6 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${megaOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={route.key}
                  href={route.href}
                  onMouseEnter={() => setMegaOpen(false)}
                  className={`type-nav relative inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{content.nav[route.key]}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-2 h-[2px] origin-left rtl:origin-right bg-[var(--brand)] transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* End: Language toggle, Theme toggle, Contact pill, Mobile trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href={pathname}
              locale={alternateLocale}
              scroll={false}
              onClick={handlePersistLocale}
              aria-label={content.common.switchLanguage}
              className="inline-flex h-11 min-w-[44px] items-center justify-center overflow-hidden rounded-full border border-[var(--border)] px-3 text-sm font-medium text-[var(--ink)] transition-colors duration-150 hover:border-[var(--ink)] whitespace-nowrap shrink-0"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={lang}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                >
                  {content.common.languageLabel}
                </motion.span>
              </AnimatePresence>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? content.common.toggleThemeToLight : content.common.toggleThemeToDark
              }
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--ink)] shrink-0"
            >
              <Sun
                className={`absolute h-[18px] w-[18px] transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isDark ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-75 opacity-0'
                }`}
                aria-hidden="true"
              />
              <Moon
                className={`absolute h-[18px] w-[18px] transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isDark ? '-rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
                aria-hidden="true"
              />
            </button>

            <Link
              href="/contact"
              className="btn-pill btn-primary hidden sm:inline-flex ms-1"
            >
              <span>{content.common.contactUs}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={content.common.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition-colors hover:border-[var(--ink)] lg:hidden shrink-0"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div onMouseEnter={cancelMegaClose}>
        <ServicesMegaMenu open={megaOpen} locale={lang} onClose={() => setMegaOpen(false)} />
      </div>

      <MobileMenuOverlay
        open={mobileOpen}
        locale={lang}
        activePath={pathname}
        alternateLocale={alternateLocale}
        onSwitchLanguage={handlePersistLocale}
        onClose={() => setMobileOpen(false)}
      />
    </div>
  );
}
