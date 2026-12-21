import type { MetadataRoute } from 'next';
import { siteConfig, navRoutes } from '@/src/config/site';
import { buildLocalePath } from '@/src/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.baseUrl.replace(/\/+$/, '');
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const route of navRoutes) {
    const enUrl = `${baseUrl}${buildLocalePath('en', route.href)}`;
    const arUrl = `${baseUrl}${buildLocalePath('ar', route.href)}`;

    entries.push({
      url: enUrl,
      lastModified: now,
      alternates: {
        languages: {
          en: enUrl,
          ar: arUrl,
        },
      },
    });

    entries.push({
      url: arUrl,
      lastModified: now,
      alternates: {
        languages: {
          en: enUrl,
          ar: arUrl,
        },
      },
    });
  }

  return entries;
}
