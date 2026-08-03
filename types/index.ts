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
  highlightBadges: string[];
  demoUrl?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface CalculatorService {
  id: string;
  name: string;
  basePrice: number;
  productId?: string;
}

export interface CalculatorDeadline {
  id: string;
  label: string;
  multiplier: number;
}

export interface BusinessStat {
  value: string;
  label: string;
}

export interface ContentLink {
  label: string;
  href: string;
}

export interface TechStackItem {
  name: string;
  category: string;
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export interface SiteContentConfig {
  hero: {
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    description: string;
    benefits: Array<{ title: string; subtitle: string }>;
    primaryCta: string;
    secondaryCta: string;
    secondaryNote: string;
  };
  sections: {
    featured: SectionCopy;
    calculator: SectionCopy & { highlights: string[] };
    testimonials: SectionCopy;
    faq: SectionCopy;
    about: SectionCopy & { paragraphs: string[]; highlights: string[]; quote: string };
    customRequest: SectionCopy & {
      highlights: string[];
      ctaTitle: string;
      ctaDescription: string;
      ctaLabel: string;
    };
    b2b: SectionCopy & { ctaLabel: string };
    catalog: SectionCopy;
  };
  productProcesses: {
    akademik: ProcessStep[];
    kreatif_lainnya: ProcessStep[];
  };
  calculator: {
    services: CalculatorService[];
    deadlines: CalculatorDeadline[];
    addonLabel: string;
    addonPrice: number;
    negotiableLabel: string;
    disclaimer: string;
  };
  stats: BusinessStat[];
  whatsappTemplates: {
    general: string;
    product: string;
    liveDemo: string;
    customRequest: string;
    calculator: string;
    b2b: string;
  };
  footer: {
    statusText: string;
    primaryLinks: ContentLink[];
    creativeLinks: ContentLink[];
    contactText: string;
    contactCta: string;
    copyrightSuffix: string;
    highlights: string[];
  };
  techStacks: TechStackItem[];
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
  contentConfig: SiteContentConfig;
  updatedAt: string;
}

export interface AdminContentSnapshot {
  products: ManagedProduct[];
  faqs: ManagedFAQ[];
  testimonials: ManagedTestimonial[];
  settings: SiteSettings;
}
