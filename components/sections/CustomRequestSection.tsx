'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Lightbulb, Sparkles, Video, FileCode2, CheckCircle2 } from 'lucide-react';
import { useWhatsAppLink } from '@/components/providers/PublicSettingsProvider';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

export default function CustomRequestSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const waLink = useWhatsAppLink(
    undefined,
    'Halo Codelora Dev! Saya punya ide custom website / aplikasi sendiri dan mau konsultasi pengerjaannya dari nol.',
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 18 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 18 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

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

  return (
    <section className="py-16 md:py-24 bg-stone-100 border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ perspective: '1200px' }}>
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
          className="relative bg-zinc-900 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 shadow-2xl overflow-hidden group"
        >
          {/* Ambient Lighting background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-3xl rounded-full pointer-events-none group-hover:bg-amber-500/20 transition-colors" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-5" style={{ transform: 'translateZ(35px)' }}>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-400 bg-amber-400/10 px-3.5 py-1.5 rounded-full border border-amber-400/30">
                <Lightbulb className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>CUSTOM APPLICATION &amp; CREATIVE ORDER</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Punya Ide Website Bucin / Aplikasi Unik Sendiri?
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans max-w-2xl">
                Nemu inspirasi video kado unik di TikTok / Instagram? Atau punya brief spesifikasi praktikum
                &amp; proposal skripsi khusus yang tidak ada di template umum?{' '}
                <strong className="text-amber-400">
                  Kirim ide &amp; videomu, kami wujudkan khusus dari nol!
                </strong>
              </p>

              {/* Badges Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-zinc-300 font-mono">
                <div className="flex items-center gap-2 bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-800">
                  <Video className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Bebas Kirim Link/Video TikTok &amp; IG</span>
                </div>
                <div className="flex items-center gap-2 bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-800">
                  <FileCode2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Custom Fitur, Desain, &amp; Animasi</span>
                </div>
                <div className="flex items-center gap-2 bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Harga Nego Sesuai Budget &amp; Scope</span>
                </div>
                <div className="flex items-center gap-2 bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-800">
                  <Sparkles className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Free Diskusi Wireframe &amp; Desain</span>
                </div>
              </div>
            </div>

            {/* Right Action CTA Column */}
            <div
              className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center"
              style={{ transform: 'translateZ(55px)' }}
            >
              <div className="bg-zinc-950 p-6 rounded-2xl border border-amber-400/30 text-center w-full max-w-sm space-y-4 shadow-xl">
                <div className="w-12 h-12 bg-amber-400/20 text-amber-400 rounded-2xl flex items-center justify-center mx-auto border border-amber-400/40">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono">Konsultasikan Idemu</h3>
                  <p className="text-xs text-zinc-400 mt-1">Tim Dev kami siap merancang sesuai impianmu</p>
                </div>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs py-3.5 px-4 rounded-xl shadow-lg transition-all border border-amber-300"
                >
                  <WhatsAppIcon className="w-4 h-4" fill="currentColor" />
                  <span>Diskusi Ide Custom via WA</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
