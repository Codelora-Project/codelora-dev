'use client';

/* Admin preview accepts all CMS-supported external image URLs. */
/* eslint-disable @next/next/no-img-element */

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Briefcase, CheckCircle2, Clock, Code, ExternalLink, Heart, Pencil } from 'lucide-react';
import AdminLoading from '@/components/admin/AdminLoading';
import StatusBadge from '@/components/admin/StatusBadge';
import { useAdminData } from '@/components/admin/AdminDataProvider';

export default function ProductPreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { snapshot, loading } = useAdminData();
  if (loading || !snapshot) return <AdminLoading />;
  const product = snapshot.products.find((item) => item.id === id);
  if (!product)
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center">
        <h1 className="text-xl font-black">Produk tidak ditemukan</h1>
        <Link href="/admin/produk" className="mt-4 inline-block text-sm font-bold text-amber-700">
          Kembali
        </Link>
      </div>
    );
  const academic = product.kategori === 'akademik';
  const creative = product.kategori === 'kreatif_lainnya';

  return (
    <>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <Link
          href="/admin/produk"
          className="inline-flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-zinc-950"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali
        </Link>
        <div className="flex items-center gap-2">
          <StatusBadge status={product.status} />
          <Link
            href={`/admin/produk/${product.id}/edit`}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-black text-white"
          >
            <Pencil className="h-4 w-4" /> Edit produk
          </Link>
        </div>
      </div>
      <div className="mb-5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-800">
        Preview admin — halaman ini tidak dapat diakses pelanggan dan dapat menampilkan draft.
      </div>
      <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl">
        <div className="grid lg:grid-cols-2">
          <div className="bg-zinc-950 p-6 text-white sm:p-8">
            <div className="mb-5 flex items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold ${academic ? 'border-amber-400/30 bg-amber-400/10 text-amber-300' : creative ? 'border-rose-400/30 bg-rose-400/10 text-rose-300' : 'border-sky-400/30 bg-sky-400/10 text-sky-300'}`}
              >
                {academic ? (
                  <Code className="h-4 w-4" />
                ) : creative ? (
                  <Heart className="h-4 w-4" />
                ) : (
                  <Briefcase className="h-4 w-4" />
                )}
                {academic ? 'AKADEMIK & EDU' : creative ? 'PRODUK KREATIF' : 'LAYANAN UMUM'}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                <Clock className="h-4 w-4 text-amber-400" />
                {product.estimasi}
              </span>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
              <img src={product.thumbnail} alt={product.judul} className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="p-6 sm:p-9">
            <h1 className="text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">{product.judul}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xl font-black text-amber-900">
                {product.harga_mulai_dari}
              </span>
              {product.nego && (
                <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
                  Bisa Nego
                </span>
              )}
            </div>
            <p className="mt-6 text-sm leading-7 text-zinc-600">
              {product.deskripsiLengkap || product.deskripsi}
            </p>
            <h2 className="mt-7 text-xs font-black uppercase tracking-wider text-zinc-900">
              Fitur yang didapatkan
            </h2>
            <ul className="mt-3 space-y-2.5">
              {product.fitur.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-mono text-zinc-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
            {product.demoUrl && (
              <a
                href={product.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-black text-amber-700 hover:text-amber-900"
              >
                Buka URL demo <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
