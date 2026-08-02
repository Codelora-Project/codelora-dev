import React from 'react';
import PriceCalculatorWidget from '@/components/ui/PriceCalculatorWidget';
import { Calculator, CheckCircle2 } from 'lucide-react';

export default function CalculatorSection() {
  return (
    <section className="py-16 md:py-24 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-700 bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200">
              <Calculator className="w-3.5 h-3.5 text-amber-600" />
              <span>SIMULASI HARGA TRANSPARAN</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight">
              Hitung Estimasi Biaya Tugasmu Secara Real-Time.
            </h2>

            <p className="text-sm text-zinc-600 leading-relaxed font-sans">
              Sensitif soal budget mahasiswa? Gunakan simulasi kalkulator interaktif ini untuk mengetahui
              kisaran biaya dan estimasi waktu sebelum berkonsultasi via WhatsApp.
            </p>

            <div className="space-y-3 pt-2 text-xs font-semibold text-zinc-800 font-sans">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Tanpa Biaya Tersembunyi (No Hidden Fee)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Harga Bisa Dinegosisasikan Sesuai Scope</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Bisa DP Terlebih Dahulu</span>
              </div>
            </div>
          </div>

          {/* Right Widget column */}
          <div className="lg:col-span-7">
            <PriceCalculatorWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
