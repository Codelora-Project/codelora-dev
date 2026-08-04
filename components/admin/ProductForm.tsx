'use client';

/* Admin-only local/blob previews intentionally bypass the public image optimizer. */
/* eslint-disable @next/next/no-img-element */

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Archive, ArrowLeft, Eye, ImagePlus, Save, Send, X } from 'lucide-react';
import { useAdminData } from './AdminDataProvider';
import {
  deriveProductSlug,
  formatRupiah,
  slugify,
  validateImageFile,
  validateProduct,
  type ValidationErrors,
} from '@/lib/admin/validation';
import type { ContentStatus, ManagedProduct, ProductCategory } from '@/types';
import { PRODUCT_CATEGORY_OPTIONS } from '@/lib/product-categories';

const inputClass =
  'mt-2 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-100';

function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1.5 text-xs font-semibold text-red-600">{message}</p> : null;
}

function createEmptyProduct(order: number): ManagedProduct {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    slug: '',
    judul: '',
    kategori: 'akademik',
    thumbnail: '',
    thumbnailPath: '',
    deskripsi: '',
    deskripsiLengkap: '',
    unggulan: false,
    harga_mulai_dari: formatRupiah(0),
    harga_number: 0,
    nego: true,
    estimasi: '',
    tags: [],
    highlightBadges: [],
    demoUrl: '',
    fitur: [''],
    status: 'draft',
    urutan: order,
    createdAt: now,
    updatedAt: now,
  };
}

