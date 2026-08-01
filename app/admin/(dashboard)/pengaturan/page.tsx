'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Globe2, MessageCircle, Save, Search, Settings, Share2 } from 'lucide-react';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminLoading from '@/components/admin/AdminLoading';
import { useAdminData } from '@/components/admin/AdminDataProvider';
import { validateSettings, type ValidationErrors } from '@/lib/admin/validation';
import type { SiteSettings } from '@/types';

const inputClass = 'mt-2 w-full rounded-xl border border-zinc-200 px-3.5 py-3 text-sm outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100';

export default function AdminSettingsPage() {
  const { snapshot, loading, saveSettings, notify } = useAdminData();
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    // Snapshot berasal dari repository browser dan hanya perlu menginisialisasi form sekali.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (snapshot && !form) setForm(snapshot.settings);
  }, [form, snapshot]);
  useEffect(() => { const warn = (event: BeforeUnloadEvent) => { if (dirty) event.preventDefault(); }; window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn); }, [dirty]);
  if (loading || !snapshot || !form) return <AdminLoading />;

  const update = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => { setDirty(true); setForm((current) => current ? { ...current, [key]: value } : current); };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validateSettings(form); setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { notify('Periksa kembali pengaturan yang ditandai.', 'error'); return; }
    setPending(true); try { await saveSettings(form); setDirty(false); } finally { setPending(false); }
  };

  return (
    <>
      <AdminPageHeader eyebrow="Konfigurasi" title="Pengaturan situs" description="Kelola identitas bisnis, kontak utama, tautan sosial, dan metadata SEO dasar." icon={Settings} />
      <form onSubmit={submit} className="space-y-6">
        {dirty && <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">Ada perubahan pengaturan yang belum disimpan.</div>}
        <div className="grid gap-6 xl:grid-cols-2">
          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"><div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-blue-50 p-2.5 text-blue-700"><Globe2 className="h-5 w-5" /></div><div><h2 className="font-black">Identitas bisnis</h2><p className="text-xs text-zinc-500">Nama dan alamat utama website</p></div></div><div className="space-y-4"><label className="block text-sm font-bold">Nama bisnis<input value={form.namaBisnis} onChange={(event) => update('namaBisnis', event.target.value)} className={inputClass} />{errors.namaBisnis && <span className="text-xs font-semibold text-red-600">{errors.namaBisnis}</span>}</label><label className="block text-sm font-bold">URL website<input type="url" value={form.siteUrl} onChange={(event) => update('siteUrl', event.target.value)} className={inputClass} />{errors.siteUrl && <span className="text-xs font-semibold text-red-600">{errors.siteUrl}</span>}</label></div></section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"><div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700"><MessageCircle className="h-5 w-5" /></div><div><h2 className="font-black">WhatsApp</h2><p className="text-xs text-zinc-500">Kontak dan template pesan utama</p></div></div><div className="space-y-4"><label className="block text-sm font-bold">Nomor internasional<input value={form.nomorWhatsApp} onChange={(event) => update('nomorWhatsApp', event.target.value.replace(/\D/g, ''))} className={inputClass} placeholder="628123456789" /><span className="mt-1 block text-xs text-zinc-500">Tanpa tanda +, spasi, atau tanda hubung.</span>{errors.nomorWhatsApp && <span className="text-xs font-semibold text-red-600">{errors.nomorWhatsApp}</span>}</label><label className="block text-sm font-bold">Pesan default<textarea rows={4} value={form.pesanWhatsAppDefault} onChange={(event) => update('pesanWhatsAppDefault', event.target.value)} className={inputClass} /></label></div></section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"><div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-violet-50 p-2.5 text-violet-700"><Share2 className="h-5 w-5" /></div><div><h2 className="font-black">Media sosial</h2><p className="text-xs text-zinc-500">Kosongkan jika belum digunakan</p></div></div><div className="space-y-4"><label className="block text-sm font-bold">Instagram<input type="url" value={form.instagramUrl} onChange={(event) => update('instagramUrl', event.target.value)} className={inputClass} placeholder="https://instagram.com/..." />{errors.instagramUrl && <span className="text-xs font-semibold text-red-600">{errors.instagramUrl}</span>}</label><label className="block text-sm font-bold">TikTok<input type="url" value={form.tiktokUrl} onChange={(event) => update('tiktokUrl', event.target.value)} className={inputClass} placeholder="https://tiktok.com/@..." />{errors.tiktokUrl && <span className="text-xs font-semibold text-red-600">{errors.tiktokUrl}</span>}</label></div></section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"><div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-amber-50 p-2.5 text-amber-700"><Search className="h-5 w-5" /></div><div><h2 className="font-black">SEO dasar</h2><p className="text-xs text-zinc-500">Judul dan deskripsi hasil pencarian</p></div></div><div className="space-y-4"><label className="block text-sm font-bold">Judul SEO<input value={form.seoTitle} onChange={(event) => update('seoTitle', event.target.value)} className={inputClass} />{errors.seoTitle && <span className="text-xs font-semibold text-red-600">{errors.seoTitle}</span>}</label><label className="block text-sm font-bold">Deskripsi SEO<textarea rows={4} value={form.seoDescription} onChange={(event) => update('seoDescription', event.target.value)} className={inputClass} />{errors.seoDescription && <span className="text-xs font-semibold text-red-600">{errors.seoDescription}</span>}</label></div></section>
        </div>
        <div className="flex justify-end"><button type="submit" disabled={pending || !dirty} className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-black text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"><Save className="h-4 w-4" /> {pending ? 'Menyimpan…' : 'Simpan pengaturan'}</button></div>
      </form>
    </>
  );
}
