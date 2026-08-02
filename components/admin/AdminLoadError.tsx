import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function AdminLoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="grid min-h-screen place-items-center bg-stone-100 p-6">
      <div className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm">
        <AlertTriangle className="mx-auto h-8 w-8 text-red-500" />
        <h1 className="mt-4 text-lg font-black text-zinc-950">Dashboard gagal dimuat</h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">{message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-sm font-black text-white hover:bg-zinc-800"
        >
          <RefreshCw className="h-4 w-4" /> Coba lagi
        </button>
      </div>
    </div>
  );
}
