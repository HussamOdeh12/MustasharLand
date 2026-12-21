import React from 'react';
import { Link } from '@/src/i18n/navigation';
import { navRoutes, siteConfig, type Locale } from '@/src/config/site';
import { coreServices } from '@/src/data/services';
import { getContent } from '@/src/content';
import { formatLatinNumber } from '@/src/lib/i18n';
import { Logo } from '@/src/components/Logo';

export function Footer({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const currentYear = formatLatinNumber(new Date().getFullYear(), { useGrouping: false });

  return (
    <footer className="radius-footer mt-20 bg-[var(--dark-section)] text-[var(--dark-ink)] theme-surface">
      <div className="ml-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Link href="/" className="inline-flex w-fit min-h-[44px] items-center">
              <Logo locale={locale} variant="light" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--dark-muted)]">
              {content.brand.tagline}
            </p>
            <p className="text-xs text-[var(--dark-muted)]">{content.footer.establishedNote}</p>
          </div>

          {/* Three link/info columns: Company, Services, Contact */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-8">
            {/* Company column */}
            <div>
              <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.08em] text-[#5DE200] rtl:text-sm rtl:normal-case rtl:tracking-normal">
                {content.footer.companyHeading}
              </h2>
              <ul className="flex flex-col gap-0.5">
                {navRoutes.map((route) => (
                  <li key={route.key}>
                    <Link
                      href={route.href}
                      className="inline-flex min-h-[44px] items-center text-sm text-[var(--dark-muted)] transition-colors duration-150 hover:text-[var(--dark-ink)]"
                    >
                      <span className="link-underline">{content.nav[route.key]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services column */}
            <div>
              <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.08em] text-[#5DE200] rtl:text-sm rtl:normal-case rtl:tracking-normal">
                {content.footer.servicesHeading}
              </h2>
              <ul className="flex flex-col gap-0.5">
                {coreServices.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-flex min-h-[44px] items-center text-sm text-[var(--dark-muted)] transition-colors duration-150 hover:text-[var(--dark-ink)]"
                    >
                      <span className="link-underline">{service.title[locale]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact column */}
            <div>
              <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.08em] text-[#5DE200] rtl:text-sm rtl:normal-case rtl:tracking-normal">
                {content.footer.contactHeading}
              </h2>
              <ul className="flex flex-col gap-3 text-sm text-[var(--dark-muted)]">
                <li>
                  <span className="block text-xs text-[var(--dark-ink)]">
                    {content.contactInfo.phoneLabel}
                  </span>
                  <a
                    href={siteConfig.contact.phone.href}
                    className="bidi-ltr mt-0.5 transition-colors hover:text-[var(--dark-ink)]"
                  >
                    {siteConfig.contact.phone.display}
                  </a>
                </li>
                <li>
                  <span className="block text-xs text-[var(--dark-ink)]">
                    {content.contactInfo.mobileLabel}
                  </span>
                  <a
                    href={siteConfig.contact.mobile.href}
                    className="bidi-ltr mt-0.5 transition-colors hover:text-[var(--dark-ink)]"
                  >
                    {siteConfig.contact.mobile.display}
                  </a>
                </li>
                <li>
                  <span className="block text-xs text-[var(--dark-ink)]">
                    {content.contactInfo.emailLabel}
                  </span>
                  <a
                    href={siteConfig.contact.email.href}
                    className="bidi-ltr mt-0.5 transition-colors hover:text-[var(--dark-ink)]"
                  >
                    {siteConfig.contact.email.value}
                  </a>
                </li>
                <li>
                  <span className="block text-xs text-[var(--dark-ink)]">
                    {content.contactInfo.addressLabel}
                  </span>
                  <span className="mt-0.5 block">{siteConfig.contact.address[locale]}</span>
                  <span className="mt-1 block text-xs">
                    {siteConfig.contact.poBox.formatted[locale]}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom row: copyright only (no social links, no legal links) */}
        <div className="mt-14 border-t border-[var(--dark-border)] pt-6 text-xs text-[var(--dark-muted)]">
          <p>
            © {currentYear} {content.footer.copyrightPrefix}
          </p>
        </div>
      </div>
    </footer>
  );
}
