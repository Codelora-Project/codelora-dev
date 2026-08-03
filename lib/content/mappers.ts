import { formatRupiah } from '@/lib/admin/validation';
import { normalizeHttpUrl } from '@/lib/security';
import type { FAQRow, ProductRow, SiteSettingsRow, TestimonialRow } from '@/lib/supabase/database.types';
import type {
  FAQItem,
  ManagedFAQ,
  ManagedProduct,
  ManagedTestimonial,
  Product,
  SiteSettings,
  Testimonial,
} from '@/types';
import { DEFAULT_SITE_CONTENT_CONFIG } from './defaults';

export function normalizeContentConfig(value: unknown): SiteSettings['contentConfig'] {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    return structuredClone(DEFAULT_SITE_CONTENT_CONFIG);
  const raw = value as Partial<SiteSettings['contentConfig']>;
  return {
    ...structuredClone(DEFAULT_SITE_CONTENT_CONFIG),
    ...raw,
    hero: { ...DEFAULT_SITE_CONTENT_CONFIG.hero, ...raw.hero },
    sections: {
      ...DEFAULT_SITE_CONTENT_CONFIG.sections,
      ...raw.sections,
      featured: { ...DEFAULT_SITE_CONTENT_CONFIG.sections.featured, ...raw.sections?.featured },
      calculator: { ...DEFAULT_SITE_CONTENT_CONFIG.sections.calculator, ...raw.sections?.calculator },
      testimonials: { ...DEFAULT_SITE_CONTENT_CONFIG.sections.testimonials, ...raw.sections?.testimonials },
      faq: { ...DEFAULT_SITE_CONTENT_CONFIG.sections.faq, ...raw.sections?.faq },
      about: { ...DEFAULT_SITE_CONTENT_CONFIG.sections.about, ...raw.sections?.about },
      customRequest: {
        ...DEFAULT_SITE_CONTENT_CONFIG.sections.customRequest,
        ...raw.sections?.customRequest,
      },
      b2b: { ...DEFAULT_SITE_CONTENT_CONFIG.sections.b2b, ...raw.sections?.b2b },
      catalog: { ...DEFAULT_SITE_CONTENT_CONFIG.sections.catalog, ...raw.sections?.catalog },
    },
    productProcesses: { ...DEFAULT_SITE_CONTENT_CONFIG.productProcesses, ...raw.productProcesses },
    calculator: { ...DEFAULT_SITE_CONTENT_CONFIG.calculator, ...raw.calculator },
    whatsappTemplates: { ...DEFAULT_SITE_CONTENT_CONFIG.whatsappTemplates, ...raw.whatsappTemplates },
    footer: { ...DEFAULT_SITE_CONTENT_CONFIG.footer, ...raw.footer },
  };
}

export type MediaBucket = 'product-images' | 'testimonial-avatars' | 'brand-assets';

