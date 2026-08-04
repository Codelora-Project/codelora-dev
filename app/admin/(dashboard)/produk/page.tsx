'use client';

/* Admin thumbnails may include temporary/external CMS URLs. */
/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Archive, Eye, FilePlus2, FolderKanban, Pencil, Search, Send } from 'lucide-react';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminLoading from '@/components/admin/AdminLoading';
import StatusBadge from '@/components/admin/StatusBadge';
import { useAdminData } from '@/components/admin/AdminDataProvider';
import type { ContentStatus } from '@/types';
import { getProductCategoryLabel, PRODUCT_CATEGORY_OPTIONS } from '@/lib/product-categories';

const PAGE_SIZE = 8;

export default function AdminProductsPage() {
  const { snapshot, loading, setStatus } = useAdminData();
  const [query, setQuery] = useState('');
  const [status, setStatusFilter] = useState<'all' | ContentStatus>('all');
  const [category, setCategory] = useState('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const products = snapshot?.products ?? [];
    return products
      .filter((product) => product.status !== 'archived')
      .filter((product) => status === 'all' || product.status === status)
      .filter((product) => category === 'all' || product.kategori === category)
      .filter((product) =>
        `${product.judul} ${product.slug} ${product.tags.join(' ')}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      )
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [category, query, snapshot?.products, status]);

  if (loading || !snapshot) return <AdminLoading />;
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const archive = async (id: string) => {
    if (window.confirm('Arsipkan produk ini?')) await setStatus('products', id, 'archived');
  };

  return (
    <>
      <AdminPageHeader
        eyebrow="Katalog"
        title="Kelola produk"
        description="Atur isi katalog, harga, status publikasi, produk unggulan, dan preview pelanggan."
        icon={FolderKanban}
        action={
          <Link
            href="/admin/produk/tambah"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-sm font-black text-white hover:bg-zinc-800"
          >
            <FilePlus2 className="h-4 w-4" /> Tambah produk
          </Link>
        }
      />
      <section className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="grid gap-3 border-b border-zinc-100 p-4 md:grid-cols-[minmax(0,1fr)_190px_190px]">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Cari judul, slug, atau tag…"
              className="w-full rounded-xl border border-zinc-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
            />
          </label>
          <select
            value={status}
            onChange={(event) => {
              setStatusFilter(event.target.value as typeof status);
              setPage(1);
            }}
            className="rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-amber-400"
          >
            <option value="all">Semua status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-amber-400"
          >
            <option value="all">Semua kategori</option>
            {PRODUCT_CATEGORY_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.shortLabel}
              </option>
            ))}
          </select>
        </div>

        {visible.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Search className="mx-auto mb-3 h-8 w-8 text-zinc-300" />
            <h3 className="font-black text-zinc-800">Produk tidak ditemukan</h3>
            <p className="mt-1 text-sm text-zinc-500">Ubah kata kunci atau filter yang digunakan.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left">
              <thead className="bg-zinc-50 text-[11px] uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-5 py-3 font-bold">Produk</th>
                  <th className="px-5 py-3 font-bold">Kategori</th>
                  <th className="px-5 py-3 font-bold">Harga</th>
                  <th className="px-5 py-3 font-bold">Status</th>
                  <th className="px-5 py-3 text-right font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {visible.map((product) => (
                  <tr key={product.id} className="hover:bg-zinc-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                          <img src={product.thumbnail} alt="" className="h-full w-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="max-w-sm truncate text-sm font-bold text-zinc-900">{product.judul}</p>
                          <p className="mt-1 text-xs font-mono text-zinc-400">/{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-zinc-600">
                      {getProductCategoryLabel(product.kategori, true)}
                    </td>
                    <td className="px-5 py-4 text-sm font-black text-zinc-800">{product.harga_mulai_dari}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={product.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <Link
                          href={`/admin/preview/produk/${product.id}`}
                          className="rounded-lg p-2 text-zinc-500 hover:bg-blue-50 hover:text-blue-700"
                          aria-label="Preview"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/admin/produk/${product.id}/edit`}
                          className="rounded-lg p-2 text-zinc-500 hover:bg-amber-50 hover:text-amber-700"
                          aria-label="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        {product.status !== 'published' && (
                          <button
                            type="button"
                            onClick={() => void setStatus('products', product.id, 'published')}
                            className="rounded-lg p-2 text-zinc-500 hover:bg-emerald-50 hover:text-emerald-700"
                            aria-label="Publish"
                          >
                            <Send className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => void archive(product.id)}
                          className="rounded-lg p-2 text-zinc-500 hover:bg-red-50 hover:text-red-700"
                          aria-label="Arsipkan"
                        >
                          <Archive className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-zinc-100 px-5 py-4">
          <p className="text-xs text-zinc-500">
            Menampilkan {visible.length} dari {filtered.length} produk
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage((value) => value - 1)}
              className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-bold disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <span className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-bold">
              {currentPage} / {pageCount}
            </span>
            <button
              type="button"
              disabled={currentPage >= pageCount}
              onClick={() => setPage((value) => value + 1)}
              className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-bold disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
