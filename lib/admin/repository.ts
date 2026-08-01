import type {
  AdminContentSnapshot,
  ContentStatus,
  ManagedFAQ,
  ManagedProduct,
  ManagedTestimonial,
  SiteSettings,
} from '@/types';

export type ContentCollection = 'products' | 'faqs' | 'testimonials';

export interface ContentRepository {
  load(): Promise<AdminContentSnapshot>;
  saveProduct(product: ManagedProduct): Promise<ManagedProduct>;
  saveFAQ(faq: ManagedFAQ): Promise<ManagedFAQ>;
  saveTestimonial(testimonial: ManagedTestimonial): Promise<ManagedTestimonial>;
  saveSettings(settings: SiteSettings): Promise<SiteSettings>;
  setStatus(collection: ContentCollection, id: string, status: ContentStatus): Promise<void>;
  reorder(collection: 'faqs' | 'testimonials', id: string, direction: -1 | 1): Promise<void>;
  reset(): Promise<AdminContentSnapshot>;
}
