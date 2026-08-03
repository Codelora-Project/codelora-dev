'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_SITE_SETTINGS } from '@/lib/content/defaults';
import {
  faqRowToManaged,
  isManagedStoragePath,
  productRowToManaged,
  settingsRowToDomain,
  testimonialRowToManaged,
  type MediaBucket,
} from '@/lib/content/mappers';
import { createClient } from '@/lib/supabase/client';
import type { Database } from '@/lib/supabase/database.types';
import { getSupabaseEnv } from '@/lib/supabase/env';
import type {
  AdminContentSnapshot,
  ContentStatus,
  ManagedFAQ,
  ManagedProduct,
  ManagedTestimonial,
  SiteSettings,
} from '@/types';
import type { BrandAssetChanges, BrandAssetKey, ContentCollection, ContentRepository } from './repository';

const MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

async function hasValidImageSignature(file: File): Promise<boolean> {
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (file.type === 'image/jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (file.type === 'image/png')
    return bytes
      .slice(0, 8)
      .every((byte, index) => byte === [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a][index]);
  if (file.type === 'image/webp') {
    return (
      String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' &&
      String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
    );
  }
  return false;
}

function explainError(error: { code?: string; message: string }): Error {
  if (error.code === '23505') return new Error('Slug sudah digunakan oleh produk lain.');
  if (error.code === '23514') return new Error('Data tidak memenuhi aturan validasi database.');
  if (error.code === '42501')
    return new Error('Sesi tidak memiliki izin administrator. Silakan masuk kembali.');
  return new Error(error.message || 'Operasi Supabase gagal dilakukan.');
}

async function uploadMedia(
  supabase: SupabaseClient<Database>,
  bucket: MediaBucket,
  file: File,
  folder?: string,
): Promise<string> {
  const extension = MIME_EXTENSIONS[file.type];
  if (!extension || file.size > 2 * 1024 * 1024)
    throw new Error('File harus JPG, PNG, atau WebP dengan ukuran maksimal 2 MB.');
  if (!(await hasValidImageSignature(file)))
    throw new Error('Isi file tidak sesuai dengan format gambar yang dipilih.');
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;
  if (claimsError || !userId) throw new Error('Sesi admin telah berakhir. Silakan masuk kembali.');
  const path = `${userId}/${folder ? `${folder}/` : ''}${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, file, { cacheControl: '3600', contentType: file.type, upsert: false });
  if (error) throw new Error(`Gagal mengunggah gambar: ${error.message}`);
  return path;
}

async function removeManagedMedia(supabase: SupabaseClient<Database>, bucket: MediaBucket, path?: string) {
  if (isManagedStoragePath(path)) await supabase.storage.from(bucket).remove([path]);
}

export class SupabaseContentRepository implements ContentRepository {
  private readonly supabase = createClient();
  private readonly projectUrl = getSupabaseEnv().url;

  async load(): Promise<AdminContentSnapshot> {
    const [productsResult, faqsResult, testimonialsResult, settingsResult] = await Promise.all([
      this.supabase
        .from('products')
        .select('*')
        .order('sort_order')
        .order('updated_at', { ascending: false }),
      this.supabase.from('faqs').select('*').order('sort_order'),
      this.supabase.from('testimonials').select('*').order('sort_order'),
      this.supabase.from('site_settings').select('*').eq('singleton_key', 'global').maybeSingle(),
    ]);
    const firstError =
      productsResult.error ?? faqsResult.error ?? testimonialsResult.error ?? settingsResult.error;
    if (firstError) throw explainError(firstError);
    return {
      products: (productsResult.data ?? []).map((row) => productRowToManaged(row, this.projectUrl)),
      faqs: (faqsResult.data ?? []).map(faqRowToManaged),
      testimonials: (testimonialsResult.data ?? []).map((row) =>
        testimonialRowToManaged(row, this.projectUrl),
      ),
      settings: settingsResult.data
        ? settingsRowToDomain(settingsResult.data, this.projectUrl)
        : { ...DEFAULT_SITE_SETTINGS },
    };
  }

  async saveProduct(product: ManagedProduct, thumbnailFile?: File): Promise<ManagedProduct> {
    const oldPath = product.thumbnailPath;
    let nextPath = product.thumbnailPath || product.thumbnail;
    if (thumbnailFile) nextPath = await uploadMedia(this.supabase, 'product-images', thumbnailFile);
    if (!nextPath || nextPath.startsWith('data:'))
      throw new Error('Pilih file thumbnail atau masukkan URL gambar yang valid.');
    const payload: Database['public']['Tables']['products']['Insert'] = {
      id: product.id,
      slug: product.slug,
      title: product.judul,
      category: product.kategori,
      thumbnail_path: nextPath,
      short_description: product.deskripsi,
      full_description: product.deskripsiLengkap ?? product.deskripsi,
      featured: product.unggulan,
      price_amount: product.harga_number,
      negotiable: product.nego,
      estimate: product.estimasi,
      tags: product.tags,
      features: product.fitur,
      highlight_badges: product.highlightBadges,
      demo_url: product.demoUrl || null,
      status: product.status,
      sort_order: product.urutan,
      published_at:
        product.status === 'published'
          ? (product.publishedAt ?? new Date().toISOString())
          : (product.publishedAt ?? null),
    };
    const { data, error } = await this.supabase
      .from('products')
      .upsert(payload, { onConflict: 'id' })
      .select()
      .single();
    if (error) {
      if (thumbnailFile) await removeManagedMedia(this.supabase, 'product-images', nextPath);
      throw explainError(error);
    }
    if (oldPath !== nextPath) await removeManagedMedia(this.supabase, 'product-images', oldPath);
    return productRowToManaged(data, this.projectUrl);
  }

  async saveFAQ(faq: ManagedFAQ): Promise<ManagedFAQ> {
    const payload: Database['public']['Tables']['faqs']['Insert'] = {
      id: faq.id,
      question: faq.pertanyaan,
      answer: faq.jawaban,
      category: faq.kategori,
      status: faq.status,
      sort_order: faq.urutan,
      published_at:
        faq.status === 'published'
          ? (faq.publishedAt ?? new Date().toISOString())
          : (faq.publishedAt ?? null),
    };
    const { data, error } = await this.supabase
      .from('faqs')
      .upsert(payload, { onConflict: 'id' })
      .select()
      .single();
    if (error) throw explainError(error);
    return faqRowToManaged(data);
  }

  async saveTestimonial(testimonial: ManagedTestimonial, avatarFile?: File): Promise<ManagedTestimonial> {
    const oldPath = testimonial.avatarPath;
    let nextPath = testimonial.avatarPath || testimonial.avatarUrl || null;
    if (avatarFile) nextPath = await uploadMedia(this.supabase, 'testimonial-avatars', avatarFile);
    if (nextPath?.startsWith('data:'))
      throw new Error('Pilih file avatar atau masukkan URL gambar yang valid.');
    const payload: Database['public']['Tables']['testimonials']['Insert'] = {
      id: testimonial.id,
      customer_name: testimonial.nama_pembeli,
      customer_role: testimonial.role,
      body: testimonial.isi_testimoni,
      rating: testimonial.rating,
      category: testimonial.kategori,
      avatar_path: nextPath || null,
      status: testimonial.status,
      sort_order: testimonial.urutan,
      published_at:
        testimonial.status === 'published'
          ? (testimonial.publishedAt ?? new Date().toISOString())
          : (testimonial.publishedAt ?? null),
    };
    const { data, error } = await this.supabase
      .from('testimonials')
      .upsert(payload, { onConflict: 'id' })
      .select()
      .single();
    if (error) {
      if (avatarFile && nextPath) await removeManagedMedia(this.supabase, 'testimonial-avatars', nextPath);
      throw explainError(error);
    }
    if (oldPath !== nextPath) await removeManagedMedia(this.supabase, 'testimonial-avatars', oldPath);
    return testimonialRowToManaged(data, this.projectUrl);
  }

  async saveSettings(settings: SiteSettings, assetChanges: BrandAssetChanges = {}): Promise<SiteSettings> {
    const oldPaths: Record<BrandAssetKey, string> = {
      logo: settings.logoPath,
      footerLogo: settings.footerLogoPath,
      favicon: settings.faviconPath,
      ogImage: settings.ogImagePath,
    };
    const nextPaths: Record<BrandAssetKey, string | null> = {
      logo: settings.logoPath || null,
      footerLogo: settings.footerLogoPath || null,
      favicon: settings.faviconPath || null,
      ogImage: settings.ogImagePath || null,
    };
    const uploadedPaths: string[] = [];
    const keys = Object.keys(assetChanges) as BrandAssetKey[];

    try {
      for (const key of keys) {
        const change = assetChanges[key];
        if (change instanceof File) {
          const uploadedPath = await uploadMedia(this.supabase, 'brand-assets', change, key);
          nextPaths[key] = uploadedPath;
          uploadedPaths.push(uploadedPath);
        } else if (change === null) {
          nextPaths[key] = null;
        }
      }
    } catch (cause) {
      await Promise.all(uploadedPaths.map((path) => removeManagedMedia(this.supabase, 'brand-assets', path)));
      throw cause;
    }

    const payload: Database['public']['Tables']['site_settings']['Insert'] = {
      singleton_key: 'global',
      business_name: settings.namaBisnis,
      tagline: settings.tagline,
      logo_path: nextPaths.logo,
      footer_logo_path: nextPaths.footerLogo,
      favicon_path: nextPaths.favicon,
      og_image_path: nextPaths.ogImage,
      whatsapp_number: settings.nomorWhatsApp,
      whatsapp_default_message: settings.pesanWhatsAppDefault,
      business_email: settings.businessEmail || null,
      business_hours: settings.businessHours || null,
      footer_description: settings.footerDescription,
      announcement_enabled: settings.announcementEnabled,
      announcement_text: settings.announcementText || null,
      site_url: settings.siteUrl,
      instagram_url: settings.instagramUrl || null,
      tiktok_url: settings.tiktokUrl || null,
      seo_title: settings.seoTitle,
      seo_description: settings.seoDescription,
      content_config:
        settings.contentConfig as unknown as Database['public']['Tables']['site_settings']['Insert']['content_config'],
    };
    const { data, error } = await this.supabase
      .from('site_settings')
      .upsert(payload, { onConflict: 'singleton_key' })
      .select()
      .single();
    if (error) {
      await Promise.all(uploadedPaths.map((path) => removeManagedMedia(this.supabase, 'brand-assets', path)));
      throw explainError(error);
    }

    await Promise.all(
      keys.map(async (key) => {
        const oldPath = oldPaths[key];
        if (oldPath && oldPath !== nextPaths[key])
          await removeManagedMedia(this.supabase, 'brand-assets', oldPath);
      }),
    );
    return settingsRowToDomain(data, this.projectUrl);
  }

  async setStatus(collection: ContentCollection, id: string, status: ContentStatus): Promise<void> {
    const publishedAt = status === 'published' ? new Date().toISOString() : undefined;
    const values = publishedAt ? { status, published_at: publishedAt } : { status };
    const { data, error } = await this.supabase
      .from(collection)
      .update(values)
      .eq('id', id)
      .select('id')
      .maybeSingle();
    if (error) throw explainError(error);
    if (!data) throw new Error('Konten tidak ditemukan atau tidak dapat diperbarui.');
  }

  async reorder(collection: 'faqs' | 'testimonials', id: string, direction: -1 | 1): Promise<void> {
    const { data, error } = await this.supabase.rpc('swap_content_order', {
      target_collection: collection,
      target_id: id,
      target_direction: direction,
    });
    if (error) throw explainError(error);
    if (!data) throw new Error('Urutan tidak berubah karena item tetangga tidak ditemukan.');
  }
}
