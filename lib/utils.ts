import { Product } from '@/types';
import { normalizeHttpUrl } from '@/lib/security';

/**
 * Optimizes Unsplash image URLs by injecting WebP format, target width, and quality parameters.
 */
export function getOptimizedImageUrl(url: string, width = 800, height = 500, quality = 80): string {
  if (!url) return '';
  if (url.includes('images.unsplash.com')) {
    const baseUrl = url.split('?')[0];
    return `${baseUrl}?auto=format&fit=crop&w=${width}&h=${height}&q=${quality}`;
  }
  return url;
}

/**
 * Safely resolves the Live Demo URL for a product, falling back to a structured default link.
 */
export function getProductDemoUrl(product: Product): string {
  const configuredUrl = normalizeHttpUrl(product.demoUrl);
  if (configuredUrl) return configuredUrl;
  return `https://demo.codelora-dev.com/${product.slug}`;
}

/**
 * Safely gets full description or falls back to standard description.
 */
export function getProductFullDescription(product: Product): string {
  return product.deskripsiLengkap?.trim() || product.deskripsi;
}
