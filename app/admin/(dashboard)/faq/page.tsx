'use client';

import { FormEvent, useState } from 'react';
import { Archive, ArrowDown, ArrowUp, CircleHelp, Pencil, Plus, Save, Send, X } from 'lucide-react';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminLoading from '@/components/admin/AdminLoading';
import StatusBadge from '@/components/admin/StatusBadge';
import { useAdminData } from '@/components/admin/AdminDataProvider';
import { getNextSortOrder, validateFAQ, type ValidationErrors } from '@/lib/admin/validation';
import type { ContentStatus, ManagedFAQ } from '@/types';

const inputClass =
  'mt-2 w-full rounded-xl border border-zinc-200 px-3.5 py-3 text-sm outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100';

function emptyFAQ(order: number): ManagedFAQ {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    pertanyaan: '',
    jawaban: '',
    kategori: 'umum',
    status: 'draft',
    urutan: order,
    createdAt: now,
    updatedAt: now,
  };
}

export default function AdminFAQPage() {
  const { snapshot, loading, saveFAQ, setStatus, reorder, notify } = useAdminData();
  const [editing, setEditing] = useState<ManagedFAQ | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [pending, setPending] = useState(false);

  if (loading || !snapshot) return <AdminLoading />;
  const items = [...snapshot.faqs]
    .filter((item) => item.status !== 'archived')
    .sort((a, b) => a.urutan - b.urutan);

  const startNew = () => {
    setErrors({});
    setEditing(emptyFAQ(getNextSortOrder(snapshot.faqs)));
  };
  const persist = async (status: ContentStatus) => {
    if (!editing) return;
    const candidate = {
      ...editing,
      status,
      publishedAt: status === 'published' ? new Date().toISOString() : editing.publishedAt,
    };
    const nextErrors = validateFAQ(candidate);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      notify('Periksa form FAQ.', 'error');
      return;
    }
    setPending(true);
    try {
      if (await saveFAQ(candidate)) setEditing(null);
    } finally {
      setPending(false);
    }
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    void persist('draft');
  };

  return (
    <>
      <AdminPageHeader
        eyebrow="Konten bantuan"
        title="Kelola FAQ"
        description="Susun pertanyaan yang sering diajukan, atur kategori, urutan, dan status publikasinya."
        icon={CircleHelp}
        action={
          <button
            type="button"
            onClick={startNew}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-sm font-black text-white"
          >
            <Plus className="h-4 w-4" /> Tambah FAQ
          </button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <section className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
          {items.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <CircleHelp className="mx-auto mb-3 h-8 w-8 text-zinc-300" />
              <h3 className="font-black">Belum ada FAQ</h3>
              <button type="button" onClick={startNew} className="mt-3 text-sm font-bold text-amber-700">
                Tambah FAQ pertama
              </button>
            </div>
          ) : (
            <div className="divide-y divide-zinc-100">
              {items.map((faq, index) => (
                <article key={faq.id} className="p-5">
                  <div className="flex items-start gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-zinc-100 text-xs font-black text-zinc-600">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-black text-zinc-900">{faq.pertanyaan}</h2>
                        <StatusBadge status={faq.status} />
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">{faq.jawaban}</p>
                      <p className="mt-2 text-[11px] font-mono font-bold uppercase text-zinc-400">
                        {faq.kategori}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => void reorder('faqs', faq.id, -1)}
                        className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 disabled:opacity-20"
                        aria-label="Naikkan urutan"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        disabled={index === items.length - 1}
                        onClick={() => void reorder('faqs', faq.id, 1)}
                        className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 disabled:opacity-20"
                        aria-label="Turunkan urutan"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setErrors({});
                          setEditing(faq);
                        }}
                        className="rounded-lg p-2 text-zinc-500 hover:bg-amber-50 hover:text-amber-700"
                        aria-label="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm('Arsipkan FAQ ini?')) void setStatus('faqs', faq.id, 'archived');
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
            </div>
          )}
        </section>

        <aside className="xl:sticky xl:top-24 xl:self-start">
          {editing ? (
            <form onSubmit={submit} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono font-bold uppercase text-amber-700">Editor FAQ</p>
                  <h2 className="mt-1 font-black text-zinc-950">
                    {snapshot.faqs.some((item) => item.id === editing.id)
                      ? 'Edit pertanyaan'
                      : 'Pertanyaan baru'}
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
                <label className="block text-sm font-bold">
                  Pertanyaan
                  <textarea
                    rows={3}
                    value={editing.pertanyaan}
                    onChange={(event) => setEditing({ ...editing, pertanyaan: event.target.value })}
                    className={inputClass}
                  />
                  {errors.pertanyaan && (
                    <span className="mt-1 block text-xs font-semibold text-red-600">{errors.pertanyaan}</span>
                  )}
                </label>
                <label className="block text-sm font-bold">
                  Jawaban
                  <textarea
                    rows={7}
                    value={editing.jawaban}
                    onChange={(event) => setEditing({ ...editing, jawaban: event.target.value })}
                    className={inputClass}
                  />
                  {errors.jawaban && (
                    <span className="mt-1 block text-xs font-semibold text-red-600">{errors.jawaban}</span>
                  )}
                </label>
                <label className="block text-sm font-bold">
                  Kategori
                  <select
                    value={editing.kategori}
                    onChange={(event) =>
                      setEditing({ ...editing, kategori: event.target.value as ManagedFAQ['kategori'] })
                    }
                    className={inputClass}
                  >
                    <option value="umum">Umum</option>
                    <option value="akademik">Akademik</option>
                  </select>
                </label>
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
              <CircleHelp className="mx-auto mb-3 h-7 w-7 text-zinc-300" />
              <h2 className="font-black text-zinc-800">Pilih FAQ untuk diedit</h2>
              <p className="mt-2 text-sm text-zinc-500">Atau buat pertanyaan baru.</p>
              <button
                type="button"
                onClick={startNew}
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber-700"
              >
                <Plus className="h-4 w-4" /> Tambah FAQ
              </button>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
