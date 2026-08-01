export default function AdminLoading({ label = 'Memuat data…' }: { label?: string }) {
  return (
    <div className="grid min-h-64 place-items-center rounded-2xl border border-zinc-200 bg-white">
      <div className="text-center">
        <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-zinc-200 border-t-amber-500" />
        <p className="text-sm text-zinc-500">{label}</p>
      </div>
    </div>
  );
}
