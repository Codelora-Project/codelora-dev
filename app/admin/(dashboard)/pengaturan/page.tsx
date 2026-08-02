'use client';

/* eslint-disable @next/next/no-img-element */

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  Bell,
  Clock3,
  Globe2,
  ImageIcon,
  Mail,
  MessageCircle,
  RotateCcw,
  Save,
  Search,
  Settings,
  Share2,
  Trash2,
  Upload,
} from 'lucide-react';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminLoading from '@/components/admin/AdminLoading';
import { useAdminData } from '@/components/admin/AdminDataProvider';
import type { BrandAssetChanges, BrandAssetKey } from '@/lib/admin/repository';
import { validateImageFile, validateSettings, type ValidationErrors } from '@/lib/admin/validation';
import type { SiteSettings } from '@/types';

const inputClass =
  'mt-2 w-full rounded-xl border border-zinc-200 px-3.5 py-3 text-sm outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100';

const assetFields: Array<{
  key: BrandAssetKey;
  label: string;
  description: string;
  urlKey: keyof Pick<SiteSettings, 'logoUrl' | 'footerLogoUrl' | 'faviconUrl' | 'ogImageUrl'>;
  square?: boolean;
  wide?: boolean;
}> = [
  {
    key: 'logo',
    label: 'Logo Navbar & Admin',
    description: 'Ikon persegi untuk menggantikan ikon Terminal.',
    urlKey: 'logoUrl',
    square: true,
  },
  {
    key: 'footerLogo',
    label: 'Logo Footer',
    description: 'Versi terang agar jelas pada latar Footer yang gelap.',
    urlKey: 'footerLogoUrl',
    square: true,
  },
  {
    key: 'favicon',
    label: 'Favicon',
    description: 'Ikon persegi untuk tab browser, idealnya 512×512.',
    urlKey: 'faviconUrl',
    square: true,
  },
  {
    key: 'ogImage',
    label: 'OG Image',
    description: 'Preview saat website dibagikan, rekomendasi 1200×630.',
    urlKey: 'ogImageUrl',
    wide: true,
  },
];

async function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  const url = URL.createObjectURL(file);
  try {
    return await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
      image.onerror = () => reject(new Error('File gambar tidak dapat dibaca.'));
      image.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

function FieldError({ message }: { message?: string }) {
  return message ? <span className="mt-1 block text-xs font-semibold text-red-600">{message}</span> : null;
}

function BrandAssetField({
  label,
  description,
  currentUrl,
  change,
  square,
  wide,
  onChange,
}: {
  label: string;
  description: string;
  currentUrl: string;
  change: File | null | undefined;
  square?: boolean;
  wide?: boolean;
  onChange: (value: File | null | undefined) => void;
}) {
  const [previewUrl, setPreviewUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!(change instanceof File)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreviewUrl('');
      return;
    }
    const nextUrl = URL.createObjectURL(change);
    setPreviewUrl(nextUrl);
    return () => URL.revokeObjectURL(nextUrl);
  }, [change]);

  const displayedUrl = change === null ? '' : previewUrl || currentUrl;
  const chooseFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const fileError = validateImageFile(file);
    if (fileError) {
      setError(fileError);
      return;
    }
    try {
      const dimensions = await getImageDimensions(file);
      if (square && dimensions.width !== dimensions.height) {
        setError('Gunakan gambar persegi dengan lebar dan tinggi yang sama.');
        return;
      }
      setError('');
      onChange(file);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'File gambar tidak dapat dibaca.');
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
      <div
        className={`mb-4 grid place-items-center overflow-hidden rounded-xl border border-dashed border-zinc-300 bg-white ${wide ? 'aspect-[1200/630] w-full' : 'h-24 w-24'}`}
      >
        {displayedUrl ? (
          <img src={displayedUrl} alt={`Preview ${label}`} className="h-full w-full object-contain p-2" />
        ) : (
          <ImageIcon className="h-7 w-7 text-zinc-300" />
        )}
      </div>
      <p className="text-sm font-black text-zinc-900">{label}</p>
      <p className="mt-1 min-h-8 text-xs leading-relaxed text-zinc-500">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-black text-white hover:bg-zinc-700">
          <Upload className="h-3.5 w-3.5" />
          {displayedUrl ? 'Ganti' : 'Pilih file'}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => void chooseFile(event)}
            className="sr-only"
          />
        </label>
        {displayedUrl && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-black text-red-700 hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> Hapus
          </button>
        )}
        {change !== undefined && (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-black text-zinc-600 hover:bg-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Batalkan
          </button>
        )}
      </div>
      {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
      <p className="mt-2 text-[11px] text-zinc-400">JPG, PNG, atau WebP · maksimal 2 MB</p>
    </div>
  );
}

