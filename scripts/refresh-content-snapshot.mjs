import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { getSupabaseScriptEnv, querySupabaseRest } from './supabase-rest.mjs';

const snapshotPath = path.join(process.cwd(), 'data', 'content-snapshot.json');
const mediaDirectory = path.join(process.cwd(), 'public', 'content-snapshot');

function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

function normalizeHttpUrl(value, fallback = '') {
  if (!value) return fallback;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : fallback;
  } catch {
    return fallback;
  }
}

function storageUrl(env, bucket, storagePath) {
  const encodedPath = storagePath.split('/').map(encodeURIComponent).join('/');
  return `${env.url}/storage/v1/object/public/${bucket}/${encodedPath}`;
}

function mediaExtension(contentType, storagePath) {
  const byType = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/gif': '.gif',
    'image/svg+xml': '.svg',
  }[contentType?.split(';')[0].toLowerCase()];
  if (byType) return byType;
  const extension = path.extname(storagePath).toLowerCase();
  return /^\.(jpg|jpeg|png|webp|gif|svg)$/.test(extension) ? extension : '.bin';
}

async function snapshotMedia(env, bucket, value) {
  if (!value || /^https?:\/\//i.test(value) || value.startsWith('data:')) return value ?? '';

  const response = await fetch(storageUrl(env, bucket, value), {
    headers: { apikey: env.publishableKey },
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`Media ${bucket}/${value} mengembalikan HTTP ${response.status}.`);
  }

  const bytes = Buffer.from(await response.arrayBuffer());
  const digest = createHash('sha256').update(`${bucket}/${value}`).digest('hex').slice(0, 20);
  const filename = `${digest}${mediaExtension(response.headers.get('content-type'), value)}`;
  await mkdir(mediaDirectory, { recursive: true });
  await writeFile(path.join(mediaDirectory, filename), bytes);
  return `/content-snapshot/${filename}`;
}

async function buildSnapshot(env) {
  const [products, faqs, testimonials, settingsRows] = await Promise.all([
    querySupabaseRest(
      env,
      'products',
      new URLSearchParams({
        select: '*',
        status: 'eq.published',
        order: 'sort_order.asc,updated_at.desc',
      }),
    ),
    querySupabaseRest(
      env,
      'faqs',
      new URLSearchParams({ select: '*', status: 'eq.published', order: 'sort_order.asc' }),
    ),
    querySupabaseRest(
      env,
      'testimonials',
      new URLSearchParams({ select: '*', status: 'eq.published', order: 'sort_order.asc' }),
    ),
    querySupabaseRest(
      env,
      'site_settings',
      new URLSearchParams({ select: '*', singleton_key: 'eq.global', limit: '1' }),
    ),
  ]);

  const productSnapshots = await Promise.all(
    products.map(async (row) => ({
      id: row.id,
      slug: row.slug,
      judul: row.title,
      kategori: row.category,
      thumbnail: await snapshotMedia(env, 'product-images', row.thumbnail_path),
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
    })),
  );

  const faqSnapshots = faqs.map((row) => ({
    id: row.id,
    pertanyaan: row.question,
    jawaban: row.answer,
    kategori: row.category,
  }));

  const testimonialSnapshots = await Promise.all(
    testimonials.map(async (row) => ({
      id: row.id,
      nama_pembeli: row.customer_name,
      role: row.customer_role,
      isi_testimoni: row.body,
      rating: row.rating,
      kategori: row.category,
      avatarUrl: await snapshotMedia(env, 'testimonial-avatars', row.avatar_path),
    })),
  );

  const row = settingsRows[0];
  const settings = row
    ? {
        namaBisnis: row.business_name,
        tagline: row.tagline,
        logoUrl: await snapshotMedia(env, 'brand-assets', row.logo_path),
        logoPath: row.logo_path ?? '',
        footerLogoUrl: await snapshotMedia(env, 'brand-assets', row.footer_logo_path),
        footerLogoPath: row.footer_logo_path ?? '',
        faviconUrl: await snapshotMedia(env, 'brand-assets', row.favicon_path),
        faviconPath: row.favicon_path ?? '',
        ogImageUrl: await snapshotMedia(env, 'brand-assets', row.og_image_path),
        ogImagePath: row.og_image_path ?? '',
        nomorWhatsApp: row.whatsapp_number,
        pesanWhatsAppDefault: row.whatsapp_default_message,
        businessEmail: row.business_email ?? '',
        businessHours: row.business_hours ?? '',
        footerDescription: row.footer_description,
        announcementEnabled: row.announcement_enabled,
        announcementText: row.announcement_text ?? '',
        siteUrl: normalizeHttpUrl(row.site_url, 'https://codelora-dev.com'),
        instagramUrl: normalizeHttpUrl(row.instagram_url),
        tiktokUrl: normalizeHttpUrl(row.tiktok_url),
        seoTitle: row.seo_title,
        seoDescription: row.seo_description,
        contentConfig: row.content_config ?? {},
        updatedAt: row.updated_at,
      }
    : null;

  return {
    version: 1,
    capturedAt: new Date().toISOString(),
    products: productSnapshots,
    faqs: faqSnapshots,
    testimonials: testimonialSnapshots,
    settings,
  };
}

const env = getSupabaseScriptEnv();
if (!env) {
  console.log('Snapshot tidak diperbarui karena konfigurasi Supabase belum tersedia.');
} else {
  try {
    const snapshot = await buildSnapshot(env);
    await writeFile(snapshotPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
    console.log(
      `Snapshot konten diperbarui: ${snapshot.products.length} produk, ${snapshot.faqs.length} FAQ, ${snapshot.testimonials.length} testimoni.`,
    );
  } catch (error) {
    console.warn('Snapshot lama dipertahankan karena pembaruan dari Supabase gagal.', error);
  }
}
