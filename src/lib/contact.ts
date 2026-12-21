import { EMAIL_PLACEHOLDER } from '@/src/content';

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  /** Honeypot field — must stay empty for real users. */
  website?: string;
}

export interface ContactValidationMessages {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  phoneInvalid: string;
  subjectRequired: string;
  messageRequired: string;
  messageTooShort: string;
}

export type ContactFormErrors = Partial<
  Record<'name' | 'email' | 'phone' | 'subject' | 'message', string>
>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d()\s-]{6,22}$/;

export function validateContactForm(
  values: ContactFormValues,
  messages: ContactValidationMessages,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = messages.nameRequired;
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_RE.test(email)) {
    errors.email = messages.emailInvalid;
  }

  const phone = values.phone.trim();
  if (phone && !PHONE_RE.test(phone)) {
    errors.phone = messages.phoneInvalid;
  }

  if (!values.subject.trim()) {
    errors.subject = messages.subjectRequired;
  }

  const msg = values.message.trim();
  if (!msg) {
    errors.message = messages.messageRequired;
  } else if (msg.length < 10) {
    errors.message = messages.messageTooShort;
  }

  return errors;
}

export function isHoneypotTriggered(values: ContactFormValues): boolean {
  return Boolean(values.website && values.website.trim().length > 0);
}

export function buildContactMailto(
  values: ContactFormValues,
  recipient: string = EMAIL_PLACEHOLDER,
): string {
  const subject = encodeURIComponent(values.subject.trim());
  const lines = [
    values.message.trim(),
    '',
    '---',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
  ];
  if (values.phone.trim()) {
    lines.push(`Phone: ${values.phone.trim()}`);
  }
  if (values.company.trim()) {
    lines.push(`Company: ${values.company.trim()}`);
  }
  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
