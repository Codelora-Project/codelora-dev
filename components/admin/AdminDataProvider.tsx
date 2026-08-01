'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { MockContentRepository } from '@/lib/admin/mock-repository';
import type { ContentCollection } from '@/lib/admin/repository';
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
  saveProduct: (product: ManagedProduct) => Promise<void>;
  saveFAQ: (faq: ManagedFAQ) => Promise<void>;
  saveTestimonial: (testimonial: ManagedTestimonial) => Promise<void>;
  saveSettings: (settings: SiteSettings) => Promise<void>;
  setStatus: (collection: ContentCollection, id: string, status: ContentStatus) => Promise<void>;
  reorder: (collection: 'faqs' | 'testimonials', id: string, direction: -1 | 1) => Promise<void>;
  resetMockData: () => Promise<void>;
  notify: (message: string, tone?: ToastMessage['tone']) => void;
}

const AdminDataContext = createContext<AdminDataContextValue | null>(null);
const repository = new MockContentRepository();

export function AdminDataProvider({ children }: { children: React.ReactNode }) {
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
      setSnapshot(await repository.load());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Gagal memuat data dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Repository mock adalah external store (localStorage); sinkronisasi awal memang dilakukan setelah mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  const runAndRefresh = useCallback(async (operation: () => Promise<unknown>, message: string) => {
    try {
      setError(null);
      await operation();
      setSnapshot(await repository.load());
      notify(message);
    } catch (cause) {
      const messageText = cause instanceof Error ? cause.message : 'Operasi gagal dilakukan.';
      setError(messageText);
      notify(messageText, 'error');
      throw cause;
    }
  }, [notify]);

  const value = useMemo<AdminDataContextValue>(() => ({
    snapshot,
    loading,
    error,
    toasts,
    refresh,
    notify,
    saveProduct: async (product) => runAndRefresh(() => repository.saveProduct(product), 'Produk berhasil disimpan.'),
    saveFAQ: async (faq) => runAndRefresh(() => repository.saveFAQ(faq), 'FAQ berhasil disimpan.'),
    saveTestimonial: async (testimonial) => runAndRefresh(() => repository.saveTestimonial(testimonial), 'Testimoni berhasil disimpan.'),
    saveSettings: async (settings) => runAndRefresh(() => repository.saveSettings(settings), 'Pengaturan berhasil disimpan.'),
    setStatus: async (collection, id, status) => runAndRefresh(
      () => repository.setStatus(collection, id, status),
      status === 'archived' ? 'Konten dipindahkan ke arsip.' : status === 'published' ? 'Konten berhasil dipublikasikan.' : 'Konten dikembalikan ke draft.',
    ),
    reorder: async (collection, id, direction) => runAndRefresh(
      () => repository.reorder(collection, id, direction),
      'Urutan konten diperbarui.',
    ),
    resetMockData: async () => runAndRefresh(() => repository.reset(), 'Data mock dikembalikan ke kondisi awal.'),
  }), [error, loading, notify, refresh, runAndRefresh, snapshot, toasts]);

  return (
    <AdminDataContext.Provider value={value}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2" aria-live="polite">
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
