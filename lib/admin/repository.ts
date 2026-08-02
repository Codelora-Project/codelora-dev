import type {
  AdminContentSnapshot,
  ContentStatus,
  ManagedFAQ,
  ManagedProduct,
  ManagedTestimonial,
  SiteSettings,
} from '@/types';

export type ContentCollection = 'products' | 'faqs' | 'testimonials';
export type BrandAssetKey = 'logo' | 'footerLogo' | 'favicon' | 'ogImage';
export type BrandAssetChanges = Partial<Record<BrandAssetKey, File | null>>;

export interface ContentRepository {
  load(): Promise<AdminContentSnapshot>;
  saveProduct(product: ManagedProduct, thumbnailFile?: File): Promise<ManagedProduct>;
  saveFAQ(faq: ManagedFAQ): Promise<ManagedFAQ>;
  saveTestimonial(testimonial: ManagedTestimonial, avatarFile?: File): Promise<ManagedTestimonial>;
  saveSettings(settings: SiteSettings, assetChanges?: BrandAssetChanges): Promise<SiteSettings>;
  setStatus(collection: ContentCollection, id: string, status: ContentStatus): Promise<void>;
  reorder(collection: 'faqs' | 'testimonials', id: string, direction: -1 | 1): Promise<void>;
}
