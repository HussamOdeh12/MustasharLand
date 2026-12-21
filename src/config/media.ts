/**
 * Media override map.
 * Leave entries undefined to render the built-in original engineering blueprint SVG line-art.
 * When official imagery is added under /public/images/..., map the slot ID here and MediaSlot
 * will automatically display it in place of the blueprint illustration.
 */
export type MediaSlotId =
  | 'hero-blueprint'
  | 'about-blueprint'
  | 'services-blueprint'
  | 'projects-blueprint'
  | 'contact-blueprint';

export const mediaOverrides: Partial<Record<MediaSlotId, { src: string; alt: { en: string; ar: string } }>> = {};
