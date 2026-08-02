'use client';

import { useEffect } from 'react';

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="grid min-h-[60vh] place-items-center bg-stone-100 px-5">
      <div className="max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-black text-zinc-900">Konten belum dapat dimuat</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">
          Terjadi gangguan saat mengambil konten terbaru. Silakan coba kembali beberapa saat lagi.
        </p>
        <button
          onClick={reset}
          className="mt-5 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-black text-white"
        >
          Coba lagi
        </button>
      </div>
    </div>
  );
}
