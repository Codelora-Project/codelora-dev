export default function AdminLoading({ label = 'Memuat data…' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
    >
      <div className="h-1 overflow-hidden bg-zinc-100">
        <div className="h-full w-1/3 animate-pulse rounded-full bg-amber-400" />
      </div>

      <div className="flex min-h-64 flex-col items-center justify-center px-6 py-10 text-center">
        <div className="relative mb-5 grid h-14 w-14 place-items-center rounded-2xl border border-amber-200 bg-amber-50">
          <div className="h-7 w-7 animate-spin rounded-full border-[3px] border-amber-200 border-t-amber-500" />
          <span className="absolute -right-1 -top-1 h-3 w-3 animate-pulse rounded-full border-2 border-white bg-emerald-500" />
        </div>

        <p className="text-sm font-bold text-zinc-900">{label}</p>
        <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-zinc-500">
          Menyiapkan konten dan pengaturan dashboard.
        </p>

        <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-8 animate-pulse rounded-full bg-zinc-200" />
          <span className="h-1.5 w-12 animate-pulse rounded-full bg-amber-200 [animation-delay:150ms]" />
          <span className="h-1.5 w-8 animate-pulse rounded-full bg-zinc-200 [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}
