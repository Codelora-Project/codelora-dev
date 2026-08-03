'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, ChevronDown } from 'lucide-react';
import { usePublicSettings, useWhatsAppLink } from '@/components/providers/PublicSettingsProvider';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { renderMessageTemplate } from '@/lib/whatsapp';
import type { Product } from '@/types';

export default function PriceCalculatorWidget({ products }: { products: Product[] }) {
  const settings = usePublicSettings();
  const calculator = settings.contentConfig.calculator;
  const services = useMemo(
    () =>
      calculator.services.map((service) => {
        const product = service.productId
          ? products.find((item) => item.id === service.productId)
          : undefined;
        return {
          ...service,
          name: product?.judul ?? service.name,
          basePrice: product?.harga_number ?? service.basePrice,
        };
      }),
    [calculator.services, products],
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string>(() => services[0]?.id ?? '');
  const [selectedDeadlineId, setSelectedDeadlineId] = useState<string>(
    () => calculator.deadlines[0]?.id ?? '',
  );
  const [includeLiveSession, setIncludeLiveSession] = useState<boolean>(true);

  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) || services[0],
    [selectedServiceId, services],
  );

  const selectedDeadline = useMemo(
    () => calculator.deadlines.find((d) => d.id === selectedDeadlineId) || calculator.deadlines[0],
    [calculator.deadlines, selectedDeadlineId],
  );

  const estimatedPrice = useMemo(() => {
    if (!selectedService || !selectedDeadline) return 0;
    let total = selectedService.basePrice * selectedDeadline.multiplier;
    if (includeLiveSession) {
      total += calculator.addonPrice;
    }
    return Math.round(total / 5000) * 5000; // Round to nearest 5k
  }, [calculator.addonPrice, selectedService, selectedDeadline, includeLiveSession]);

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(estimatedPrice);

  const customWaText = renderMessageTemplate(settings.contentConfig.whatsappTemplates.calculator, {
    service_name: selectedService?.name,
    deadline: selectedDeadline?.label,
    estimated_price: formattedPrice,
  });
  const waLink = useWhatsAppLink(undefined, customWaText);
  if (!selectedService || !selectedDeadline) return null;

  return (
    <div className="bg-zinc-900 text-white rounded-3xl p-6 sm:p-8 border border-zinc-800 shadow-2xl shadow-black/50 space-y-6">
      {/* Widget Minimalist Dark Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="bg-amber-400/10 text-amber-400 p-2.5 rounded-xl border border-amber-400/20">
            <Calculator className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight font-mono">
              Kalkulator Estimasi Biaya
            </h3>
            <p className="text-xs text-zinc-400">Simulasi harga &amp; estimasi waktu transparan</p>
          </div>
        </div>
        <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2.5 py-1 rounded-full">
          ● {calculator.negotiableLabel.toUpperCase()}
        </span>
      </div>

      {/* Inputs Form Container */}
      <div className="space-y-5 text-xs">
        {/* Step 1: Sleek Dark Dropdown Select */}
        <div className="space-y-2">
          <label className="block text-zinc-300 font-bold font-mono">1. Pilih Jenis Layanan / Tugas:</label>
          <div className="relative">
            <select
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-xs font-semibold text-zinc-100 appearance-none focus:outline-none focus:border-amber-400 transition-colors cursor-pointer pr-10"
            >
              {services.map((s) => (
                <option key={s.id} value={s.id} className="bg-zinc-900 text-zinc-100">
                  {s.name} — Rp {s.basePrice.toLocaleString('id-ID')}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Step 2: Dark Segmented Control Bar */}
        <div className="space-y-2">
          <label className="block text-zinc-300 font-bold font-mono">2. Target Deadline Pengerjaan:</label>
          <div className="grid grid-cols-3 gap-2 bg-zinc-950 p-1.5 rounded-xl border border-zinc-800">
            {calculator.deadlines.map((d) => {
              const isActive = selectedDeadlineId === d.id;
              return (
                <button
                  key={d.id}
                  onClick={() => setSelectedDeadlineId(d.id)}
                  className={`py-2.5 px-2 rounded-lg text-center text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-amber-400 text-zinc-950 shadow-md font-bold'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Minimal Checkbox Toggle */}
        <div className="pt-1">
          <label className="flex items-center gap-2.5 cursor-pointer text-zinc-300 text-xs font-medium select-none">
            <input
              type="checkbox"
              checked={includeLiveSession}
              onChange={(e) => setIncludeLiveSession(e.target.checked)}
              className="accent-amber-400 w-4 h-4 rounded cursor-pointer"
            />
            <span>
              {calculator.addonLabel} (+{' '}
              {new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                maximumFractionDigits: 0,
              }).format(calculator.addonPrice)}
              )
            </span>
          </label>
        </div>
      </div>

      {/* Dark Output Highlight Box */}
      <div className="bg-zinc-950 rounded-2xl p-5 border border-amber-400/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <span className="text-[11px] text-zinc-400 font-mono block">Estimasi Biaya Transparan:</span>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-2xl font-black text-amber-400 font-mono">{formattedPrice}</span>
            <span className="text-xs text-emerald-400 font-mono font-bold">
              ({calculator.negotiableLabel})
            </span>
          </div>
          <span className="text-[10px] text-zinc-500 font-mono block mt-1">*{calculator.disclaimer}</span>
        </div>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs px-5 py-3 rounded-xl shadow-lg transition-all border border-amber-300 shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" fill="currentColor" />
          <span>Kirim Brief via WA</span>
        </a>
      </div>
    </div>
  );
}