export default function ProductForm({
  product,
  initialOrder = 1,
}: {
  product?: ManagedProduct;
  initialOrder?: number;
}) {
  const router = useRouter();
  const { snapshot, saveProduct, setStatus, notify } = useAdminData();
  const [form, setForm] = useState<ManagedProduct>(() => product ?? createEmptyProduct(initialOrder));
  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | undefined>();
  const [tagsText, setTagsText] = useState(form.tags.join(', '));
  const [featuresText, setFeaturesText] = useState(form.fitur.join('\n'));
  const [badgesText, setBadgesText] = useState(form.highlightBadges.join('\n'));
  const [demoEnabled, setDemoEnabled] = useState(Boolean(form.demoUrl?.trim()));

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  useEffect(() => {
    const previewUrl = form.thumbnail;
    return () => {
      if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    };
  }, [form.thumbnail]);

  const otherSlugs = useMemo(
    () => snapshot?.products.filter((item) => item.id !== form.id).map((item) => item.slug) ?? [],
    [form.id, snapshot?.products],
  );

  const update = <K extends keyof ManagedProduct>(key: K, value: ManagedProduct[K]) => {
    setDirty(true);
    setForm((current) => ({ ...current, [key]: value }));
  };

  const updateTitle = (title: string) => {
    setDirty(true);
    setForm((current) => ({
      ...current,
      judul: title,
      slug: deriveProductSlug(title, current.slug, slugTouched),
    }));
  };

  const readImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const error = validateImageFile(file);
    if (error) {
      setErrors((current) => ({ ...current, thumbnail: error }));
      return;
    }
    setThumbnailFile(file);
    update('thumbnail', URL.createObjectURL(file));
    setErrors((current) => ({ ...current, thumbnail: '' }));
    notify('Gambar siap diunggah saat produk disimpan.', 'info');
  };

  const persist = async (status: ContentStatus) => {
    const candidate: ManagedProduct = {
      ...form,
      demoUrl: demoEnabled ? (form.demoUrl?.trim() ?? '') : '',
      harga_mulai_dari: formatRupiah(form.harga_number),
      tags: tagsText
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean),
      fitur: featuresText
        .split('\n')
        .map((value) => value.trim())
        .filter(Boolean),
      highlightBadges: [
        ...new Set(
          badgesText
            .split('\n')
            .map((value) => value.trim())
            .filter(Boolean),
        ),
      ],
      status,
      publishedAt: status === 'published' ? new Date().toISOString() : form.publishedAt,
    };
    const nextErrors = validateProduct(candidate, otherSlugs);
    if (demoEnabled && !candidate.demoUrl) {
      nextErrors.demoUrl = 'Masukkan URL demo saat Live Demo diaktifkan.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      notify('Periksa kembali kolom yang ditandai.', 'error');
      return;
    }

    setPending(true);
    try {
      const saved = await saveProduct(candidate, thumbnailFile);
      if (!saved) return;
      setDirty(false);
      router.push('/admin/produk');
    } finally {
      setPending(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void persist('draft');
  };

  const archive = async () => {
    if (!product || !window.confirm('Arsipkan produk ini? Produk dapat dipulihkan dari menu Arsip.')) return;
    const archived = await setStatus('products', product.id, 'archived');
    if (!archived) return;
    setDirty(false);
    router.push('/admin/produk');
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <Link
          href="/admin/produk"
          className="inline-flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-zinc-950"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke produk
        </Link>
        <div className="flex flex-wrap gap-2">
          {product && (
            <Link
              href={`/admin/preview/produk/${product.id}`}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-bold text-zinc-700 hover:bg-zinc-50"
            >
              <Eye className="h-4 w-4" /> Preview
            </Link>
          )}
          {product && product.status !== 'archived' && (
            <button
              type="button"
              onClick={() => void archive()}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-bold text-zinc-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <Archive className="h-4 w-4" /> Arsipkan
            </button>
          )}
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-black text-amber-900 hover:bg-amber-100 disabled:opacity-50"
          >
            <Save className="h-4 w-4" /> Simpan Draft
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => void persist('published')}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-black text-white hover:bg-zinc-800 disabled:opacity-50"
          >
            <Send className="h-4 w-4" /> Publish
          </button>
        </div>
      </div>

      {dirty && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          Ada perubahan yang belum disimpan.
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-5 text-base font-black text-zinc-950">Informasi utama</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-bold text-zinc-800 sm:col-span-2">
                Judul produk
                <input
                  value={form.judul}
                  onChange={(event) => updateTitle(event.target.value)}
                  className={inputClass}
                  placeholder="Contoh: Mentoring Koding 1-on-1"
                />
                <FieldError message={errors.judul} />
              </label>
              <label className="block text-sm font-bold text-zinc-800">
                Slug URL
                <input
                  value={form.slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    update('slug', slugify(event.target.value));
                  }}
                  className={inputClass}
                  placeholder="mentoring-koding"
                />
                <FieldError message={errors.slug} />
              </label>
              <label className="block text-sm font-bold text-zinc-800">
                Kategori
                <select
                  value={form.kategori}
                  onChange={(event) => update('kategori', event.target.value as ProductCategory)}
                  className={inputClass}
                >
                  {PRODUCT_CATEGORY_OPTIONS.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-bold text-zinc-800 sm:col-span-2">
                Deskripsi pendek
                <textarea
                  rows={3}
                  value={form.deskripsi}
                  onChange={(event) => update('deskripsi', event.target.value)}
                  className={inputClass}
                />
                <FieldError message={errors.deskripsi} />
              </label>
              <label className="block text-sm font-bold text-zinc-800 sm:col-span-2">
                Deskripsi lengkap
                <textarea
                  rows={6}
                  value={form.deskripsiLengkap}
                  onChange={(event) => update('deskripsiLengkap', event.target.value)}
                  className={inputClass}
                />
                <FieldError message={errors.deskripsiLengkap} />
              </label>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-5 text-base font-black text-zinc-950">Harga dan layanan</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-bold text-zinc-800">
                Harga mulai dari
                <input
                  type="number"
                  min="0"
                  step="1000"
                  value={form.harga_number}
                  onChange={(event) => update('harga_number', Number(event.target.value))}
                  className={inputClass}
                />
                <span className="mt-1.5 block text-xs font-medium text-zinc-500">
                  Preview: {formatRupiah(form.harga_number || 0)}
                </span>
                <FieldError message={errors.harga_number} />
              </label>
              <label className="block text-sm font-bold text-zinc-800">
                Estimasi pengerjaan
                <input
                  value={form.estimasi}
                  onChange={(event) => update('estimasi', event.target.value)}
                  className={inputClass}
                  placeholder="1 - 2 Hari"
                />
                <FieldError message={errors.estimasi} />
              </label>
              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 rounded-xl border border-zinc-200 p-3">
                  <input
                    type="checkbox"
                    checked={demoEnabled}
                    onChange={(event) => {
                      const enabled = event.target.checked;
                      setDemoEnabled(enabled);
                      setDirty(true);
                      if (!enabled) {
                        update('demoUrl', '');
                        setErrors((current) => ({ ...current, demoUrl: '' }));
                      }
                    }}
                    className="mt-0.5 h-4 w-4 accent-amber-500"
                  />
                  <span>
                    <span className="block text-sm font-bold text-zinc-800">Tampilkan Live Demo</span>
                    <span className="text-xs text-zinc-500">
                      Aktifkan tombol dan preview demo pada kartu produk.
                    </span>
                  </span>
                </label>

                {demoEnabled && (
                  <label className="mt-3 block text-sm font-bold text-zinc-800">
                    URL demo
                    <input
                      type="url"
                      value={form.demoUrl}
                      onChange={(event) => update('demoUrl', event.target.value)}
                      className={inputClass}
                      placeholder="https://..."
                    />
                    <FieldError message={errors.demoUrl} />
                  </label>
                )}
              </div>
              <label className="block text-sm font-bold text-zinc-800 sm:col-span-2">
                Tags, pisahkan dengan koma
                <input
                  value={tagsText}
                  onChange={(event) => {
                    setDirty(true);
                    setTagsText(event.target.value);
                  }}
                  className={inputClass}
                  placeholder="Next.js, Mentoring, Fullstack"
                />
              </label>
              <label className="block text-sm font-bold text-zinc-800 sm:col-span-2">
                Fitur, satu per baris
                <textarea
                  rows={6}
                  value={featuresText}
                  onChange={(event) => {
                    setDirty(true);
                    setFeaturesText(event.target.value);
                  }}
                  className={inputClass}
                />
                <FieldError message={errors.fitur} />
              </label>
              <label className="block text-sm font-bold text-zinc-800 sm:col-span-2">
                Badge tambahan, satu per baris
                <textarea
                  rows={4}
                  maxLength={220}
                  value={badgesText}
                  onChange={(event) => {
                    setDirty(true);
                    setBadgesText(event.target.value);
                  }}
                  className={inputClass}
                  placeholder={'Garansi Revisi Dosen\nFull Source Code'}
                />
                <span className="mt-1.5 block text-xs font-medium text-zinc-500">
                  Maksimal 5 badge. Kosongkan untuk menyembunyikan badge tambahan.
                </span>
                <FieldError message={errors.highlightBadges} />
              </label>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-base font-black text-zinc-950">Thumbnail</h2>
            <div className="relative aspect-video overflow-hidden rounded-xl border border-dashed border-zinc-300 bg-zinc-50">
              {form.thumbnail ? (
                <img src={form.thumbnail} alt="Preview thumbnail" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full place-items-center text-center text-zinc-400">
                  <div>
                    <ImagePlus className="mx-auto mb-2 h-7 w-7" />
                    <p className="text-xs font-semibold">Belum ada gambar</p>
                  </div>
                </div>
              )}
              {form.thumbnail && (
                <button
                  type="button"
                  onClick={() => {
                    setThumbnailFile(undefined);
                    update('thumbnail', '');
                    update('thumbnailPath', '');
                  }}
                  className="absolute right-2 top-2 rounded-lg bg-zinc-950/80 p-1.5 text-white"
                  aria-label="Hapus gambar"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <label className="mt-3 block cursor-pointer rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-center text-xs font-bold text-zinc-700 hover:bg-zinc-50">
              Pilih JPG, PNG, atau WebP
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={readImage}
                className="sr-only"
              />
            </label>
            <p className="mt-2 text-[11px] leading-relaxed text-zinc-500">
              Maksimal 2 MB. File diunggah ke Supabase Storage saat disimpan.
            </p>
            <FieldError message={errors.thumbnail} />
            <label className="mt-4 block text-xs font-bold text-zinc-700">
              Atau URL gambar
              <input
                value={form.thumbnail.startsWith('blob:') ? '' : form.thumbnail}
                onChange={(event) => {
                  setThumbnailFile(undefined);
                  update('thumbnail', event.target.value);
                  update('thumbnailPath', event.target.value);
                }}
                className={inputClass}
                placeholder="https://..."
              />
            </label>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-base font-black text-zinc-950">Opsi katalog</h2>
            <label className="flex items-start gap-3 rounded-xl border border-zinc-200 p-3">
              <input
                type="checkbox"
                checked={form.unggulan}
                onChange={(event) => update('unggulan', event.target.checked)}
                className="mt-0.5 h-4 w-4 accent-amber-500"
              />
              <span>
                <span className="block text-sm font-bold text-zinc-800">Produk unggulan</span>
                <span className="text-xs text-zinc-500">Tampilkan di homepage.</span>
              </span>
            </label>
            <label className="mt-3 flex items-start gap-3 rounded-xl border border-zinc-200 p-3">
              <input
                type="checkbox"
                checked={form.nego}
                onChange={(event) => update('nego', event.target.checked)}
                className="mt-0.5 h-4 w-4 accent-amber-500"
              />
              <span>
                <span className="block text-sm font-bold text-zinc-800">Bisa dinegosiasikan</span>
                <span className="text-xs text-zinc-500">Tampilkan label nego.</span>
              </span>
            </label>
          </section>
        </div>
      </div>
    </form>
  );
}