export function isExternalMedia(value: string | null | undefined): boolean {
  return Boolean(value && /^https?:\/\//i.test(value));
}

export function isManagedStoragePath(value: string | null | undefined): value is string {
  return Boolean(value && !isExternalMedia(value) && !value.startsWith('data:'));
}

export function resolveMediaUrl(
  projectUrl: string,
  bucket: MediaBucket,
  value: string | null | undefined,
): string {
  if (!value) return '';
  if (isExternalMedia(value) || value.startsWith('data:')) return value;
  const encodedPath = value.split('/').map(encodeURIComponent).join('/');
  return `${projectUrl.replace(/\/$/, '')}/storage/v1/object/public/${bucket}/${encodedPath}`;
}

export function productRowToManaged(row: ProductRow, projectUrl: string): ManagedProduct {
  return {
    id: row.id,
    slug: row.slug,
    judul: row.title,
    kategori: row.category,
    thumbnail: resolveMediaUrl(projectUrl, 'product-images', row.thumbnail_path),
    thumbnailPath: row.thumbnail_path,
    deskripsi: row.short_description,
    deskripsiLengkap: row.full_description,
    unggulan: row.featured,
    harga_mulai_dari: formatRupiah(row.price_amount),
    harga_number: row.price_amount,
    nego: row.negotiable,
    fitur: row.features,
    estimasi: row.estimate,
    tags: row.tags,
    highlightBadges: row.highlight_badges ?? [],
    demoUrl: row.demo_url ?? '',
    status: row.status,
    urutan: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    publishedAt: row.published_at ?? undefined,
  };
}

export function productRowToPublic(row: ProductRow, projectUrl: string): Product {
  const product = productRowToManaged(row, projectUrl);
  return {
    id: product.id,
    slug: product.slug,
    judul: product.judul,
    kategori: product.kategori,
    thumbnail: product.thumbnail,
    deskripsi: product.deskripsi,
    deskripsiLengkap: product.deskripsiLengkap,
    unggulan: product.unggulan,
    harga_mulai_dari: product.harga_mulai_dari,
    harga_number: product.harga_number,
    nego: product.nego,
    fitur: product.fitur,
    estimasi: product.estimasi,
    tags: product.tags,
    highlightBadges: product.highlightBadges,
    demoUrl: product.demoUrl,
  };
}

export function faqRowToPublic(row: FAQRow): FAQItem {
  return { id: row.id, pertanyaan: row.question, jawaban: row.answer, kategori: row.category };
}

export function faqRowToManaged(row: FAQRow): ManagedFAQ {
  return {
    id: row.id,
    pertanyaan: row.question,
    jawaban: row.answer,
    kategori: row.category,
    status: row.status,
    urutan: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    publishedAt: row.published_at ?? undefined,
  };
}

export function testimonialRowToManaged(row: TestimonialRow, projectUrl: string): ManagedTestimonial {
  return {
    id: row.id,
    nama_pembeli: row.customer_name,
    role: row.customer_role,
    isi_testimoni: row.body,
    rating: row.rating,
    kategori: row.category,
    avatarUrl: resolveMediaUrl(projectUrl, 'testimonial-avatars', row.avatar_path),
    avatarPath: row.avatar_path ?? undefined,
    status: row.status,
    urutan: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    publishedAt: row.published_at ?? undefined,
  };
}

export function testimonialRowToPublic(row: TestimonialRow, projectUrl: string): Testimonial {
  const testimonial = testimonialRowToManaged(row, projectUrl);
  return {
    id: testimonial.id,
    nama_pembeli: testimonial.nama_pembeli,
    role: testimonial.role,
    isi_testimoni: testimonial.isi_testimoni,
    rating: testimonial.rating,
    kategori: testimonial.kategori,
    avatarUrl: testimonial.avatarUrl,
  };
}

export function settingsRowToDomain(row: SiteSettingsRow, projectUrl: string): SiteSettings {
  return {
    namaBisnis: row.business_name,
    tagline: row.tagline,
    logoUrl: resolveMediaUrl(projectUrl, 'brand-assets', row.logo_path),
    logoPath: row.logo_path ?? '',
    footerLogoUrl: resolveMediaUrl(projectUrl, 'brand-assets', row.footer_logo_path),
    footerLogoPath: row.footer_logo_path ?? '',
    faviconUrl: resolveMediaUrl(projectUrl, 'brand-assets', row.favicon_path),
    faviconPath: row.favicon_path ?? '',
    ogImageUrl: resolveMediaUrl(projectUrl, 'brand-assets', row.og_image_path),
    ogImagePath: row.og_image_path ?? '',
    nomorWhatsApp: row.whatsapp_number,
    pesanWhatsAppDefault: row.whatsapp_default_message,
    businessEmail: row.business_email ?? '',
    businessHours: row.business_hours ?? '',
    footerDescription: row.footer_description,
    announcementEnabled: row.announcement_enabled,
    announcementText: row.announcement_text ?? '',
    siteUrl: normalizeHttpUrl(row.site_url) ?? 'https://codelora-dev.com',
    instagramUrl: normalizeHttpUrl(row.instagram_url) ?? '',
    tiktokUrl: normalizeHttpUrl(row.tiktok_url) ?? '',
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    contentConfig: normalizeContentConfig(row.content_config),
    updatedAt: row.updated_at,
  };
}
