import test from 'node:test';
import assert from 'node:assert/strict';
import { EMAIL_PLACEHOLDER, en, projectsAndAchievements } from '../content';
import { buildContactMailto, isHoneypotTriggered, validateContactForm } from './contact';
import { filterProjects, getProjectCardVisual, getTeamInitials } from './projects';

test('filterProjects returns expected subsets for every filter key', () => {
  assert.equal(filterProjects(projectsAndAchievements, 'all').length, 6);
  assert.equal(filterProjects(projectsAndAchievements, 'project').length, 2);
  assert.equal(filterProjects(projectsAndAchievements, 'technical-support').length, 1);
  assert.equal(filterProjects(projectsAndAchievements, 'entity').length, 3);
});

test('getTeamInitials returns exact monograms for the three provided engineers', () => {
  assert.equal(getTeamInitials('amira-h'), 'AH');
  assert.equal(getTeamInitials('mahmoud-saleh'), 'MS');
  assert.equal(getTeamInitials('laila-t'), 'LT');
});

test('getProjectCardVisual assigns valid variants to all 6 projects/entities', () => {
  for (const item of projectsAndAchievements) {
    const visual = getProjectCardVisual(item.id);
    assert.ok(visual.variant.length > 0);
    assert.ok(visual.tone.length > 0);
  }
});

test('validateContactForm enforces required fields and format rules', () => {
  const emptyErrors = validateContactForm(
    { name: '', email: '', phone: 'bad!', company: '', subject: '', message: 'short' },
    en.form.validation,
  );
  assert.equal(emptyErrors.name, en.form.validation.nameRequired);
  assert.equal(emptyErrors.email, en.form.validation.emailRequired);
  assert.equal(emptyErrors.phone, en.form.validation.phoneInvalid);
  assert.equal(emptyErrors.subject, en.form.validation.subjectRequired);
  assert.equal(emptyErrors.message, en.form.validation.messageTooShort);

  const validErrors = validateContactForm(
    {
      name: 'Omar Al Mansoori',
      email: 'omar@example.ae',
      phone: '+971 2 658 8099',
      company: 'Abu Dhabi Client',
      subject: 'Engineering consultancy inquiry',
      message: 'We would like to discuss civil engineering supervision support.',
    },
    en.form.validation,
  );
  assert.deepEqual(validErrors, {});
});

test('isHoneypotTriggered detects filled spam trap field only', () => {
  assert.equal(
    isHoneypotTriggered({ name: 'A', email: 'a@b.co', phone: '', company: '', subject: 'Hi', message: 'Hello world!', website: '' }),
    false,
  );
  assert.equal(
    isHoneypotTriggered({ name: 'Bot', email: 'b@b.co', phone: '', company: '', subject: 'Spam', message: 'Buy now please', website: 'https://spam.invalid' }),
    true,
  );
});

test('buildContactMailto URL-encodes subject and body to company email placeholder', () => {
  const href = buildContactMailto(
    {
      name: 'Sara A.',
      email: 'sara@example.ae',
      phone: '050 123 4567',
      company: 'Tech Corp',
      subject: 'Design & Supervision?',
      message: 'Line 1\nLine 2',
    },
    EMAIL_PLACEHOLDER,
  );
  assert.ok(href.startsWith(`mailto:${EMAIL_PLACEHOLDER}?subject=`));
  assert.ok(href.includes('Design%20%26%20Supervision%3F'));
  assert.ok(href.includes('Line%201%0ALine%202'));
  assert.ok(href.includes('Phone%3A%20050%20123%204567'));
  assert.ok(href.includes('Company%3A%20Tech%20Corp'));
});
