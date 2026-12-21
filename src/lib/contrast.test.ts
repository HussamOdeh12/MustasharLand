import test from 'node:test';
import assert from 'node:assert/strict';
import { designTokens } from '../config/theme';
import { getContrastRatio, meetsWcagAA } from './contrast';

test('light theme core tokens meet WCAG AA contrast', () => {
  const { bg, surface, ink, muted, brand, brandInk, onBrand, darkSection } = designTokens.light;

  assert.equal(meetsWcagAA(ink, bg), true, `ink on bg ratio ${getContrastRatio(ink, bg)}`);
  assert.equal(meetsWcagAA(muted, bg), true, `muted on bg ratio ${getContrastRatio(muted, bg)}`);
  assert.equal(meetsWcagAA(muted, surface), true, `muted on surface ratio ${getContrastRatio(muted, surface)}`);
  assert.equal(meetsWcagAA(brandInk, bg), true, `brandInk on bg ratio ${getContrastRatio(brandInk, bg)}`);
  assert.equal(meetsWcagAA(brandInk, surface), true, `brandInk on surface ratio ${getContrastRatio(brandInk, surface)}`);
  assert.equal(meetsWcagAA(onBrand, brand), true, `onBrand on brand ratio ${getContrastRatio(onBrand, brand)}`);
  assert.equal(meetsWcagAA('#F2F5F0', darkSection), true, 'light ink on darkSection');
  assert.equal(meetsWcagAA('#A3AAA4', darkSection), true, 'muted ink on darkSection');
});

test('dark theme core tokens meet WCAG AA contrast', () => {
  const { bg, surface, ink, muted, brand, onBrand, darkSection } = designTokens.dark;

  assert.equal(meetsWcagAA(ink, bg), true, `ink on bg ratio ${getContrastRatio(ink, bg)}`);
  assert.equal(meetsWcagAA(muted, bg), true, `muted on bg ratio ${getContrastRatio(muted, bg)}`);
  assert.equal(meetsWcagAA(muted, surface), true, `muted on surface ratio ${getContrastRatio(muted, surface)}`);
  assert.equal(meetsWcagAA(brand, bg), true, `brand on bg ratio ${getContrastRatio(brand, bg)}`);
  assert.equal(meetsWcagAA(brand, surface), true, `brand on surface ratio ${getContrastRatio(brand, surface)}`);
  assert.equal(meetsWcagAA(onBrand, brand), true, `onBrand on brand ratio ${getContrastRatio(onBrand, brand)}`);
  assert.equal(meetsWcagAA(ink, darkSection), true, 'ink on darkSection');
});

test('raw brand green #5DE200 is intentionally not AA text on white', () => {
  assert.equal(meetsWcagAA(designTokens.light.brand, designTokens.light.bg), false);
});
