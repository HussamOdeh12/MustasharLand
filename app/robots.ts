import type { MetadataRoute } from 'next';
import { siteConfig } from '@/src/config/site';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.baseUrl.replace(/\/+$/, '');
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/design-check', '/ar/design-check'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
