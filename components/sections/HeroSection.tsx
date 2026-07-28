'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, BookOpen, Heart, Globe, Code2, Flame, Server, FileCode, Layers, Cpu, Database } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import CodeTerminal3D from '@/components/ui/CodeTerminal3D';
import TypewriterBadge from '@/components/ui/TypewriterBadge';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

export default function HeroSection() {
  const waLink = buildWhatsAppLink(
    undefined,
    "Halo Codelora Dev! Saya mahasiswa/siswa butuh konsultasi bantuan tugas web / skripsi koding."
  );

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-20 md:pb-28 bg-gradient-to-b from-stone-100 via-stone-50 to-stone-100 border-b border-stone-200">
      {/* Decorative Background Code Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none font-mono text-xs select-none overflow-hidden leading-relaxed text-zinc-950">
        {`function solveStudentTugas() { const deadline = "besok"; const stressLevel = 99; return CodeloraDev.bantuProgramSkripsi({ revisiGaransi: true, hargaNego: true }); }`.repeat(20)}
      </div>

      {/* 3D AMBIENT FLOATING TECH STACK BACKGROUND WATERMARKS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0 hidden md:block">
        <div className="relative w-full h-full max-w-7xl mx-auto opacity-[0.25]" style={{ perspective: '1000px' }}>
          
          {/* Floating Tech 1: Next.js (Top Left) */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-12 left-10 bg-white border border-stone-300 shadow-lg px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-zinc-800 flex items-center gap-1.5 transform rotate-[-6deg]"
          >
            <Globe className="w-3.5 h-3.5 text-amber-600" />
            <span>Next.js 14/15</span>
          </motion.div>

          {/* Floating Tech 2: Laravel (Mid Left) */}
          <motion.div
            animate={{ y: [0, 14, 0], rotate: [2, -3, 2] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-1/2 left-4 bg-white border border-stone-300 shadow-lg px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-zinc-800 flex items-center gap-1.5 transform rotate-[4deg]"
          >
            <Flame className="w-3.5 h-3.5 text-rose-600" />
            <span>Laravel 11</span>
          </motion.div>

          {/* Floating Tech 3: React.js (Bottom Left) */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [-3, 1, -3] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute bottom-16 left-1/4 bg-white border border-stone-300 shadow-lg px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-zinc-800 flex items-center gap-1.5 transform rotate-[-4deg]"
          >
            <Code2 className="w-3.5 h-3.5 text-sky-600" />
            <span>React.js</span>
          </motion.div>

          {/* Floating Tech 4: Node.js (Top Right Center) */}
          <motion.div
            animate={{ y: [0, 10, 0], rotate: [1, -2, 1] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            className="absolute top-8 left-1/2 bg-white border border-stone-300 shadow-lg px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-zinc-800 flex items-center gap-1.5 transform rotate-[3deg]"
          >
            <Server className="w-3.5 h-3.5 text-emerald-600" />
            <span>Node.js</span>
          </motion.div>

          {/* Floating Tech 5: TypeScript (Mid Right) */}
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [-2, 3, -2] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute top-1/3 right-12 bg-white border border-stone-300 shadow-lg px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-zinc-800 flex items-center gap-1.5 transform rotate-[-5deg]"
          >
            <FileCode className="w-3.5 h-3.5 text-blue-600" />
            <span>TypeScript</span>
          </motion.div>

          {/* Floating Tech 6: Tailwind CSS (Bottom Right) */}
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [3, -1, 3] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="absolute bottom-12 right-20 bg-white border border-stone-300 shadow-lg px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-zinc-800 flex items-center gap-1.5 transform rotate-[5deg]"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-600" />
            <span>Tailwind CSS</span>
          </motion.div>

          {/* Floating Tech 7: Python (Center Right Bottom) */}
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [-1, 2, -1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            className="absolute bottom-24 right-1/3 bg-white border border-stone-300 shadow-lg px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-zinc-800 flex items-center gap-1.5 transform rotate-[-2deg]"
          >
            <Cpu className="w-3.5 h-3.5 text-amber-600" />
            <span>Python &amp; AI</span>
          </motion.div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headline & Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-center sm:text-left flex flex-col items-center sm:items-start"
          >
            {/* Dev Badge Pill with Typewriter Effect */}
            <TypewriterBadge />

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-zinc-900 tracking-tight leading-[1.15] text-center sm:text-left">
              Bantuan <span className="underline decoration-amber-400 decoration-wavy decoration-2">Tugas Web &amp; Skripsi</span>{" "}Mahasiswa, Cepat &amp; Terjangkau.
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed font-sans max-w-2xl text-center sm:text-left">
              Stuck dengan kodingan praktikum atau dikejar deadline revisi skripsi dosen? Tim Codelora Dev siap bimbing 1-on-1, perbaiki bug, hingga buatkan program fullstack siap sidang.
            </p>

            {/* Value Proposition Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 w-full text-left">
              <div className="bg-white p-3 rounded-xl border border-zinc-200 shadow-sm flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-zinc-900">Garansi Revisi</p>
                  <p className="text-zinc-500">Sampai Sidang</p>
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-zinc-200 shadow-sm flex items-center gap-2.5">
                <Zap className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-zinc-900">Pengerjaan Express</p>
                  <p className="text-zinc-500">1 - 3 Hari Selesai</p>
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-zinc-200 shadow-sm flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <BookOpen className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-zinc-900">Pendampingan 1-on-1</p>
                  <p className="text-zinc-500">Paham Alur Kode</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 w-full sm:w-auto">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 border border-amber-400 w-full sm:w-auto"
              >
                <WhatsAppIcon className="w-5 h-5" fill="currentColor" />
                <span>Konsultasi Tugas via WhatsApp</span>
              </a>

              <Link
                href="/produk"
                className="flex items-center justify-center gap-2 bg-white hover:bg-zinc-100 text-zinc-800 font-bold text-sm px-6 py-3.5 rounded-xl border border-zinc-300 shadow-sm transition-colors w-full sm:w-auto"
              >
                <span>Lihat Katalog Service</span>
                <ArrowRight className="w-4 h-4 text-zinc-500" />
              </Link>
            </div>

            {/* Secondary note on creative items */}
            <p className="text-xs text-zinc-500 pt-2 flex items-center justify-center sm:justify-start gap-1.5 text-center sm:text-left">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0" />
              <span>Juga melayani pembuatan website bucin, kado ultah digital interaktif, &amp; undangan web.</span>
            </p>
          </motion.div>

          {/* Right Column: 3D Interactive Code Terminal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <CodeTerminal3D />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
