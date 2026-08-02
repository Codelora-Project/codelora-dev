'use client';

/* Admin thumbnails may include temporary/external CMS URLs. */
/* eslint-disable @next/next/no-img-element */

import Link from 'next/link';
import { Archive, CircleHelp, FilePlus2, FolderKanban, Gauge, MessageSquareQuote } from 'lucide-react';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminLoading from '@/components/admin/AdminLoading';
import StatusBadge from '@/components/admin/StatusBadge';
import { useAdminData } from '@/components/admin/AdminDataProvider';

export default function AdminDashboardPage() {
  const { snapshot, loading, error } = useAdminData();
  if (loading || !snapshot) return <AdminLoading />;

  const allContent = [...snapshot.products, ...snapshot.faqs, ...snapshot.testimonials];
  const stats = [
    {
      label: 'Produk',
      value: snapshot.products.length,
      icon: FolderKanban,
      href: '/admin/produk',
      color: 'text-blue-700 bg-blue-50 border-blue-100',
    },
    {
      label: 'FAQ',
      value: snapshot.faqs.length,
      icon: CircleHelp,
      href: '/admin/faq',
      color: 'text-violet-700 bg-violet-50 border-violet-100',
    },
    {
      label: 'Testimoni',
      value: snapshot.testimonials.length,
      icon: MessageSquareQuote,
      href: '/admin/testimoni',
      color: 'text-rose-700 bg-rose-50 border-rose-100',
    },
    {
      label: 'Diarsipkan',
      value: allContent.filter((item) => item.status === 'archived').length,
      icon: Archive,
      href: '/admin/arsip',
      color: 'text-zinc-700 bg-zinc-100 border-zinc-200',
    },
  ];
  const recentProducts = [...snapshot.products]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);

  return (
    <>
      <AdminPageHeader
        eyebrow="Workspace"
        title="Ringkasan konten"
        description="Pantau katalog dan konten website dari satu tempat. Semua perubahan tersimpan di Supabase Development."
        icon={Gauge}
        action={
          <Link
            href="/admin/produk/tambah"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-sm font-black text-white hover:bg-zinc-800"
          >
            <FilePlus2 className="h-4 w-4" /> Tambah produk
          </Link>
        }
      />
      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className={`mb-4 inline-flex rounded-xl border p-2.5 ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-3xl font-black tracking-tight text-zinc-950">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold text-zinc-500">{stat.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_330px]">
        <section className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
            <div>
              <h2 className="font-black text-zinc-950">Produk terbaru diperbarui</h2>
              <p className="text-xs text-zinc-500">Lima perubahan terakhir</p>
            </div>
            <Link href="/admin/produk" className="text-xs font-bold text-amber-700 hover:text-amber-900">
              Lihat semua
            </Link>
          </div>
          <div className="divide-y divide-zinc-100">
            {recentProducts.map((product) => (
              <Link
                key={product.id}
                href={`/admin/produk/${product.id}/edit`}
                className="flex items-center gap-3 px-5 py-4 hover:bg-zinc-50"
              >
                <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                  <img src={product.thumbnail} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-zinc-900">{product.judul}</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {new Date(product.updatedAt).toLocaleString('id-ID')}
                  </p>
                </div>
                <StatusBadge status={product.status} />
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <h2 className="font-black text-zinc-950">Status publikasi</h2>
          <p className="mt-1 text-xs text-zinc-500">Seluruh jenis konten</p>
          <div className="mt-5 space-y-3">
            {(['published', 'draft', 'archived'] as const).map((status) => {
              const count = allContent.filter((item) => item.status === status).length;
              const percent = allContent.length ? Math.round((count / allContent.length) * 100) : 0;
              return (
                <div key={status}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <StatusBadge status={status} />
                    <span className="text-xs font-black text-zinc-700">{count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
                    <div
                      className={`h-full rounded-full ${status === 'published' ? 'bg-emerald-500' : status === 'draft' ? 'bg-amber-400' : 'bg-zinc-400'}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
