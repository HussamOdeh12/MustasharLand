import test from 'node:test';
import assert from 'node:assert/strict';
import {
  additionalCapabilities,
  ar,
  company,
  contact,
  coreServices,
  EMAIL_PLACEHOLDER,
  en,
  getKeyFigures,
  POBOX_PLACEHOLDER,
  portfolioFocus,
  projectsAndAchievements,
  team,
  values,
} from '../content';
import { buildLocalePath, formatLatinNumber, formatPanelIndex, getAlternateLocale, getDirection } from './i18n';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') {
    return Object.values(value as Record<string, unknown>).flatMap(collectStrings);
  }
  return [];
}

test('direction and alternate locale helpers', () => {
  assert.equal(getDirection('en'), 'ltr');
  assert.equal(getDirection('ar'), 'rtl');
  assert.equal(getAlternateLocale('en'), 'ar');
  assert.equal(getAlternateLocale('ar'), 'en');
});

test('buildLocalePath maps English to root and Arabic to /ar', () => {
  assert.equal(buildLocalePath('en', '/'), '/');
  assert.equal(buildLocalePath('en', '/about'), '/about');
  assert.equal(buildLocalePath('en', '/services/'), '/services');
  assert.equal(buildLocalePath('ar', '/'), '/ar');
  assert.equal(buildLocalePath('ar', '/about'), '/ar/about');
  assert.equal(buildLocalePath('ar', 'contact'), '/ar/contact');
});

test('Western Latin digits are used consistently', () => {
  assert.equal(formatLatinNumber(2019), '2,019');
  assert.equal(formatLatinNumber(2019, { useGrouping: false }), '2019');
  assert.equal(formatPanelIndex(1), '01');
  assert.equal(formatPanelIndex(5), '05');
});

test('English and Arabic content dictionaries have identical keys', () => {
  const enKeys = collectKeys(en as unknown as Record<string, unknown>);
  const arKeys = collectKeys(ar as unknown as Record<string, unknown>);
  assert.deepEqual(enKeys, arKeys);
});

test('Official content collections match expected counts and slugs', () => {
  assert.equal(company.established, 2019);
  assert.deepEqual(company.standards, ['ACI', 'ASTM', 'ISO', 'BS EN']);
  assert.equal(values.length, 3);
  assert.deepEqual(
    coreServices.map((s) => s.slug),
    ['design', 'supervision', 'management', 'landscape', 'urban'],
  );
  assert.equal(additionalCapabilities.length, 9);
  assert.equal(additionalCapabilities[7].description, null);
  assert.equal(additionalCapabilities[8].description, null);
  assert.equal(portfolioFocus.length, 5);
  assert.equal(projectsAndAchievements.length, 6);
  assert.equal(projectsAndAchievements.filter((p) => p.needsConfirmation).length, 3);
  assert.equal(team.length, 3);
  assert.equal(contact.email.value, EMAIL_PLACEHOLDER);
  assert.equal(contact.poBox.value, POBOX_PLACEHOLDER);

  const figures2026 = getKeyFigures(2026);
  assert.equal(figures2026.length, 4);
  assert.equal(figures2026[0].value, 7);
  assert.equal(figures2026[1].value, 30);
  assert.equal(figures2026[2].value, 3);
  assert.equal(figures2026[3].value, 100);
  assert.equal(figures2026[3].suffix, '%');
});

test('Content complies with Design Lock, Identity Lock, and no-call-center rules', () => {
  const bannedPatterns = [
    /general contracting/i,
    /\bturnkey\b/i,
    /\bfit-out\b/i,
    /\bfacade\b/i,
    /brief builder/i,
    /start a project/i,
    /start a brief/i,
    /view projects/i,
    /explore services/i,
    /scroll to explore/i,
    // Never claim the company itself is ISO 9001 certified
    /company is iso/i,
    /iso[\s-]*9001\s*certified/i,
    /we are iso/i,
    // No call-center numbers
    /\b(?:800|600)\s*\d{3,}/,
  ];

  const allValues = [
    ...collectStrings(company),
    ...collectStrings(values),
    ...collectStrings(coreServices),
    ...collectStrings(additionalCapabilities),
    ...collectStrings(portfolioFocus),
    ...collectStrings(getKeyFigures(2026)),
    ...collectStrings(projectsAndAchievements),
    ...collectStrings(team),
    ...collectStrings(contact),
    ...collectStrings(en),
    ...collectStrings(ar),
  ];

  for (const text of allValues) {
    for (const pattern of bannedPatterns) {
      assert.equal(
        pattern.test(text),
        false,
        `Banned phrase matched ${pattern} in copy: "${text}"`,
      );
    }
  }
});
