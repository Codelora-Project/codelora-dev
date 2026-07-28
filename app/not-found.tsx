'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import {
  Home,
  Search,
  Terminal,
  AlertTriangle,
  Code2,
} from 'lucide-react';

export default function NotFoundPage() {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse tilt physics for 3D card
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const waLink = buildWhatsAppLink(
    undefined,
    "Halo Codelora Dev! Saya sedang mencari halaman di website tapi nyasar ke 404, boleh minta rekomendasi layanan tugas/skripsi?"
  );

  return (
    <div className="py-16 md:py-24 bg-stone-100 min-h-[85vh] flex items-center justify-center p-4">
      <div className="max-w-3xl w-full mx-auto pt-6" style={{ perspective: '1200px' }}>
        
        {/* 3D Terminal 404 Window Card */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          initial={{ rotateX: 6, rotateY: -6, opacity: 0, y: 20 }}
          animate={{ rotateX: 0, rotateY: 0, opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-zinc-950 text-white rounded-3xl border border-zinc-800 shadow-2xl overflow-visible backdrop-blur-xl select-none"
        >
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-rose-500/10 pointer-events-none rounded-3xl" />

          {/* Floating Badge Top Right */}
          <div
            className="absolute -top-4 right-6 z-40 bg-rose-950 text-rose-300 text-[11px] font-mono font-bold px-3.5 py-1.5 rounded-xl border border-rose-500/50 shadow-xl flex items-center gap-1.5 backdrop-blur-md"
            style={{ transform: 'translateZ(45px)' }}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span>HTTP 404: ROUTE_NOT_FOUND</span>
          </div>

          {/* macOS Window Header Bar */}
          <div
            className="bg-zinc-900/90 px-4 py-3.5 border-b border-zinc-800 flex items-center justify-between gap-3 font-mono text-xs rounded-t-3xl"
            style={{ transform: 'translateZ(30px)' }}
          >
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block animate-pulse" />
              <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
              <span className="text-zinc-400 ml-2 font-semibold flex items-center gap-1.5 truncate">
                <Code2 className="w-3.5 h-3.5 text-amber-400" />
                <span>404_not_found.ts</span>
              </span>
            </div>
          </div>

          {/* Terminal Error Body */}
          <div className="p-6 sm:p-8 space-y-6" style={{ transform: 'translateZ(20px)' }}>
            
            {/* Big 404 Title */}
            <div className="space-y-2 text-center sm:text-left">
              <h1 className="text-6xl sm:text-7xl font-black text-amber-400 font-mono tracking-tighter drop-shadow-md">
                404
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Oops! Halaman Tidak Ditemukan
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans max-w-lg">
                Halaman yang Anda cari mungkin sudah lulus sidang, direvisi dosen pembimbing, atau alamat URL yang dimasukkan salah.
              </p>
            </div>

            {/* Simulated Code Exception Console */}
            <div className="bg-zinc-900/90 p-4 rounded-xl border border-zinc-800 font-mono text-xs text-zinc-300 space-y-2 shadow-inner">
              <div className="flex items-center justify-between text-zinc-500 text-[11px] border-b border-zinc-800 pb-2">
                <span className="flex items-center gap-1 text-amber-400 font-bold">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Stack Trace Analysis:</span>
                </span>
                <span>ErrCode: #ERR_404_PAGE_MISSING</span>
              </div>
              <pre className="text-rose-300/90 whitespace-pre-wrap text-[11px] pt-1">
{`try {
  await CodeloraDev.loadRoute(currentUrl);
} catch (error) {
  // ⚠️ Halaman tidak ditemukan di server!
  return CodeloraDev.suggestRedirect({
    destination: '/produk',
    status: 'GARANSI_KONSULTASI_BEBAS'
  });
}`}
              </pre>
            </div>

            {/* Action Buttons Grid */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/"
                className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs py-3 px-5 rounded-xl shadow-lg transition-all border border-amber-300"
              >
                <Home className="w-4 h-4" />
                <span>Kembali ke Beranda</span>
              </Link>

              <Link
                href="/produk"
                className="flex-1 flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs py-3 px-5 rounded-xl border border-zinc-700 transition-colors"
              >
                <Search className="w-4 h-4 text-amber-400" />
                <span>Cari di Katalog Produk</span>
              </Link>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border border-emerald-500/40 text-xs font-bold py-3 px-4 rounded-xl transition-colors"
                title="Tanyakan CS via WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" fill="currentColor" />
                <span className="hidden sm:inline">Tanya CS WA</span>
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </div>
  );
}
