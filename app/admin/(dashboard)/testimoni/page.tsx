'use client';

/* Admin avatar previews may use blob URLs. */
/* eslint-disable @next/next/no-img-element */

import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import {
  Archive,
  ArrowDown,
  ArrowUp,
  ImagePlus,
  MessageSquareQuote,
  Pencil,
  Plus,
  Save,
  Send,
  Star,
  X,
} from 'lucide-react';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminLoading from '@/components/admin/AdminLoading';
import StatusBadge from '@/components/admin/StatusBadge';
import { useAdminData } from '@/components/admin/AdminDataProvider';
import {
  getNextSortOrder,
  validateImageFile,
  validateTestimonial,
  type ValidationErrors,
} from '@/lib/admin/validation';
import type { ContentStatus, ManagedTestimonial } from '@/types';

const inputClass =
  'mt-2 w-full rounded-xl border border-zinc-200 px-3.5 py-3 text-sm outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100';

function emptyTestimonial(order: number): ManagedTestimonial {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    nama_pembeli: '',
    role: '',
    isi_testimoni: '',
    rating: 5,
    kategori: 'akademik',
    avatarUrl: '',
    avatarPath: '',
    status: 'draft',
    urutan: order,
    createdAt: now,
    updatedAt: now,
  };
}

export default function AdminTestimonialsPage() {
  const { snapshot, loading, saveTestimonial, setStatus, reorder, notify } = useAdminData();
  const [editing, setEditing] = useState<ManagedTestimonial | null>(null);
  const [avatarFile, setAvatarFile] = useState<File>();
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const previewUrl = editing?.avatarUrl;
    return () => {
      if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    };
  }, [editing?.avatarUrl]);

  if (loading || !snapshot) return <AdminLoading />;

  const items = [...snapshot.testimonials]
    .filter((item) => item.status !== 'archived')
    .sort((a, b) => a.urutan - b.urutan);
  const beginEdit = (testimonial: ManagedTestimonial) => {
    setErrors({});
    setAvatarFile(undefined);
    setEditing(testimonial);
  };
  const persist = async (status: ContentStatus) => {
    if (!editing) return;
    const candidate = {
      ...editing,
      status,
      publishedAt:
        status === 'published' ? (editing.publishedAt ?? new Date().toISOString()) : editing.publishedAt,
    };
    const nextErrors = validateTestimonial(candidate);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      notify('Periksa form testimoni.', 'error');
      return;
    }
    setPending(true);
    try {
      if (!(await saveTestimonial(candidate, avatarFile))) return;
      setEditing(null);
      setAvatarFile(undefined);
    } finally {
      setPending(false);
    }
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    void persist('draft');
  };
  const readAvatar = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !editing) return;
    const error = validateImageFile(file);
    if (error) {
      setErrors((current) => ({ ...current, avatarUrl: error }));
      return;
    }
    setAvatarFile(file);
    setEditing({ ...editing, avatarUrl: URL.createObjectURL(file) });
    setErrors((current) => ({ ...current, avatarUrl: '' }));
  };

  return (
    <>
      <AdminPageHeader
        eyebrow="Social proof"
        title="Kelola testimoni"
        description="Tinjau cerita pelanggan, rating, kategori, avatar, urutan, dan status publikasinya."
        icon={MessageSquareQuote}
        action={
          <button
            type="button"
            onClick={() => beginEdit(emptyTestimonial(getNextSortOrder(snapshot.testimonials)))}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-sm font-black text-white"
          >
            <Plus className="h-4 w-4" /> Tambah testimoni
          </button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <section className="grid gap-4 md:grid-cols-2">
          {items.map((testimonial, index) => (
            <article
              key={testimonial.id}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-zinc-900 text-sm font-black text-amber-400">
                  {testimonial.avatarUrl ? (
                    <img src={testimonial.avatarUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    testimonial.nama_pembeli.slice(0, 2).toUpperCase()
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate font-black text-zinc-900">{testimonial.nama_pembeli}</h2>
                    <StatusBadge status={testimonial.status} />
                  </div>
                  <p className="truncate text-xs text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-0.5 text-amber-400">
                {Array.from({ length: testimonial.rating }).map((_, star) => (
                  <Star key={star} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-zinc-600">
                “{testimonial.isi_testimoni}”
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
                <span className="text-[11px] font-mono font-bold uppercase text-zinc-400">
                  #{index + 1} · {testimonial.kategori}
                </span>
                <div className="flex">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => void reorder('testimonials', testimonial.id, -1)}
                    className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 disabled:opacity-20"
                    aria-label="Naikkan urutan"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={index === items.length - 1}
                    onClick={() => void reorder('testimonials', testimonial.id, 1)}
                    className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 disabled:opacity-20"
                    aria-label="Turunkan urutan"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => beginEdit(testimonial)}
                    className="rounded-lg p-2 text-zinc-500 hover:bg-amber-50 hover:text-amber-700"
                    aria-label="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Arsipkan testimoni ini?'))
                        void setStatus('testimonials', testimonial.id, 'archived');
                    }}
                    className="rounded-lg p-2 text-zinc-500 hover:bg-red-50 hover:text-red-700"
                    aria-label="Arsipkan"
                  >
                    <Archive className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
          {!items.length && (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-500 md:col-span-2">
              Belum ada testimoni aktif.
            </div>
          )}
        </section>

        <aside className="xl:sticky xl:top-24 xl:self-start">
          {editing ? (
            <form onSubmit={submit} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono font-bold uppercase text-amber-700">Editor testimoni</p>
                  <h2 className="mt-1 font-black text-zinc-950">
                    {snapshot.testimonials.some((item) => item.id === editing.id)
                      ? 'Edit testimoni'
                      : 'Testimoni baru'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full bg-zinc-100 text-zinc-400">
                    {editing.avatarUrl ? (
                      <img src={editing.avatarUrl} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <ImagePlus className="h-5 w-5" />
                    )}
                  </div>
                  <label className="cursor-pointer rounded-xl border border-zinc-200 px-3 py-2 text-xs font-bold hover:bg-zinc-50">
                    Pilih avatar
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="sr-only"
                      onChange={readAvatar}
                    />
                  </label>
                  {editing.avatarUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setAvatarFile(undefined);
                        setEditing({ ...editing, avatarUrl: '', avatarPath: '' });
                      }}
                      className="rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                      aria-label="Hapus avatar"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                {errors.avatarUrl && <p className="text-xs font-semibold text-red-600">{errors.avatarUrl}</p>}
                <label className="block text-sm font-bold">
                  URL avatar (opsional)
                  <input
                    value={editing.avatarUrl?.startsWith('blob:') ? '' : (editing.avatarUrl ?? '')}
                    onChange={(event) => {
                      setAvatarFile(undefined);
                      setEditing({
                        ...editing,
                        avatarUrl: event.target.value,
                        avatarPath: event.target.value,
                      });
                    }}
                    className={inputClass}
                    placeholder="https://..."
                  />
                </label>
                <label className="block text-sm font-bold">
                  Nama
                  <input
                    value={editing.nama_pembeli}
                    onChange={(event) => setEditing({ ...editing, nama_pembeli: event.target.value })}
                    className={inputClass}
                  />
                  {errors.nama_pembeli && (
                    <span className="text-xs font-semibold text-red-600">{errors.nama_pembeli}</span>
                  )}
                </label>
                <label className="block text-sm font-bold">
                  Role / keterangan
                  <input
                    value={editing.role}
                    onChange={(event) => setEditing({ ...editing, role: event.target.value })}
                    className={inputClass}
                  />
                  {errors.role && <span className="text-xs font-semibold text-red-600">{errors.role}</span>}
                </label>
                <label className="block text-sm font-bold">
                  Isi testimoni
                  <textarea
                    rows={6}
                    value={editing.isi_testimoni}
                    onChange={(event) => setEditing({ ...editing, isi_testimoni: event.target.value })}
                    className={inputClass}
                  />
                  {errors.isi_testimoni && (
                    <span className="text-xs font-semibold text-red-600">{errors.isi_testimoni}</span>
                  )}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-sm font-bold">
                    Rating
                    <select
                      value={editing.rating}
                      onChange={(event) => setEditing({ ...editing, rating: Number(event.target.value) })}
                      className={inputClass}
                    >
                      {[5, 4, 3, 2, 1].map((value) => (
                        <option key={value} value={value}>
                          {value} bintang
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-bold">
                    Kategori
                    <select
                      value={editing.kategori}
                      onChange={(event) =>
                        setEditing({
                          ...editing,
                          kategori: event.target.value as ManagedTestimonial['kategori'],
                        })
                      }
                      className={inputClass}
                    >
                      <option value="akademik">Akademik</option>
                      <option value="kreatif_lainnya">Kreatif</option>
                      <option value="layanan_umum">Layanan Umum</option>
                    </select>
                  </label>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs font-black text-amber-900"
                >
                  <Save className="h-4 w-4" /> Simpan Draft
                </button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => void persist('published')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-3 py-2.5 text-xs font-black text-white"
                >
                  <Send className="h-4 w-4" /> Publish
                </button>
              </div>
            </form>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center">
              <MessageSquareQuote className="mx-auto mb-3 h-7 w-7 text-zinc-300" />
              <h2 className="font-black text-zinc-800">Pilih testimoni</h2>
              <p className="mt-2 text-sm text-zinc-500">Pilih kartu untuk diedit atau tambah data baru.</p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
