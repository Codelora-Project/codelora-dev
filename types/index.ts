export type ProductCategory = 'akademik' | 'kreatif_lainnya';

export type ContentStatus = 'draft' | 'published' | 'archived';

export interface ContentMetadata {
  status: ContentStatus;
  urutan: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface Product {
  id: string;
  slug: string;
  judul: string;
  kategori: ProductCategory;
  thumbnail: string;
  deskripsi: string;
  deskripsiLengkap?: string;
  unggulan: boolean;
  harga_mulai_dari: string;
  harga_number: number;
  nego: boolean;
  fitur: string[];
  estimasi: string;
  tags: string[];
  demoUrl?: string;
}

export interface Testimonial {
  id: string;
  nama_pembeli: string;
  role: string; // e.g. "Mahasiswa Teknik Informatika"
  isi_testimoni: string;
  rating: number;
  kategori: ProductCategory;
  avatarUrl?: string;
}

export interface FAQItem {
  id: string;
  pertanyaan: string;
  jawaban: string;
  kategori: 'akademik' | 'umum';
}

export type ManagedProduct = Product & ContentMetadata & { thumbnailPath: string };
export type ManagedFAQ = FAQItem & ContentMetadata;
export type ManagedTestimonial = Testimonial & ContentMetadata & { avatarPath?: string };

export interface SiteSettings {
  namaBisnis: string;
  tagline: string;
  logoUrl: string;
  logoPath: string;
  footerLogoUrl: string;
  footerLogoPath: string;
  faviconUrl: string;
  faviconPath: string;
  ogImageUrl: string;
  ogImagePath: string;
  nomorWhatsApp: string;
  pesanWhatsAppDefault: string;
  businessEmail: string;
  businessHours: string;
  footerDescription: string;
  announcementEnabled: boolean;
  announcementText: string;
  siteUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface AdminContentSnapshot {
  products: ManagedProduct[];
  faqs: ManagedFAQ[];
  testimonials: ManagedTestimonial[];
  settings: SiteSettings;
}
