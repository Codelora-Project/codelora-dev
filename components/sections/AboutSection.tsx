'use client';

import React from 'react';
import { Users, CheckCircle } from 'lucide-react';
import StatsCard3D from '@/components/ui/StatsCard3D';

export default function AboutSection() {
  return (
    <section id="tentang" className="py-16 md:py-24 bg-white border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              <Users className="w-3.5 h-3.5" />
              <span>TENTANG CODELORA DEV</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight">
              Dibuat oleh Developer Sungguhan, Hadir Khusus untuk Kantong Mahasiswa.
            </h2>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-sans">
              Kami paham betul rasanya dikejar deadline revisi skripsi dosen, stuck dengan bug koding
              praktikum yang tidak ketemu solusinya di Google, atau bingung menyelaraskan database ERD dengan
              antarmuka web.
            </p>

            <p className="text-sm text-zinc-600 leading-relaxed font-sans">
              <strong>Codelora Dev</strong> hadir sebagai divisi B2C dari Codelora Group yang mendedikasikan
              waktu &amp; pengalaman software engineering kami untuk mendampingi mahasiswa dan siswa. Kami
              bukan sekadar menyerahkan kode jadi, tapi memastikan kamu mengerti alur sistem agar percaya diri
              saat presentasi atau pengujian sidang.
            </p>

            {/* Checklist highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-zinc-800">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Pengalaman 100+ Skripsi &amp; Tugas Web</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Teknologi Modern (React, Next.js, Laravel)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Bebas Plagiasi &amp; Code Quality Terjamin</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Katalog Produk Kreatif Kado Digital</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Code Stat Card */}
          <div className="lg:col-span-5">
            <StatsCard3D />
          </div>
        </div>
      </div>
    </section>
  );
}
