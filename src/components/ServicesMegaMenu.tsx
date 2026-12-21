'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from '@/src/i18n/navigation';
import { coreServices } from '@/src/data/services';
import type { Locale } from '@/src/config/site';
import { useI18n } from '@/src/hooks/useI18n';

interface ServicesMegaMenuProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function ServicesMegaMenu({ open, locale, onClose }: ServicesMegaMenuProps) {
  const { content } = useI18n();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="region"
          aria-label={content.nav.servicesMenuLabel}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-x-0 top-[76px] z-40 hidden lg:block"
        >
          <div className="ml-container">
            <div className="mega-surface rounded-[28px] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.14)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <p className="type-eyebrow">{content.nav.servicesMenuLabel}</p>
                  <Link
                    href="/services"
                    onClick={onClose}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--brand-ink)] transition-opacity hover:opacity-80"
                  >
                    <span>{content.common.viewAllServices}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>

                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {coreServices.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services#${service.slug}`}
                        onClick={onClose}
                        className="group flex min-h-[80px] flex-col justify-start rounded-[20px] border border-transparent px-4 py-3 text-start transition-colors duration-150 hover:border-[var(--border)] hover:bg-[var(--surface)]"
                      >
                        <span className="text-[15px] font-medium text-[var(--ink)] group-hover:text-[var(--brand-ink)] transition-colors">
                          {service.title[locale]}
                        </span>
                        <span className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                          {service.description[locale]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
