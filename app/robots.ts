import type { MetadataRoute } from 'next';
import { getPublicSiteSettings } from '@/lib/content/public-data';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getPublicSiteSettings();
  const baseUrl = settings.siteUrl.replace(/\/$/, '');
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin/' },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
