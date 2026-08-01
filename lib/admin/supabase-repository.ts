import type {
  AdminContentSnapshot,
  ContentStatus,
  ManagedFAQ,
  ManagedProduct,
  ManagedTestimonial,
  SiteSettings,
} from '@/types';
import type { ContentCollection, ContentRepository } from './repository';

const NOT_CONFIGURED =
  'Supabase belum dikonfigurasi. Ikuti docs/supabase-manual-setup.md dan jangan aktifkan CONTENT_SOURCE=supabase sebelum checkpoint disetujui.';

/**
 * Placeholder yang menjaga kontrak data frontend tetap stabil.
 * Implementasi nyata baru diaktifkan setelah pemilik menyelesaikan checkpoint Supabase Development.
 */
export class SupabaseContentRepository implements ContentRepository {
  private unavailable(): never {
    throw new Error(NOT_CONFIGURED);
  }

  async load(): Promise<AdminContentSnapshot> { return this.unavailable(); }
  async saveProduct(_product: ManagedProduct): Promise<ManagedProduct> { return this.unavailable(); }
  async saveFAQ(_faq: ManagedFAQ): Promise<ManagedFAQ> { return this.unavailable(); }
  async saveTestimonial(_testimonial: ManagedTestimonial): Promise<ManagedTestimonial> { return this.unavailable(); }
  async saveSettings(_settings: SiteSettings): Promise<SiteSettings> { return this.unavailable(); }
  async setStatus(_collection: ContentCollection, _id: string, _status: ContentStatus): Promise<void> { return this.unavailable(); }
  async reorder(_collection: 'faqs' | 'testimonials', _id: string, _direction: -1 | 1): Promise<void> { return this.unavailable(); }
  async reset(): Promise<AdminContentSnapshot> { return this.unavailable(); }
}
