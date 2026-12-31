// app/sitemap.ts
import type { MetadataRoute } from 'next';
import { SITE_URL } from './shared/_constants/routes';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: '2026-12-31', priority: 1.0 },
    { url: `${SITE_URL}/home/`, lastModified: '2026-12-31', priority: 0.9 },
    { url: `${SITE_URL}/upload/`, lastModified: '2026-12-31', priority: 0.9 }
    // Add each dedicated tool page here once created:
    // { url: `${baseUrl}/image-to-pdf/`, lastModified: '2026-12-31', priority: 0.9 },
  ];
}