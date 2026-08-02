import contentSnapshotJson from '@/data/content-snapshot.json';
import { faqsData } from '@/data/faqs';
import { productsData } from '@/data/products';
import { testimonialsData } from '@/data/testimonials';
import type { FAQItem, Product, SiteSettings, Testimonial } from '@/types';
import { DEFAULT_SITE_SETTINGS } from './defaults';

interface ContentSnapshot {
  version: 1;
  capturedAt: string | null;
  products: Product[];
  faqs: FAQItem[];
  testimonials: Testimonial[];
  settings: SiteSettings | null;
}

const contentSnapshot = contentSnapshotJson as ContentSnapshot;
const hasCapturedSnapshot = Boolean(contentSnapshot.capturedAt);

export function getSnapshotProducts(): Product[] {
  return hasCapturedSnapshot ? contentSnapshot.products : productsData;
}

export function getSnapshotFAQs(): FAQItem[] {
  return hasCapturedSnapshot ? contentSnapshot.faqs : faqsData;
}

export function getSnapshotTestimonials(): Testimonial[] {
  return hasCapturedSnapshot ? contentSnapshot.testimonials : testimonialsData;
}

export function getSnapshotSettings(): SiteSettings {
  return hasCapturedSnapshot && contentSnapshot.settings
    ? contentSnapshot.settings
    : { ...DEFAULT_SITE_SETTINGS };
}

export function getSnapshotProduct(identifier: string): Product | null {
  return getSnapshotProducts().find((item) => item.id === identifier || item.slug === identifier) ?? null;
}

export function getSnapshotCapturedAt(): string | null {
  return contentSnapshot.capturedAt;
}
