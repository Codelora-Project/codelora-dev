'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWhatsAppLink } from '@/components/providers/PublicSettingsProvider';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { ShieldCheck, X, Sparkles } from 'lucide-react';

export default function StickyQuickBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const waLink = useWhatsAppLink(
    undefined,
    "Halo Codelora Dev! Saya sedang melihat website dan ingin konsultasi bantuan tugas web / skripsi koding express."
  );

  useEffect(() => {
    const handleScroll = () => {
      // Show floating sticky bar when user scrolls past 300px (Hero section)
      if (window.scrollY > 300 && !isDismissed) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9990] w-[94%] max-w-2xl"
        >
          <div className="relative bg-zinc-950/95 text-white p-3 sm:p-3.5 rounded-2xl border border-zinc-700/90 shadow-2xl backdrop-blur-xl flex items-center justify-between gap-3 overflow-hidden select-none">
            
            {/* Ambient Accent Light Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-amber-500/10 pointer-events-none" />

            {/* Left Column: Live Admin Status & Tagline */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0 hidden xs:block">
                <span className="w-3 h-3 rounded-full bg-emerald-400 block animate-ping absolute inset-0" />
                <span className="w-3 h-3 rounded-full bg-emerald-400 block relative" />
              </div>

              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] text-amber-400 font-bold">
                  <Sparkles className="w-3 h-3 text-amber-400 shrink-0 hidden sm:inline" />
                  <span className="truncate">CS Online — Balas &lt; 3 Menit</span>
                </div>
                <p className="text-xs font-bold text-zinc-100 truncate">
                  Bantuan Tugas &amp; Skripsi Web Express
                </p>
              </div>
            </div>

            {/* Right Column: Order CTA & Dismiss */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-lg transition-all border border-amber-300 whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" fill="currentColor" />
                <span className="hidden sm:inline">Konsultasi Express</span>
                <span className="sm:hidden">Chat WA</span>
              </a>

              <button
                onClick={() => setIsDismissed(true)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                title="Tutup Bar Sticky"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
