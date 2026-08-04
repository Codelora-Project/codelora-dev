import { describe, expect, it } from 'vitest';
import { getContentSource } from '@/lib/supabase/env';
import type { ProductRow, SiteSettingsRow } from '@/lib/supabase/database.types';
import {
  isExternalMedia,
  isManagedStoragePath,
  productRowToManaged,
  resolveMediaUrl,
  settingsRowToDomain,
  normalizeContentConfig,
} from './mappers';

const productRow: ProductRow = {
  id: '00000000-0000-4000-8000-000000000001',
  slug: 'produk-uji',
  title: 'Produk untuk pengujian',
  category: 'akademik',
  thumbnail_path: 'user-id/image.webp',
  short_description: 'Deskripsi pendek untuk produk pengujian.',
  full_description: 'Deskripsi lengkap untuk produk pengujian.',
  featured: true,
  price_amount: 125000,
  negotiable: true,
  estimate: '2 hari',
  tags: ['Next.js'],
  features: ['Source code'],
  highlight_badges: ['Badge uji'],
  demo_url: null,
  status: 'published',
  sort_order: 2,
  published_at: '2026-01-01T00:00:00.000Z',
  created_at: '2026-01-01T00:00:00.000Z',
  updated_at: '2026-01-02T00:00:00.000Z',
};

describe('content source', () => {
  it('defaults to static and accepts supabase', () => {
    expect(getContentSource(undefined)).toBe('static');
    expect(getContentSource('supabase')).toBe('supabase');
  });
  it('rejects unknown values', () => expect(() => getContentSource('mock')).toThrow(/tidak valid/));
});

describe('media mapping', () => {
  it('keeps external URLs and resolves Storage paths', () => {
    expect(
      resolveMediaUrl('https://demo.supabase.co', 'product-images', 'https://images.example/a.jpg'),
    ).toBe('https://images.example/a.jpg');
    expect(resolveMediaUrl('https://demo.supabase.co/', 'product-images', 'user id/a.webp')).toBe(
      'https://demo.supabase.co/storage/v1/object/public/product-images/user%20id/a.webp',
    );
  });
  it('distinguishes managed paths from external media', () => {
    expect(isExternalMedia('https://example.com/a.png')).toBe(true);
    expect(isManagedStoragePath('user/a.png')).toBe(true);
    expect(isManagedStoragePath('https://example.com/a.png')).toBe(false);
  });
});

describe('database mappers', () => {
  it('fills missing structured content with safe defaults', () => {
    const content = normalizeContentConfig({ hero: { titlePrefix: 'Custom' } });
    expect(content.hero.titlePrefix).toBe('Custom');
    expect(content.hero.benefits.length).toBeGreaterThan(0);
    expect(content.productProcesses.kreatif_lainnya.length).toBeGreaterThan(0);
    expect(content.productProcesses.layanan_umum.length).toBeGreaterThan(0);
  });
  it('maps product columns and derives formatted price', () => {
    const product = productRowToManaged(productRow, 'https://demo.supabase.co');
    expect(product.judul).toBe(productRow.title);
    expect(product.thumbnailPath).toBe(productRow.thumbnail_path);
    expect(product.thumbnail).toContain('/storage/v1/object/public/product-images/');
    expect(product.harga_number).toBe(125000);
    expect(product.harga_mulai_dari).toContain('125.000');
  });
  it('normalizes nullable settings URLs', () => {
    const row: SiteSettingsRow = {
      singleton_key: 'global',
      business_name: 'Codelora Dev',
      whatsapp_number: '6285111245634',
      whatsapp_default_message: 'Pesan default yang cukup panjang',
      site_url: 'https://codelora.dev',
      instagram_url: null,
      tiktok_url: null,
      seo_title: 'Judul SEO Codelora',
      seo_description: 'Deskripsi SEO Codelora yang cukup panjang untuk pengujian.',
      logo_path: 'admin/logo/logo.webp',
      footer_logo_path: null,
      favicon_path: null,
      og_image_path: null,
      tagline: 'Academic & Edu Tech',
      footer_description: 'Deskripsi Footer yang cukup panjang untuk kebutuhan pengujian mapper.',
      business_email: null,
      business_hours: null,
      announcement_enabled: false,
      announcement_text: null,
      content_config: {},
      updated_at: '2026-01-01T00:00:00.000Z',
    };
    expect(settingsRowToDomain(row, 'https://demo.supabase.co')).toMatchObject({
      instagramUrl: '',
      tiktokUrl: '',
      businessEmail: '',
      businessHours: '',
      announcementText: '',
      logoPath: 'admin/logo/logo.webp',
      logoUrl: 'https://demo.supabase.co/storage/v1/object/public/brand-assets/admin/logo/logo.webp',
    });
    expect(
      settingsRowToDomain(
        { ...row, site_url: 'javascript:alert(1)', instagram_url: 'data:text/html,x' },
        'https://demo.supabase.co',
      ),
    ).toMatchObject({
      siteUrl: 'https://codelora-dev.com',
      instagramUrl: '',
    });
  });
});
