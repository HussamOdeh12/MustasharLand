import test from 'node:test';
import assert from 'node:assert/strict';
import { coreServices, projectsAndAchievements } from '../content';
import {
  easeOutCubic,
  getCounterDisplayValue,
  getServicePanelVisual,
  getSwipeDelta,
  PREVIEW_PROJECT_SLOTS,
  SHOWCASE_SLIDES,
  stepCyclicIndex,
} from './home';

test('SHOWCASE_SLIDES maps projects 1, 2, 3, and 5 to valid blueprint variants', () => {
  assert.deepEqual(
    SHOWCASE_SLIDES.map((s) => s.projectIndex),
    [0, 1, 2, 4],
  );
  for (const slide of SHOWCASE_SLIDES) {
    assert.ok(projectsAndAchievements[slide.projectIndex], `Missing project index ${slide.projectIndex}`);
  }
  assert.deepEqual(
    SHOWCASE_SLIDES.map((s) => s.variant),
    ['stadium', 'municipal', 'villa', 'network'],
  );
});

test('PREVIEW_PROJECT_SLOTS maps projects 1, 2, and 3', () => {
  assert.deepEqual(
    PREVIEW_PROJECT_SLOTS.map((s) => s.projectIndex),
    [0, 1, 2],
  );
});

test('getServicePanelVisual provides distinct tones across all five core services', () => {
  const tones = new Set(coreServices.map((s) => getServicePanelVisual(s.slug).tone));
  assert.equal(tones.size, 5);
});

test('stepCyclicIndex wraps cleanly in both directions', () => {
  assert.equal(stepCyclicIndex(0, 1, 4), 1);
  assert.equal(stepCyclicIndex(3, 1, 4), 0);
  assert.equal(stepCyclicIndex(0, -1, 4), 3);
  assert.equal(stepCyclicIndex(2, -1, 4), 1);
  assert.equal(stepCyclicIndex(0, 1, 0), 0);
});

test('easeOutCubic and getCounterDisplayValue clamp and reach exact targets', () => {
  assert.equal(easeOutCubic(-0.2), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.5);

  assert.equal(getCounterDisplayValue(30, 0), 0);
  assert.equal(getCounterDisplayValue(30, 1), 30);
  assert.equal(getCounterDisplayValue(100, 1), 100);
  assert.ok(getCounterDisplayValue(100, 0.5) >= 87);
});

test('getSwipeDelta mirrors direction in RTL and respects threshold', () => {
  assert.equal(getSwipeDelta(-20, 48, false), 0);
  assert.equal(getSwipeDelta(-80, 48, false), 1);
  assert.equal(getSwipeDelta(80, 48, false), -1);
  assert.equal(getSwipeDelta(-80, 48, true), -1);
  assert.equal(getSwipeDelta(80, 48, true), 1);
});
