import { Product } from '@/types';
import { normalizeHttpsUrl } from '@/lib/security';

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

/** Safely resolves the optional Live Demo URL for a product. */
export function getProductDemoUrl(product: Product): string {
  return normalizeHttpsUrl(product.demoUrl) ?? '';
}

/**
 * Safely gets full description or falls back to standard description.
 */
export function getProductFullDescription(product: Product): string {
  return product.deskripsiLengkap?.trim() || product.deskripsi;
}
