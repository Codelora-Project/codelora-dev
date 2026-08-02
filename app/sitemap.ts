import type { MetadataRoute } from 'next';
import { getPublishedProducts, getPublicSiteSettings } from '@/lib/content/public-data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, settings] = await Promise.all([getPublishedProducts(), getPublicSiteSettings()]);
  const baseUrl = settings.siteUrl.replace(/\/$/, '');
  return [
    { url: baseUrl, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/produk`, changeFrequency: 'daily', priority: 0.9 },
    ...products.map((product) => ({
      url: `${baseUrl}/produk/${product.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      images: product.thumbnail ? [product.thumbnail] : undefined,
    })),
  ];
}
