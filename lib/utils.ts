import { Product } from '@/types';

/**
 * Safely resolves the Live Demo URL for a product, falling back to a structured default link.
 */
export function getProductDemoUrl(product: Product): string {
  if (product.demoUrl && product.demoUrl.trim().length > 0) {
    return product.demoUrl.trim();
  }
  return `https://demo.codelora-dev.com/${product.slug}`;
}

/**
 * Safely gets full description or falls back to standard description.
 */
export function getProductFullDescription(product: Product): string {
  return product.deskripsiLengkap?.trim() || product.deskripsi;
}