export default function AdminSettingsPage() {
  const { snapshot, loading, saveSettings, notify } = useAdminData();
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [assetChanges, setAssetChanges] = useState<BrandAssetChanges>({});
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState(false);
  const hasAssetChanges = Object.keys(assetChanges).length > 0;

  useEffect(() => {
    if (snapshot && (!form || (!dirty && !hasAssetChanges))) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(snapshot.settings);
    }
  }, [dirty, form, hasAssetChanges, snapshot]);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (dirty || hasAssetChanges) event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty, hasAssetChanges]);

  if (loading || !snapshot || !form) return <AdminLoading />;

  const update = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => {
    setDirty(true);
    setForm((current) => (current ? { ...current, [key]: value } : current));
  };

  const updateAsset = (key: BrandAssetKey, value: File | null | undefined) => {
    setDirty(true);
    setAssetChanges((current) => {
      const next = { ...current };
      if (value === undefined) delete next[key];
      else next[key] = value;
      return next;
    });
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validateSettings(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      notify('Periksa kembali pengaturan yang ditandai.', 'error');
      return;
    }
    setPending(true);
    try {
      if (!(await saveSettings(form, assetChanges))) return;
      setAssetChanges({});
      setDirty(false);
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      <AdminPageHeader
        eyebrow="Konfigurasi"
        title="Pengaturan situs"
        description="Kelola branding, identitas bisnis, kontak, pengumuman, dan metadata website."
        icon={Settings}
      />
      <form onSubmit={submit} className="space-y-6">
        {(dirty || hasAssetChanges) && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
            Ada perubahan pengaturan yang belum disimpan.
          </div>
        )}

        <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-rose-50 p-2.5 text-rose-700">
              <ImageIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-black">Branding visual</h2>
              <p className="text-xs text-zinc-500">Aset baru berlaku setelah pengaturan disimpan</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {assetFields.map((asset) => (
              <BrandAssetField
                key={asset.key}
                label={asset.label}
                description={asset.description}
                currentUrl={form[asset.urlKey]}
                change={assetChanges[asset.key]}
                square={asset.square}
                wide={asset.wide}
                onChange={(value) => updateAsset(asset.key, value)}
              />
            ))}
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700">
                <Globe2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-black">Identitas bisnis</h2>
                <p className="text-xs text-zinc-500">Nama, tagline, dan alamat utama website</p>
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-bold">
                Nama bisnis
                <input
                  value={form.namaBisnis}
                  onChange={(event) => update('namaBisnis', event.target.value)}
                  className={inputClass}
                />
                <FieldError message={errors.namaBisnis} />
              </label>
              <label className="block text-sm font-bold">
                Tagline
                <input
                  value={form.tagline}
                  maxLength={80}
                  onChange={(event) => update('tagline', event.target.value)}
                  className={inputClass}
                />
                <span className="mt-1 block text-right text-[11px] text-zinc-400">
                  {form.tagline.length}/80
                </span>
                <FieldError message={errors.tagline} />
              </label>
              <label className="block text-sm font-bold">
                URL website
                <input
                  type="url"
                  value={form.siteUrl}
                  onChange={(event) => update('siteUrl', event.target.value)}
                  className={inputClass}
                />
                <FieldError message={errors.siteUrl} />
              </label>
              <label className="block text-sm font-bold">
                Deskripsi Footer
                <textarea
                  rows={5}
                  value={form.footerDescription}
                  maxLength={300}
                  onChange={(event) => update('footerDescription', event.target.value)}
                  className={inputClass}
                />
                <span className="mt-1 block text-right text-[11px] text-zinc-400">
                  {form.footerDescription.length}/300
                </span>
                <FieldError message={errors.footerDescription} />
              </label>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-black">Kontak bisnis</h2>
                <p className="text-xs text-zinc-500">WhatsApp, email, dan jam operasional</p>
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-bold">
                Nomor WhatsApp internasional
                <input
                  value={form.nomorWhatsApp}
                  onChange={(event) => update('nomorWhatsApp', event.target.value.replace(/\D/g, ''))}
                  className={inputClass}
                  placeholder="628123456789"
                />
                <span className="mt-1 block text-xs text-zinc-500">
                  Tanpa tanda +, spasi, atau tanda hubung.
                </span>
                <FieldError message={errors.nomorWhatsApp} />
              </label>
              <label className="block text-sm font-bold">
                Pesan WhatsApp default
                <textarea
                  rows={4}
                  value={form.pesanWhatsAppDefault}
                  onChange={(event) => update('pesanWhatsAppDefault', event.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-bold">
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-zinc-400" />
                  Email bisnis
                </span>
                <input
                  type="email"
                  value={form.businessEmail}
                  onChange={(event) => update('businessEmail', event.target.value)}
                  className={inputClass}
                  placeholder="halo@domain.com"
                />
                <FieldError message={errors.businessEmail} />
              </label>
              <label className="block text-sm font-bold">
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-zinc-400" />
                  Jam operasional
                </span>
                <input
                  value={form.businessHours}
                  maxLength={120}
                  onChange={(event) => update('businessHours', event.target.value)}
                  className={inputClass}
                  placeholder="Senin–Sabtu, 09.00–21.00 WIB"
                />
                <FieldError message={errors.businessHours} />
              </label>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-2.5 text-orange-700">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-black">Pengumuman</h2>
                <p className="text-xs text-zinc-500">Bar informasi di atas Navbar seluruh halaman publik</p>
              </div>
            </div>
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <span>
                <span className="block text-sm font-black text-zinc-900">Tampilkan pengumuman</span>
                <span className="mt-1 block text-xs text-zinc-500">
                  Nonaktifkan setelah informasi tidak berlaku.
                </span>
              </span>
              <input
                type="checkbox"
                checked={form.announcementEnabled}
                onChange={(event) => update('announcementEnabled', event.target.checked)}
                className="h-5 w-5 accent-amber-500"
              />
            </label>
            <label className="mt-4 block text-sm font-bold">
              Isi pengumuman
              <textarea
                rows={4}
                value={form.announcementText}
                maxLength={160}
                onChange={(event) => update('announcementText', event.target.value)}
                className={inputClass}
                placeholder="Contoh: Slot pengerjaan minggu ini hampir penuh."
              />
              <span className="mt-1 block text-right text-[11px] text-zinc-400">
                {form.announcementText.length}/160
              </span>
              <FieldError message={errors.announcementText} />
            </label>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-violet-50 p-2.5 text-violet-700">
                <Share2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-black">Media sosial</h2>
                <p className="text-xs text-zinc-500">Kosongkan jika belum digunakan</p>
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-bold">
                Instagram
                <input
                  type="url"
                  value={form.instagramUrl}
                  onChange={(event) => update('instagramUrl', event.target.value)}
                  className={inputClass}
                  placeholder="https://instagram.com/..."
                />
                <FieldError message={errors.instagramUrl} />
              </label>
              <label className="block text-sm font-bold">
                TikTok
                <input
                  type="url"
                  value={form.tiktokUrl}
                  onChange={(event) => update('tiktokUrl', event.target.value)}
                  className={inputClass}
                  placeholder="https://tiktok.com/@..."
                />
                <FieldError message={errors.tiktokUrl} />
              </label>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-2.5 text-amber-700">
                <Search className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-black">SEO dasar</h2>
                <p className="text-xs text-zinc-500">Judul, deskripsi, dan simulasi hasil pencarian</p>
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <label className="block text-sm font-bold">
                  Judul SEO
                  <input
                    value={form.seoTitle}
                    onChange={(event) => update('seoTitle', event.target.value)}
                    className={inputClass}
                  />
                  <span className="mt-1 block text-right text-[11px] text-zinc-400">
                    {form.seoTitle.length} karakter · rekomendasi 50–60
                  </span>
                  <FieldError message={errors.seoTitle} />
                </label>
                <label className="block text-sm font-bold">
                  Deskripsi SEO
                  <textarea
                    rows={4}
                    value={form.seoDescription}
                    onChange={(event) => update('seoDescription', event.target.value)}
                    className={inputClass}
                  />
                  <span className="mt-1 block text-right text-[11px] text-zinc-400">
                    {form.seoDescription.length} karakter · rekomendasi 120–160
                  </span>
                  <FieldError message={errors.seoDescription} />
                </label>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">Preview Google</p>
                <p className="mt-4 truncate text-sm text-emerald-700">{form.siteUrl}</p>
                <p className="mt-1 text-xl font-medium text-blue-700">{form.seoTitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{form.seoDescription}</p>
              </div>
            </div>
          </section>
        </div>

        <div className="sticky bottom-4 z-20 flex justify-end">
          <button
            type="submit"
            disabled={pending || (!dirty && !hasAssetChanges)}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-black text-white shadow-xl hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Save className="h-4 w-4" /> {pending ? 'Menyimpan…' : 'Simpan pengaturan'}
          </button>
        </div>
      </form>
    </>
  );
}
