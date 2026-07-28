'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Terminal, Award, Sparkles, TrendingUp } from 'lucide-react';

export default function StatsCard3D() {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 250, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 250, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['14deg', '-14deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-14deg', '14deg']);

  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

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
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto max-w-md lg:max-w-none py-4"
      style={{ perspective: '1200px' }}
    >
      {/* 3D Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-amber-500/20 blur-3xl rounded-full pointer-events-none scale-100 -translate-y-2" />

      {/* Main 3D Tilted Card Container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ rotateX: 6, rotateY: -8, scale: 0.95 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="relative bg-zinc-900/95 text-zinc-100 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/70 border border-zinc-700/80 overflow-visible backdrop-blur-xl group"
      >
        {/* Dynamic Specular Glare Overlay */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none z-30 opacity-25 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 60%)`,
          }}
        />

        {/* Floating 3D Badge Top Right */}
        <div
          className="absolute -top-3.5 -right-3.5 z-40 bg-amber-400 text-zinc-950 text-[11px] font-mono font-black px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 border border-amber-300 backdrop-blur-md"
          style={{ transform: 'translateZ(75px)' }}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>● LIVE STATS</span>
        </div>

        {/* Header Bar (translateZ 35px) */}
        <div
          className="flex items-center justify-between border-b border-zinc-800/90 pb-4 font-mono text-xs text-zinc-400 mb-6"
          style={{ transform: 'translateZ(35px)', transformStyle: 'preserve-3d' }}
        >
          <span className="flex items-center gap-2 font-bold text-zinc-200" style={{ transform: 'translateZ(45px)' }}>
            <span className="text-amber-400 font-black">&gt;_</span>
            <span>codelora-stats.json</span>
          </span>
          <span className="text-amber-400 font-bold bg-amber-400/10 px-2.5 py-0.5 rounded border border-amber-400/20" style={{ transform: 'translateZ(45px)' }}>
            v2.1
          </span>
        </div>

        {/* 4 Stat Items Grid (translateZ 50px with 3D hover pop) */}
        <div
          className="grid grid-cols-2 gap-4 font-mono mb-6"
          style={{ transform: 'translateZ(50px)', transformStyle: 'preserve-3d' }}
        >
          {/* Stat 1 */}
          <motion.div
            whileHover={{ scale: 1.05, zIndex: 50 }}
            className="bg-zinc-950/90 p-4.5 rounded-2xl border border-zinc-800 hover:border-amber-400/60 shadow-lg transition-all group/stat"
            style={{ transform: 'translateZ(55px)' }}
          >
            <p className="text-2xl sm:text-3xl font-black text-amber-400 group-hover/stat:scale-105 transition-transform origin-left">
              150+
            </p>
            <p className="text-[11px] text-zinc-400 font-sans font-semibold mt-1">
              Project Skripsi Web
            </p>
          </motion.div>

          {/* Stat 2 */}
          <motion.div
            whileHover={{ scale: 1.05, zIndex: 50 }}
            className="bg-zinc-950/90 p-4.5 rounded-2xl border border-zinc-800 hover:border-amber-400/60 shadow-lg transition-all group/stat"
            style={{ transform: 'translateZ(55px)' }}
          >
            <p className="text-2xl sm:text-3xl font-black text-amber-400 group-hover/stat:scale-105 transition-transform origin-left">
              99%
            </p>
            <p className="text-[11px] text-zinc-400 font-sans font-semibold mt-1">
              Garansi Lulus Sidang
            </p>
          </motion.div>

          {/* Stat 3 */}
          <motion.div
            whileHover={{ scale: 1.05, zIndex: 50 }}
            className="bg-zinc-950/90 p-4.5 rounded-2xl border border-zinc-800 hover:border-amber-400/60 shadow-lg transition-all group/stat"
            style={{ transform: 'translateZ(55px)' }}
          >
            <p className="text-2xl sm:text-3xl font-black text-amber-400 group-hover/stat:scale-105 transition-transform origin-left">
              24/7
            </p>
            <p className="text-[11px] text-zinc-400 font-sans font-semibold mt-1">
              Fast Response WA
            </p>
          </motion.div>

          {/* Stat 4 */}
          <motion.div
            whileHover={{ scale: 1.05, zIndex: 50 }}
            className="bg-zinc-950/90 p-4.5 rounded-2xl border border-zinc-800 hover:border-amber-400/60 shadow-lg transition-all group/stat"
            style={{ transform: 'translateZ(55px)' }}
          >
            <p className="text-2xl sm:text-3xl font-black text-amber-400 group-hover/stat:scale-105 transition-transform origin-left">
              4.9/5
            </p>
            <p className="text-[11px] text-zinc-400 font-sans font-semibold mt-1">
              Rating Mahasiswa
            </p>
          </motion.div>
        </div>

        {/* Footer Quote Bar (translateZ 40px) */}
        <div
          className="pt-4 border-t border-zinc-800/90 text-xs text-zinc-400 font-mono leading-relaxed bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/50"
          style={{ transform: 'translateZ(40px)' }}
        >
          <p className="text-amber-300 font-mono">
            &gt; &quot;Fokus utama kami adalah keberhasilan akademik &amp; edukasi mahasiswa.&quot;
          </p>
        </div>
      </motion.div>
    </div>
  );
}
