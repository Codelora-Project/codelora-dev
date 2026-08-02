import { formatRupiah } from '@/lib/admin/validation';
import type { FAQRow, ProductRow, SiteSettingsRow, TestimonialRow } from '@/lib/supabase/database.types';
import type { ManagedFAQ, ManagedProduct, ManagedTestimonial, Product, SiteSettings, Testimonial } from '@/types';

export type MediaBucket = 'product-images' | 'testimonial-avatars' | 'brand-assets';

export function isExternalMedia(value: string | null | undefined): boolean {
  return Boolean(value && /^https?:\/\//i.test(value));
}

export function isManagedStoragePath(value: string | null | undefined): value is string {
  return Boolean(value && !isExternalMedia(value) && !value.startsWith('data:'));
}

export function resolveMediaUrl(projectUrl: string, bucket: MediaBucket, value: string | null | undefined): string {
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
    demoUrl: row.demo_url ?? '',
    status: row.status,
    urutan: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    publishedAt: row.published_at ?? undefined,
  };
}

export function productRowToPublic(row: ProductRow, projectUrl: string): Product {
  const { thumbnailPath: _thumbnailPath, status: _status, urutan: _urutan, createdAt: _createdAt, updatedAt: _updatedAt, publishedAt: _publishedAt, ...product } = productRowToManaged(row, projectUrl);
  return product;
}

export function faqRowToManaged(row: FAQRow): ManagedFAQ {
  return {
    id: row.id, pertanyaan: row.question, jawaban: row.answer, kategori: row.category,
    status: row.status, urutan: row.sort_order, createdAt: row.created_at,
    updatedAt: row.updated_at, publishedAt: row.published_at ?? undefined,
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
  const { avatarPath: _avatarPath, status: _status, urutan: _urutan, createdAt: _createdAt, updatedAt: _updatedAt, publishedAt: _publishedAt, ...testimonial } = testimonialRowToManaged(row, projectUrl);
  return testimonial;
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
    siteUrl: row.site_url,
    instagramUrl: row.instagram_url ?? '',
    tiktokUrl: row.tiktok_url ?? '',
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    updatedAt: row.updated_at,
  };
}
