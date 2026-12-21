'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { contact, getContent, type Locale } from '@/src/content';
import {
  buildContactMailto,
  isHoneypotTriggered,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '@/src/lib/contact';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
  website: '',
};

export function ContactForm({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const formCopy = content.form;
  const page = content.pages.contact;

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'company' && field !== 'website' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silent honeypot protection against automated submissions
    if (isHoneypotTriggered(values)) {
      return;
    }

    const nextErrors = validateContactForm(values, formCopy.validation);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      const target = document.getElementById(`contact-${firstInvalid}`);
      target?.focus();
      return;
    }

    setErrors({});
    const mailtoHref = buildContactMailto(values, contact.email.value);
    setSubmittedMailto(mailtoHref);

    // Open user's mail client via anchor click (never stores or sends data to a server)
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedMailto(null);
  };

  const inputClass = (hasError: boolean) =>
    `w-full min-h-[48px] rounded-[16px] border bg-[var(--bg)] px-4 py-3 text-[15px] text-[var(--ink)] placeholder:text-[var(--muted)]/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--brand)] ${
      hasError ? 'border-[#b91c1c]' : 'border-[var(--border)] hover:border-[var(--ink)]/40'
    }`;

  if (submittedMailto) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-start rounded-[28px] border border-[var(--brand)]/45 bg-[var(--surface)] p-8 md:p-10 theme-surface"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand)]/20 text-[var(--brand-ink)]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="type-h3 mt-6 text-[var(--ink)]">{formCopy.mailtoOpeningTitle}</h2>
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
          {formCopy.mailtoOpeningBody}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a href={submittedMailto} className="btn-pill btn-primary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{formCopy.openEmailApp}</span>
          </a>
          <button type="button" onClick={handleReset} className="btn-pill btn-secondary">
            <span>{formCopy.resetForm}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9 md:p-10 theme-surface">
      <h2 className="type-h3 text-[var(--ink)]">{page.formHeading}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{page.formIntro}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">{formCopy.honeypotLabel}</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website ?? ''}
            onChange={(e) => handleChange('website', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-sm font-medium text-[var(--ink)]"
            >
              {formCopy.labels.name} *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={inputClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#b91c1c] dark:text-[#f87171]"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-sm font-medium text-[var(--ink)]"
            >
              {formCopy.labels.email} *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={`${inputClass(Boolean(errors.email))} text-start`}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#b91c1c] dark:text-[#f87171]"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-2 block text-sm font-medium text-[var(--ink)]"
            >
              {formCopy.labels.phone}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className={`${inputClass(Boolean(errors.phone))} text-start`}
            />
            {errors.phone && (
              <p
                id="contact-phone-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#b91c1c] dark:text-[#f87171]"
              >
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-company"
              className="mb-2 block text-sm font-medium text-[var(--ink)]"
            >
              {formCopy.labels.company}
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              value={values.company}
              onChange={(e) => handleChange('company', e.target.value)}
              className={inputClass(false)}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-2 block text-sm font-medium text-[var(--ink)]"
          >
            {formCopy.labels.subject} *
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            className={inputClass(Boolean(errors.subject))}
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#b91c1c] dark:text-[#f87171]"
            >
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-sm font-medium text-[var(--ink)]"
          >
            {formCopy.labels.message} *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            className={`${inputClass(Boolean(errors.message))} resize-y`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#b91c1c] dark:text-[#f87171]"
            >
              {errors.message}
            </p>
          )}
        </div>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" className="btn-pill btn-primary btn-primary-lg w-fit">
            <span>{content.common.sendMessage}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
          <p className="text-xs text-[var(--muted)] sm:max-w-[260px] sm:text-end">
            {formCopy.mailtoOpeningTitle}
          </p>
        </div>
      </form>
    </div>
  );
}
