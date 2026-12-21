import type { CoreServiceSlug } from '@/src/content';

export type BlueprintVariant =
  | 'stadium'
  | 'municipal'
  | 'villa'
  | 'network'
  | 'survey'
  | 'landscape';

export type BlueprintTone =
  | 'surface'
  | 'green'
  | 'deep-green'
  | 'charcoal'
  | 'sage'
  | 'mid-green';

export interface ShowcaseSlideConfig {
  projectIndex: number;
  variant: BlueprintVariant;
  tone: BlueprintTone;
}

/**
 * Slides for the Home showcase slider: projects 1, 2, 3, and 5 (indices 0, 1, 2, 4).
 */
export const SHOWCASE_SLIDES: ShowcaseSlideConfig[] = [
  { projectIndex: 0, variant: 'stadium', tone: 'deep-green' },
  { projectIndex: 1, variant: 'municipal', tone: 'charcoal' },
  { projectIndex: 2, variant: 'villa', tone: 'sage' },
  { projectIndex: 4, variant: 'network', tone: 'mid-green' },
];

/**
 * Project preview cards on Home: projects 1, 2, and 3 (indices 0, 1, 2).
 */
export const PREVIEW_PROJECT_SLOTS: ShowcaseSlideConfig[] = [
  { projectIndex: 0, variant: 'stadium', tone: 'deep-green' },
  { projectIndex: 1, variant: 'municipal', tone: 'charcoal' },
  { projectIndex: 2, variant: 'villa', tone: 'sage' },
];

/**
 * Distinct blueprint variant & brand palette tint per expanding service panel.
 */
export function getServicePanelVisual(slug: CoreServiceSlug): {
  variant: BlueprintVariant;
  tone: BlueprintTone;
} {
  switch (slug) {
    case 'design':
      return { variant: 'stadium', tone: 'green' };
    case 'supervision':
      return { variant: 'survey', tone: 'deep-green' };
    case 'management':
      return { variant: 'municipal', tone: 'charcoal' };
    case 'landscape':
      return { variant: 'landscape', tone: 'sage' };
    case 'urban':
      return { variant: 'network', tone: 'mid-green' };
  }
}

/**
 * Safe cyclic index navigation for sliders, tabs, and keyboard arrows.
 */
export function stepCyclicIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

/**
 * Ease-out cubic curve (matches 1.4s smooth deceleration for key figure counters).
 */
export function easeOutCubic(progress: number): number {
  const t = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Returns the animated integer display value for a key figure counter.
 */
export function getCounterDisplayValue(target: number, progress: number): number {
  const eased = easeOutCubic(progress);
  return Math.round(target * eased);
}

/**
 * Computes swipe direction delta given horizontal drag distance and locale direction.
 * Returns +1 (next), -1 (previous), or 0 (below threshold).
 */
export function getSwipeDelta(
  dx: number,
  threshold: number = 48,
  isRtl: boolean = false,
): -1 | 0 | 1 {
  if (Math.abs(dx) < threshold) return 0;
  const moveForward = dx < 0;
  if (isRtl) return moveForward ? -1 : 1;
  return moveForward ? 1 : -1;
}
