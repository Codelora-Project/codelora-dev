'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Briefcase, ArrowUpRight, Building2 } from 'lucide-react';
import { buildStudioProLink } from '@/lib/whatsapp';
import { usePublicSettings } from '@/components/providers/PublicSettingsProvider';

export default function ProB2BSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const settings = usePublicSettings();
  const b2bLink = buildStudioProLink(settings.nomorWhatsApp);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 18 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 18 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);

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
    <section className="py-12 bg-zinc-950 text-white border-t border-zinc-800 overflow-hidden">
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
          className="relative bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 rounded-3xl p-6 sm:p-10 border border-zinc-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden group"
        >
          {/* Ambient Metallic Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 blur-3xl rounded-full pointer-events-none group-hover:bg-amber-500/20 transition-colors" />

          {/* Left Side Info */}
          <div className="flex items-start gap-4" style={{ transform: 'translateZ(30px)' }}>
            <div
              className="bg-zinc-800 text-amber-400 p-3.5 rounded-2xl border border-amber-400/30 shrink-0 hidden sm:block shadow-lg"
              style={{ transform: 'translateZ(45px)' }}
            >
              <Building2 className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <div
                className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30"
                style={{ transform: 'translateZ(40px)' }}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>CODELORA STUDIO (B2B DIVISION)</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Mewakili Perusahaan, Bisnis, atau UMKM?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
                Jika Anda membutuhkan pembuatan website perusahaan (Company Profile), E-Commerce, Sistem
                Manajemen Enterprise, atau Aplikasi Mobile custom, kunjungi divisi B2B kami di Codelora
                Studio.
              </p>
            </div>
          </div>

          {/* Floating CTA Button */}
          <div style={{ transform: 'translateZ(50px)' }}>
            <a
              href={b2bLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs px-6 py-4 rounded-xl transition-all shadow-xl shadow-amber-500/20 shrink-0 border border-amber-300 group/btn"
            >
              <span>Hubungi Codelora Studio B2B</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-950 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
