'use client';

import { Archive, CircleHelp, FolderKanban, MessageSquareQuote, RotateCcw } from 'lucide-react';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminLoading from '@/components/admin/AdminLoading';
import { useAdminData } from '@/components/admin/AdminDataProvider';

export default function AdminArchivePage() {
  const { snapshot, loading, setStatus } = useAdminData();
  if (loading || !snapshot) return <AdminLoading />;
  const groups = [
    {
      key: 'products' as const,
      label: 'Produk',
      icon: FolderKanban,
      items: snapshot.products.filter((item) => item.status === 'archived'),
    },
    {
      key: 'faqs' as const,
      label: 'FAQ',
      icon: CircleHelp,
      items: snapshot.faqs.filter((item) => item.status === 'archived'),
    },
    {
      key: 'testimonials' as const,
      label: 'Testimoni',
      icon: MessageSquareQuote,
      items: snapshot.testimonials.filter((item) => item.status === 'archived'),
    },
  ];
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      <AdminPageHeader
        eyebrow="Pemulihan"
        title="Arsip konten"
        description="Konten yang diarsipkan tidak tampil kepada pelanggan dan dapat dikembalikan menjadi draft kapan saja."
        icon={Archive}
      />
      {total === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-5 py-16 text-center">
          <Archive className="mx-auto mb-3 h-9 w-9 text-zinc-300" />
          <h2 className="text-lg font-black text-zinc-800">Arsip masih kosong</h2>
          <p className="mt-2 text-sm text-zinc-500">Konten yang Anda arsipkan akan muncul di sini.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {groups
            .filter((group) => group.items.length)
            .map((group) => {
              const Icon = group.icon;
              return (
                <section
                  key={group.key}
                  className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
                >
                  <div className="flex items-center gap-3 border-b border-zinc-100 px-5 py-4">
                    <div className="rounded-lg bg-zinc-100 p-2 text-zinc-600">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="font-black text-zinc-900">{group.label}</h2>
                      <p className="text-xs text-zinc-500">{group.items.length} item diarsipkan</p>
                    </div>
                  </div>
                  <div className="divide-y divide-zinc-100">
                    {group.items.map((item) => {
                      const title =
                        'judul' in item
                          ? item.judul
                          : 'pertanyaan' in item
                            ? item.pertanyaan
                            : item.nama_pembeli;
                      return (
                        <div key={item.id} className="flex items-center justify-between gap-4 px-5 py-4">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-zinc-800">{title}</p>
                            <p className="mt-1 text-xs text-zinc-500">
                              Diubah {new Date(item.updatedAt).toLocaleString('id-ID')}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => void setStatus(group.key, item.id, 'draft')}
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-zinc-200 px-3 py-2 text-xs font-black text-zinc-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
                          >
                            <RotateCcw className="h-4 w-4" /> Pulihkan ke draft
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
        </div>
      )}
    </>
  );
}
