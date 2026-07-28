'use client';

import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Code, ArrowRight, CheckCircle2, Sparkles, Heart, Lightbulb } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';

type TabType = 'skripsi' | 'custom' | 'bucin';

export default function CodeTerminal3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<TabType>('skripsi');

  // Motion values for cursor tracking relative to card center
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth physics spring configuration
  const mouseXSpring = useSpring(x, { stiffness: 250, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 250, damping: 20 });

  // Map mouse position (-0.5 to 0.5) to rotation degrees (range -14deg to 14deg)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['14deg', '-14deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-14deg', '14deg']);

  // Dynamic glass light reflection highlight offset
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // WhatsApp CTA Link based on active tab
  const getWaLink = () => {
    if (activeTab === 'custom') {
      return buildWhatsAppLink(
        undefined,
        "Halo Codelora Dev! Saya punya ide custom website / aplikasi sendiri dan mau konsultasi pengerjaannya dari nol."
      );
    } else if (activeTab === 'bucin') {
      return buildWhatsAppLink(
        undefined,
        "Halo Codelora Dev! Saya mau pesan/konsultasi pembuatan Website Bucin & Kado Ultah Digital Interaktif."
      );
    }
    return buildWhatsAppLink(
      undefined,
      "Halo Codelora Dev! Saya mahasiswa/siswa butuh konsultasi bantuan tugas web / skripsi koding."
    );
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto max-w-md lg:max-w-none perspective-1000 py-6"
      style={{ perspective: '1200px' }}
    >
      {/* 3D Ambient Glow Behind Terminal */}
      <div
        className={`absolute inset-0 blur-3xl rounded-full scale-100 transform -translate-y-4 pointer-events-none transition-colors duration-500 ${
          activeTab === 'custom'
            ? 'bg-gradient-to-r from-amber-500/25 via-yellow-400/20 to-orange-500/25'
            : activeTab === 'bucin'
            ? 'bg-gradient-to-r from-rose-500/25 via-pink-400/20 to-red-500/25'
            : 'bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-yellow-500/20'
        }`}
      />

      {/* Main 3D Tilted Card */}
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
        className="relative bg-zinc-900/95 rounded-2xl border border-zinc-700/80 text-zinc-200 shadow-2xl shadow-black/60 overflow-visible backdrop-blur-xl"
      >
        {/* Dynamic Glass Specular Glare Reflection Overlay */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none z-30 opacity-25 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 60%)`,
          }}
        />

        {/* --- FLOATING 3D PARALLAX BADGE 1 (TOP RIGHT) --- */}
        <AnimatePresence mode="wait">
          {activeTab === 'skripsi' && (
            <motion.div
              key="badge1-skripsi"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute -top-4 -right-4 z-40 bg-zinc-950 text-amber-400 text-xs font-mono font-bold px-3.5 py-2 rounded-xl border border-amber-400/40 shadow-xl flex items-center gap-2 backdrop-blur-md"
              style={{ transform: 'translateZ(65px)' }}
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Next.js 14 / Fullstack</span>
            </motion.div>
          )}

          {activeTab === 'custom' && (
            <motion.div
              key="badge1-custom"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute -top-4 -right-4 z-40 bg-amber-400 text-zinc-950 text-xs font-mono font-black px-3.5 py-2 rounded-xl border border-amber-300 shadow-xl flex items-center gap-2 backdrop-blur-md"
              style={{ transform: 'translateZ(65px)' }}
            >
              <Lightbulb className="w-4 h-4 text-zinc-950 animate-bounce" />
              <span>💡 Custom Order / Ide Sendiri</span>
            </motion.div>
          )}

          {activeTab === 'bucin' && (
            <motion.div
              key="badge1-bucin"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute -top-4 -right-4 z-40 bg-rose-500 text-white text-xs font-mono font-bold px-3.5 py-2 rounded-xl border border-rose-300 shadow-xl flex items-center gap-2 backdrop-blur-md"
              style={{ transform: 'translateZ(65px)' }}
            >
              <Heart className="w-4 h-4 text-white fill-white animate-pulse" />
              <span>💖 Web Bucin &amp; Kado Digital</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- FLOATING 3D PARALLAX BADGE 2 (BOTTOM LEFT) --- */}
        <AnimatePresence mode="wait">
          {activeTab === 'skripsi' && (
            <motion.div
              key="badge2-skripsi"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute -bottom-5 -left-4 z-40 bg-emerald-950 text-emerald-300 text-xs font-mono font-bold px-3.5 py-2 rounded-xl border border-emerald-500/40 shadow-xl flex items-center gap-2 backdrop-blur-md"
              style={{ transform: 'translateZ(75px)' }}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Garansi Revisi Dosen</span>
            </motion.div>
          )}

          {activeTab === 'custom' && (
            <motion.div
              key="badge2-custom"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute -bottom-5 -left-4 z-40 bg-zinc-950 text-amber-300 text-xs font-mono font-bold px-3.5 py-2 rounded-xl border border-amber-400/50 shadow-xl flex items-center gap-2 backdrop-blur-md"
              style={{ transform: 'translateZ(75px)' }}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Bebas Replikasi TikTok / IG</span>
            </motion.div>
          )}

          {activeTab === 'bucin' && (
            <motion.div
              key="badge2-bucin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute -bottom-5 -left-4 z-40 bg-rose-950 text-rose-200 text-xs font-mono font-bold px-3.5 py-2 rounded-xl border border-rose-500/40 shadow-xl flex items-center gap-2 backdrop-blur-md"
              style={{ transform: 'translateZ(75px)' }}
            >
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
              <span>Interactive Photo &amp; Audio</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Editor Window Header with Interactive Tabs (Layered at translateZ 35px) */}
        <div
          className="bg-zinc-950/90 px-3 py-2.5 flex items-center justify-between border-b border-zinc-800 rounded-t-2xl gap-2"
          style={{ transform: 'translateZ(35px)', transformStyle: 'preserve-3d' }}
        >
          {/* Mac Traffic Lights */}
          <div className="flex items-center space-x-1.5 shrink-0" style={{ transform: 'translateZ(50px)' }}>
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block shadow-sm shadow-red-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block shadow-sm shadow-yellow-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block shadow-sm shadow-green-500/50" />
          </div>

          {/* Interactive Tab Switcher Buttons */}
          <div
            className="flex items-center gap-1 bg-zinc-900/90 p-1 rounded-lg border border-zinc-800 text-[11px] font-mono overflow-x-auto scrollbar-none"
            style={{ transform: 'translateZ(45px)' }}
          >
            <button
              onClick={() => setActiveTab('skripsi')}
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 font-semibold whitespace-nowrap ${
                activeTab === 'skripsi'
                  ? 'bg-amber-400 text-zinc-950 shadow-sm font-bold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
              }`}
            >
              <Code className="w-3 h-3" />
              <span>solusi-skripsi.ts</span>
            </button>

            <button
              onClick={() => setActiveTab('custom')}
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 font-semibold whitespace-nowrap ${
                activeTab === 'custom'
                  ? 'bg-amber-400 text-zinc-950 shadow-sm font-bold'
                  : 'text-zinc-400 hover:text-amber-400 hover:bg-zinc-800'
              }`}
            >
              <Lightbulb className="w-3 h-3" />
              <span>custom-request.ts</span>
            </button>

            <button
              onClick={() => setActiveTab('bucin')}
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 font-semibold whitespace-nowrap ${
                activeTab === 'bucin'
                  ? 'bg-rose-500 text-white shadow-sm font-bold'
                  : 'text-zinc-400 hover:text-rose-400 hover:bg-zinc-800'
              }`}
            >
              <Heart className="w-3 h-3" />
              <span>web-bucin.tsx</span>
            </button>
          </div>

          {/* PASSED Pill */}
          <span
            className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-700/50 px-2 py-0.5 rounded-md shadow-md hidden sm:flex items-center gap-1 shrink-0"
            style={{ transform: 'translateZ(60px)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
            ● READY
          </span>
        </div>

        {/* Editor Code Snippet Body */}
        <div
          className="p-5 font-mono text-xs leading-relaxed overflow-x-auto min-h-[290px] flex flex-col justify-between select-none"
          style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }}
        >
          <AnimatePresence mode="wait">
            {/* TAB 1: SKRIPSI */}
            {activeTab === 'skripsi' && (
              <motion.div
                key="code-skripsi"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                <p className="text-zinc-500 text-[11px]">// Bantuan Skripsi &amp; Tugas Web Fullstack</p>

                <div style={{ transform: 'translateZ(40px)' }}>
                  <p>
                    <span className="text-purple-400 font-semibold">const</span>{' '}
                    <span className="text-amber-300 font-bold">mahasiswaStatus</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-300">deadline</span>:{' '}
                    <span className="text-emerald-300 font-medium">&quot;H-3 Sidang / Praktikum&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-300">errorKoding</span>:{' '}
                    <span className="text-emerald-300 font-medium">&quot;Cannot read properties of undefined&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-300">butuhSolusi</span>:{' '}
                    <span className="text-amber-400 font-bold">true</span>
                  </p>
                  <p>&#125;;</p>
                </div>

                <div className="pt-1" style={{ transform: 'translateZ(45px)' }}>
                  <p className="text-purple-400 font-semibold">async function</p>
                  <p className="pl-2">
                    <span className="text-blue-400 font-bold">selesaikanSkripsi</span>() &#123;
                  </p>
                  <div className="pl-6 bg-zinc-950/70 p-2 rounded-lg border border-zinc-800/80 my-1">
                    <p className="text-zinc-400">
                      await CodeloraDev.<span className="text-amber-400 font-bold">bantuKoding</span>(&#123;
                    </p>
                    <p className="pl-4 text-zinc-300">
                      fullSourceCode: <span className="text-emerald-300 font-bold">true</span>,
                    </p>
                    <p className="pl-4 text-zinc-300">
                      penjelasanAlur: <span className="text-emerald-300">&quot;Screen Share 1-on-1&quot;</span>,
                    </p>
                    <p className="pl-4 text-zinc-300">
                      harga: <span className="text-amber-300">&quot;Terjangkau (Bisa Nego)&quot;</span>
                    </p>
                    <p className="text-zinc-400">&#125;);</p>
                  </div>
                  <p className="pl-6 text-emerald-400 font-semibold">
                    return <span className="text-emerald-300">&quot;Sidang Lancar &amp; Lulus A! 🎉&quot;</span>;
                  </p>
                  <p className="pl-2">&#125;</p>
                </div>
              </motion.div>
            )}

            {/* TAB 2: CUSTOM REQUEST */}
            {activeTab === 'custom' && (
              <motion.div
                key="code-custom"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                <p className="text-amber-400/80 text-[11px]">// Custom Application &amp; Unique Web Request</p>

                <div style={{ transform: 'translateZ(40px)' }}>
                  <p>
                    <span className="text-purple-400 font-semibold">const</span>{' '}
                    <span className="text-amber-300 font-bold">ideCustomKamu</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-300">referensi</span>:{' '}
                    <span className="text-emerald-300 font-medium">&quot;Video TikTok / IG / Brief Sendiri&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-300">fiturKustom</span>:[
                    <span className="text-amber-300">&quot;Interactive Game&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;Design Custom&quot;</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-300">bisaNego</span>:{' '}
                    <span className="text-amber-400 font-bold">true</span>
                  </p>
                  <p>&#125;;</p>
                </div>

                <div className="pt-1" style={{ transform: 'translateZ(45px)' }}>
                  <p className="text-purple-400 font-semibold">async function</p>
                  <p className="pl-2">
                    <span className="text-amber-400 font-bold">wujudkanIdeCustom</span>() &#123;
                  </p>
                  <div className="pl-6 bg-zinc-950/70 p-2 rounded-lg border border-amber-500/20 my-1">
                    <p className="text-zinc-400">
                      await CodeloraDev.<span className="text-amber-400 font-bold">bikinDariNol</span>(&#123;
                    </p>
                    <p className="pl-4 text-zinc-300">
                      bebasRequest: <span className="text-emerald-300 font-bold">true</span>,
                    </p>
                    <p className="pl-4 text-zinc-300">
                      freeConsultation: <span className="text-emerald-300">&quot;Wireframe &amp; Desain&quot;</span>
                    </p>
                    <p className="text-zinc-400">&#125;);</p>
                  </div>
                  <p className="pl-6 text-amber-400 font-semibold">
                    return <span className="text-amber-300">&quot;Website Impian Siap Share! ✨🚀&quot;</span>;
                  </p>
                  <p className="pl-2">&#125;</p>
                </div>
              </motion.div>
            )}

            {/* TAB 3: BUCIN */}
            {activeTab === 'bucin' && (
              <motion.div
                key="code-bucin"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                <p className="text-rose-400/80 text-[11px]">// Website Bucin &amp; Interactive Love Gallery</p>

                <div style={{ transform: 'translateZ(40px)' }}>
                  <p>
                    <span className="text-purple-400 font-semibold">const</span>{' '}
                    <span className="text-rose-300 font-bold">kadoBucin</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-300">targetDoi</span>:{' '}
                    <span className="text-rose-300 font-medium">&quot;Spesial Anniversary / Ultah&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-300">fitur</span>:[
                    <span className="text-rose-300">&quot;Music Latar&quot;</span>,{' '}
                    <span className="text-rose-300">&quot;Gallery Photo&quot;</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-300">bikinBaper</span>:{' '}
                    <span className="text-rose-400 font-bold">100%</span>
                  </p>
                  <p>&#125;;</p>
                </div>

                <div className="pt-1" style={{ transform: 'translateZ(45px)' }}>
                  <p className="text-purple-400 font-semibold">async function</p>
                  <p className="pl-2">
                    <span className="text-rose-400 font-bold">surpriseDoi</span>() &#123;
                  </p>
                  <div className="pl-6 bg-zinc-950/70 p-2 rounded-lg border border-rose-500/20 my-1">
                    <p className="text-zinc-400">
                      await CodeloraDev.<span className="text-rose-400 font-bold">bikinRomantis</span>(&#123;
                    </p>
                    <p className="pl-4 text-zinc-300">
                      customLink: <span className="text-emerald-300 font-bold">&quot;namamu-dan-doi.com&quot;</span>
                    </p>
                    <p className="text-zinc-400">&#125;);</p>
                  </div>
                  <p className="pl-6 text-rose-400 font-semibold">
                    return <span className="text-rose-300">&quot;Doi Senang &amp; Terharu! 💖&quot;</span>;
                  </p>
                  <p className="pl-2">&#125;</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating Callout Bottom Footer Bar (Layered at translateZ 50px) */}
        <div
          className={`border-t p-4 rounded-b-2xl flex items-center justify-between backdrop-blur-md transition-colors duration-300 ${
            activeTab === 'custom'
              ? 'bg-amber-500/10 border-amber-400/25'
              : activeTab === 'bucin'
              ? 'bg-rose-500/10 border-rose-400/25'
              : 'bg-amber-400/10 border-amber-400/20'
          }`}
          style={{ transform: 'translateZ(50px)' }}
        >
          <div className="flex items-center gap-2 text-xs font-mono font-bold">
            <span
              className={`w-2.5 h-2.5 rounded-full animate-pulse shadow-sm ${
                activeTab === 'custom'
                  ? 'bg-amber-400 shadow-amber-400'
                  : activeTab === 'bucin'
                  ? 'bg-rose-400 shadow-rose-400'
                  : 'bg-amber-400 shadow-amber-400'
              }`}
            />
            <span className={activeTab === 'bucin' ? 'text-rose-200' : 'text-amber-200'}>
              {activeTab === 'custom'
                ? 'Kirim Brief &amp; Video Referensi'
                : activeTab === 'bucin'
                ? 'Kado Unik Paling Romantis'
                : '98.4% Mahasiswa Puas &amp; Lulus'}
            </span>
          </div>

          <a
            href={getWaLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-xs font-bold underline font-mono flex items-center gap-1 transition-colors group/link ${
              activeTab === 'custom'
                ? 'text-amber-400 hover:text-amber-300'
                : activeTab === 'bucin'
                ? 'text-rose-400 hover:text-rose-300'
                : 'text-amber-400 hover:text-amber-300'
            }`}
          >
            <span>
              {activeTab === 'custom'
                ? 'Konsultasi Ide Custom'
                : activeTab === 'bucin'
                ? 'Pesan Web Bucin'
                : 'Konsultasi Sekarang'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
