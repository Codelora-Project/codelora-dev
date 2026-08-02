import 'server-only';

import { cache } from 'react';
import { connection } from 'next/server';
import { faqsData } from '@/data/faqs';
import { productsData } from '@/data/products';
import { testimonialsData } from '@/data/testimonials';
import { createPublicClient } from '@/lib/supabase/public';
import { getContentSource, getSupabaseEnv } from '@/lib/supabase/env';
import type { FAQItem, Product, SiteSettings, Testimonial } from '@/types';
import { DEFAULT_SITE_SETTINGS } from './defaults';
import { withContentSnapshot } from './fallback';
import { faqRowToPublic, productRowToPublic, settingsRowToDomain, testimonialRowToPublic } from './mappers';
import {
  getSnapshotFAQs,
  getSnapshotProduct,
  getSnapshotProducts,
  getSnapshotSettings,
  getSnapshotTestimonials,
} from './snapshot';

function queryError(label: string, message: string): Error {
  return new Error(`Gagal memuat ${label} dari Supabase: ${message}`);
}

async function getRequestContentSource() {
  const source = getContentSource();
  if (source === 'supabase') await connection();
  return source;
}

export const getPublishedProducts = cache(async (): Promise<Product[]> => {
  if ((await getRequestContentSource()) === 'static') return productsData;
  return withContentSnapshot(
    'produk',
    async () => {
      const { data, error } = await createPublicClient()
        .from('products')
        .select('*')
        .eq('status', 'published')
        .order('sort_order')
        .order('updated_at', { ascending: false });
      if (error) throw queryError('produk', error.message);
      const projectUrl = getSupabaseEnv().url;
      return data.map((row) => productRowToPublic(row, projectUrl));
    },
    getSnapshotProducts,
  );
});

export const getPublishedFAQs = cache(async (): Promise<FAQItem[]> => {
  if ((await getRequestContentSource()) === 'static') return faqsData;
  return withContentSnapshot(
    'FAQ',
    async () => {
      const { data, error } = await createPublicClient()
        .from('faqs')
        .select('*')
        .eq('status', 'published')
        .order('sort_order');
      if (error) throw queryError('FAQ', error.message);
      return data.map(faqRowToPublic);
    },
    getSnapshotFAQs,
  );
});

export const getPublishedTestimonials = cache(async (): Promise<Testimonial[]> => {
  if ((await getRequestContentSource()) === 'static') return testimonialsData;
  return withContentSnapshot(
    'testimoni',
    async () => {
      const { data, error } = await createPublicClient()
        .from('testimonials')
        .select('*')
        .eq('status', 'published')
        .order('sort_order');
      if (error) throw queryError('testimoni', error.message);
      const projectUrl = getSupabaseEnv().url;
      return data.map((row) => testimonialRowToPublic(row, projectUrl));
    },
    getSnapshotTestimonials,
  );
});

export const getPublicSiteSettings = cache(async (): Promise<SiteSettings> => {
  if ((await getRequestContentSource()) === 'static') return { ...DEFAULT_SITE_SETTINGS };
  return withContentSnapshot(
    'pengaturan situs',
    async () => {
      const { data, error } = await createPublicClient()
        .from('site_settings')
        .select('*')
        .eq('singleton_key', 'global')
        .maybeSingle();
      if (error) throw queryError('pengaturan situs', error.message);
      return data ? settingsRowToDomain(data, getSupabaseEnv().url) : { ...DEFAULT_SITE_SETTINGS };
    },
    getSnapshotSettings,
  );
});

export const getPublishedProduct = cache(async (identifier: string): Promise<Product | null> => {
  if ((await getRequestContentSource()) === 'static')
    return productsData.find((item) => item.id === identifier || item.slug === identifier) ?? null;
  return withContentSnapshot(
    'detail produk',
    async () => {
      const query = createPublicClient().from('products').select('*').eq('status', 'published');
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        identifier,
      );
      const { data, error } = await (
        isUuid ? query.eq('id', identifier) : query.eq('slug', identifier)
      ).maybeSingle();
      if (error) throw queryError('produk', error.message);
      return data ? productRowToPublic(data, getSupabaseEnv().url) : null;
    },
    () => getSnapshotProduct(identifier),
  );
});
