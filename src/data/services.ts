/**
 * Re-exports the five official core consultancy services from src/content.ts
 * so src/content.ts remains the single source of truth.
 */
export {
  coreServices,
  additionalCapabilities,
  type CoreServiceItem,
  type CoreServiceSlug,
  type AdditionalCapabilityItem,
} from '@/src/content';
