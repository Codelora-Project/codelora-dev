import type { FAQItem, Product, SiteSettings, Testimonial } from '@/types';

export type ValidationErrors = Record<string, string>;

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function deriveProductSlug(title: string, currentSlug: string, slugTouched: boolean): string {
  return slugTouched ? currentSlug : slugify(title);
}

export function getNextSortOrder(items: Array<{ urutan: number }>): number {
  return Math.max(0, ...items.map((item) => item.urutan)) + 1;
}

function isValidHttpUrl(value: string): boolean {
  if (!value) return true;

  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function isValidHttpsUrl(value: string): boolean {
  if (!value) return true;

  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateProduct(product: Product, existingSlugs: string[] = []): ValidationErrors {
  const errors: ValidationErrors = {};

  if (product.judul.trim().length < 5) {
    errors.judul = 'Judul minimal 5 karakter.';
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.slug)) {
    errors.slug = 'Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.';
  } else if (existingSlugs.includes(product.slug)) {
    errors.slug = 'Slug sudah digunakan produk lain.';
  }
  if (product.deskripsi.trim().length < 20) {
    errors.deskripsi = 'Deskripsi pendek minimal 20 karakter.';
  }
  if ((product.deskripsiLengkap ?? '').trim().length < 20) {
    errors.deskripsiLengkap = 'Deskripsi lengkap minimal 20 karakter.';
  }
  if (!Number.isInteger(product.harga_number) || product.harga_number < 0) {
    errors.harga_number = 'Harga harus berupa angka rupiah yang valid.';
  }
  if (!product.estimasi.trim()) {
    errors.estimasi = 'Estimasi wajib diisi.';
  }
  if (!product.thumbnail.trim()) {
    errors.thumbnail = 'Thumbnail wajib diisi.';
  } else if (
    !isValidHttpUrl(product.thumbnail) &&
    !product.thumbnail.startsWith('data:image/') &&
    !product.thumbnail.startsWith('blob:')
  ) {
    errors.thumbnail = 'Gunakan URL gambar valid atau pilih file gambar.';
  }
  if (!isValidHttpsUrl(product.demoUrl ?? '')) {
    errors.demoUrl = 'Gunakan URL demo HTTPS yang valid.';
  }
  if (product.fitur.filter(Boolean).length === 0) {
    errors.fitur = 'Tambahkan minimal satu fitur.';
  }
  if (product.highlightBadges.length > 5) {
    errors.highlightBadges = 'Maksimal 5 badge tambahan.';
  } else if (product.highlightBadges.some((badge) => badge.length > 40)) {
    errors.highlightBadges = 'Setiap badge maksimal 40 karakter.';
  }

  return errors;
}

export function validateFAQ(faq: FAQItem): ValidationErrors {
  const errors: ValidationErrors = {};
  if (faq.pertanyaan.trim().length < 10) errors.pertanyaan = 'Pertanyaan minimal 10 karakter.';
  if (faq.jawaban.trim().length < 20) errors.jawaban = 'Jawaban minimal 20 karakter.';
  return errors;
}

export function validateTestimonial(testimonial: Testimonial): ValidationErrors {
  const errors: ValidationErrors = {};
  if (testimonial.nama_pembeli.trim().length < 2) errors.nama_pembeli = 'Nama wajib diisi.';
  if (testimonial.role.trim().length < 2) errors.role = 'Role atau keterangan wajib diisi.';
  if (testimonial.isi_testimoni.trim().length < 20) errors.isi_testimoni = 'Testimoni minimal 20 karakter.';
  if (testimonial.rating < 1 || testimonial.rating > 5) errors.rating = 'Rating harus antara 1 sampai 5.';
  if (
    testimonial.avatarUrl &&
    !isValidHttpUrl(testimonial.avatarUrl) &&
    !testimonial.avatarUrl.startsWith('data:image/') &&
    !testimonial.avatarUrl.startsWith('blob:')
  ) {
    errors.avatarUrl = 'URL avatar tidak valid.';
  }
  return errors;
}

export function validateSettings(settings: SiteSettings): ValidationErrors {
  const errors: ValidationErrors = {};
  if (settings.namaBisnis.trim().length < 2) errors.namaBisnis = 'Nama bisnis wajib diisi.';
  if (settings.tagline.trim().length > 80) errors.tagline = 'Tagline maksimal 80 karakter.';
  if (!/^\d{8,15}$/.test(settings.nomorWhatsApp)) {
    errors.nomorWhatsApp = 'Gunakan nomor internasional tanpa +, spasi, atau tanda hubung.';
  }
  if (!isValidHttpUrl(settings.siteUrl)) errors.siteUrl = 'URL website tidak valid.';
  if (!isValidHttpUrl(settings.instagramUrl)) errors.instagramUrl = 'URL Instagram tidak valid.';
  if (!isValidHttpUrl(settings.tiktokUrl)) errors.tiktokUrl = 'URL TikTok tidak valid.';
  if (settings.businessEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.businessEmail)) {
    errors.businessEmail = 'Alamat email tidak valid.';
  }
  const footerLength = settings.footerDescription.trim().length;
  if (footerLength < 30 || footerLength > 300)
    errors.footerDescription = 'Deskripsi Footer harus 30–300 karakter.';
  if (settings.businessHours.trim().length > 120)
    errors.businessHours = 'Jam operasional maksimal 120 karakter.';
  const announcementLength = settings.announcementText.trim().length;
  if (settings.announcementEnabled && (announcementLength < 5 || announcementLength > 160)) {
    errors.announcementText = 'Pengumuman aktif harus berisi 5–160 karakter.';
  }
  if (settings.seoTitle.trim().length < 10) errors.seoTitle = 'Judul SEO minimal 10 karakter.';
  if (settings.seoDescription.trim().length < 30)
    errors.seoDescription = 'Deskripsi SEO minimal 30 karakter.';
  return errors;
}

export function validateImageFile(file: File): string | null {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) return 'Gunakan gambar JPG, PNG, atau WebP.';
  if (file.size > 2 * 1024 * 1024) return 'Ukuran gambar maksimal 2 MB.';
  return null;
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}
