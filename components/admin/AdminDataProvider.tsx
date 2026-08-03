'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SupabaseContentRepository } from '@/lib/admin/supabase-repository';
import AdminLoading from './AdminLoading';
import AdminLoadError from './AdminLoadError';
import type { BrandAssetChanges, ContentCollection, ContentRepository } from '@/lib/admin/repository';
import type {
  AdminContentSnapshot,
  ContentStatus,
  ManagedFAQ,
  ManagedProduct,
  ManagedTestimonial,
  SiteSettings,
} from '@/types';

interface ToastMessage {
  id: string;
  message: string;
  tone: 'success' | 'error' | 'info';
}

interface AdminDataContextValue {
  snapshot: AdminContentSnapshot | null;
  loading: boolean;
  error: string | null;
  toasts: ToastMessage[];
  refresh: () => Promise<void>;
  saveProduct: (product: ManagedProduct, thumbnailFile?: File) => Promise<boolean>;
  saveFAQ: (faq: ManagedFAQ) => Promise<boolean>;
  saveTestimonial: (testimonial: ManagedTestimonial, avatarFile?: File) => Promise<boolean>;
  saveSettings: (settings: SiteSettings, assetChanges?: BrandAssetChanges) => Promise<boolean>;
  setStatus: (collection: ContentCollection, id: string, status: ContentStatus) => Promise<boolean>;
  reorder: (collection: 'faqs' | 'testimonials', id: string, direction: -1 | 1) => Promise<boolean>;
  notify: (message: string, tone?: ToastMessage['tone']) => void;
}

const AdminDataContext = createContext<AdminDataContextValue | null>(null);

export function AdminDataProvider({
  children,
  repository,
}: {
  children: React.ReactNode;
  repository?: ContentRepository;
}) {
  const [activeRepository] = useState<ContentRepository>(() => repository ?? new SupabaseContentRepository());
  const [snapshot, setSnapshot] = useState<AdminContentSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback((message: string, tone: ToastMessage['tone'] = 'success') => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3500);
  }, []);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setSnapshot(await activeRepository.load());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Gagal memuat data dashboard.');
    } finally {
      setLoading(false);
    }
  }, [activeRepository]);

  useEffect(() => {
    // Snapshot Supabase dimuat setelah provider client aktif.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  const runAndRefresh = useCallback(
    async (operation: () => Promise<unknown>, message: string): Promise<boolean> => {
      try {
        setError(null);
        await operation();
        setSnapshot(await activeRepository.load());
        notify(message);
        return true;
      } catch (cause) {
        const messageText = cause instanceof Error ? cause.message : 'Operasi gagal dilakukan.';
        setError(messageText);
        notify(messageText, 'error');
        return false;
      }
    },
    [activeRepository, notify],
  );

  const value = useMemo<AdminDataContextValue>(
    () => ({
      snapshot,
      loading,
      error,
      toasts,
      refresh,
      notify,
      saveProduct: async (product, thumbnailFile) =>
        runAndRefresh(
          () => activeRepository.saveProduct(product, thumbnailFile),
          'Produk berhasil disimpan.',
        ),
      saveFAQ: async (faq) => runAndRefresh(() => activeRepository.saveFAQ(faq), 'FAQ berhasil disimpan.'),
      saveTestimonial: async (testimonial, avatarFile) =>
        runAndRefresh(
          () => activeRepository.saveTestimonial(testimonial, avatarFile),
          'Testimoni berhasil disimpan.',
        ),
      saveSettings: async (settings, assetChanges) =>
        runAndRefresh(
          () => activeRepository.saveSettings(settings, assetChanges),
          'Pengaturan berhasil disimpan.',
        ),
      setStatus: async (collection, id, status) =>
        runAndRefresh(
          () => activeRepository.setStatus(collection, id, status),
          status === 'archived'
            ? 'Konten dipindahkan ke arsip.'
            : status === 'published'
              ? 'Konten berhasil dipublikasikan.'
              : 'Konten dikembalikan ke draft.',
        ),
      reorder: async (collection, id, direction) =>
        runAndRefresh(() => activeRepository.reorder(collection, id, direction), 'Urutan konten diperbarui.'),
    }),
    [activeRepository, error, loading, notify, refresh, runAndRefresh, snapshot, toasts],
  );

  if (!snapshot) {
    if (loading)
      return (
        <div className="grid min-h-screen place-items-center bg-stone-100 px-4 py-8 sm:px-6">
          <div className="w-full max-w-sm">
            <AdminLoading />
          </div>
        </div>
      );
    return (
      <AdminLoadError message={error ?? 'Data dashboard tidak tersedia.'} onRetry={() => void refresh()} />
    );
  }

  return (
    <AdminDataContext.Provider value={value}>
      {children}
      <div
        className="fixed bottom-5 right-5 z-[100] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2"
        aria-live="polite"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg ${
              toast.tone === 'error'
                ? 'border-red-200 bg-red-50 text-red-800'
                : toast.tone === 'info'
                  ? 'border-blue-200 bg-blue-50 text-blue-800'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </AdminDataContext.Provider>
  );
}

export function useAdminData(): AdminDataContextValue {
  const context = useContext(AdminDataContext);
  if (!context) throw new Error('useAdminData harus digunakan di dalam AdminDataProvider.');
  return context;
}
