'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/types';
import { usePublicSettings, useWhatsAppLink } from '@/components/providers/PublicSettingsProvider';
import { renderMessageTemplate } from '@/lib/whatsapp';
import { getProductDemoUrl } from '@/lib/utils';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { X, Layers, Database, CheckCircle2, Play, RotateCw, MousePointer, Sparkles } from 'lucide-react';

interface LiveDemoModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function LiveDemoModal({ product, isOpen, onClose }: LiveDemoModalProps) {
  const settings = usePublicSettings();
  const [activeTab, setActiveTab] = useState<'demo' | 'specs'>('demo');
  const [interactiveIframe, setInteractiveIframe] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const targetDemoUrl = product ? getProductDemoUrl(product) : '';
  const canEmbedDemo = Boolean(targetDemoUrl);
  const waLink = useWhatsAppLink(
    undefined,
    renderMessageTemplate(settings.contentConfig.whatsappTemplates.liveDemo, {
      product_title: product?.judul,
      demo_url: targetDemoUrl,
    }),
  );

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!product || !isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Live demo ${product.judul}`}
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* 3D Browser Window Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="relative w-full max-w-5xl bg-zinc-900 rounded-2xl border border-zinc-700/80 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[95vh]"
        >
          {/* macOS Window Header Bar */}
          <div className="bg-zinc-950 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-zinc-800 flex items-center justify-between gap-2 sm:gap-3 shrink-0">
            {/* Traffic Lights */}
            <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
              <button
                onClick={onClose}
                aria-label="Tutup live demo"
                className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center group"
                title="Tutup Modal"
              >
                <X className="w-2 h-2 text-red-950 opacity-0 group-hover:opacity-100 font-bold" />
              </button>
              <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
            </div>

            {/* Address Bar URL with Direct Link Button */}
            <div className="flex-grow max-w-lg bg-zinc-900/90 border border-zinc-800 rounded-lg px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-mono text-zinc-300 flex items-center justify-between gap-1.5 sm:gap-2 shadow-inner min-w-0">
              <div className="flex items-center gap-1.5 min-w-0 truncate">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="text-amber-400 font-bold truncate">{targetDemoUrl}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => setIframeKey((prev) => prev + 1)}
                  className="text-zinc-400 hover:text-white p-0.5 rounded transition-colors"
                  title="Reload Live Preview"
                >
                  <RotateCw className="w-3 h-3" />
                </button>
                <a
                  href={targetDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-400 hover:bg-amber-300 text-zinc-950 px-2 py-0.5 rounded font-bold flex items-center gap-1 text-[10px] sm:text-[11px] transition-colors whitespace-nowrap"
                  title="Buka Live Site di Tab Baru"
                >
                  <span>Buka Live ↗</span>
                </a>
              </div>
            </div>

            {/* Close Button */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={onClose}
                aria-label="Tutup live demo"
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          {/* Modal Tab Switcher Bar */}
          <div className="bg-zinc-900/90 border-b border-zinc-800 px-2.5 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-mono shrink-0">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveTab('demo')}
                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg font-bold transition-all flex items-center gap-1 whitespace-nowrap ${
                  activeTab === 'demo'
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                <Play className="w-3 h-3 text-amber-400 shrink-0" />
                <span className="hidden sm:inline">Live Preview Window</span>
                <span className="sm:hidden">Preview</span>
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg font-bold transition-all flex items-center gap-1 whitespace-nowrap ${
                  activeTab === 'specs'
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                <Layers className="w-3 h-3 text-amber-400 shrink-0" />
                <span className="hidden sm:inline">Fitur &amp; Spesifikasi</span>
                <span className="sm:hidden">Spesifikasi</span>
              </button>
            </div>

            {/* Toggle Interactive Mode / Cursor Protection */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setInteractiveIframe(!interactiveIframe)}
                className={`px-2 sm:px-2.5 py-1 rounded-md border text-[10px] sm:text-[11px] font-mono font-bold flex items-center gap-1 transition-all whitespace-nowrap ${
                  interactiveIframe
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                    : 'bg-zinc-800 text-zinc-300 border-zinc-700 hover:text-white'
                }`}
                title="Aktifkan/Matikan Mode Klik Langsung pada Iframe"
              >
                <MousePointer className="w-3 h-3 text-amber-400 shrink-0" />
                <span className="hidden md:inline">
                  {interactiveIframe ? 'Mode Klik Langsung: AKTIF' : 'Mode Smooth Cursor'}
                </span>
                <span className="md:inline hidden sm:hidden">Klik: {interactiveIframe ? 'ON' : 'OFF'}</span>
                <span className="sm:hidden">{interactiveIframe ? 'Klik: ON' : 'Cursor'}</span>
              </button>
            </div>
          </div>

          {/* Modal Body Container */}
          <div className="p-2 sm:p-5 overflow-y-auto flex-grow bg-zinc-950/80">
            {activeTab === 'demo' ? (
              <div className="w-full mx-auto transition-all duration-300">
                {/* --- ACTUAL LIVE IFRAME PREVIEW CONTAINER --- */}
                <div
                  className="relative h-[400px] sm:h-[520px] w-full rounded-xl overflow-hidden border border-zinc-800 bg-white shadow-2xl group"
                  style={{ cursor: 'auto' }}
                >
                  {/* Actual Embedded Live Website Iframe */}
                  {canEmbedDemo ? (
                    <iframe
                      key={iframeKey}
                      src={targetDemoUrl}
                      title={product.judul}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full border-0 transition-opacity duration-300 ${
                        interactiveIframe
                          ? 'pointer-events-auto'
                          : 'pointer-events-auto sm:pointer-events-none'
                      }`}
                      sandbox="allow-scripts allow-forms allow-popups"
                    />
                  ) : (
                    <div className="grid h-full place-items-center bg-zinc-950 p-8 text-center">
                      <div className="max-w-md space-y-3">
                        <p className="font-mono text-sm font-bold text-amber-300">
                          Preview iframe dinonaktifkan
                        </p>
                        <p className="text-xs leading-relaxed text-zinc-400">
                          URL demo tidak tersedia atau tidak menggunakan HTTPS.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Cursor Protection Layer & Quick Click Banner */}
                  {canEmbedDemo && !interactiveIframe && (
                    <div
                      onClick={() => setInteractiveIframe(true)}
                      className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-start justify-center pt-3 sm:pt-4 pointer-events-auto cursor-pointer"
                    >
                      <span className="bg-zinc-950/90 text-amber-400 border border-amber-400/50 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-bold shadow-xl flex items-center gap-1 sm:gap-1.5 backdrop-blur-md">
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        <span>Klik di sini untuk interaksi klik langsung</span>
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-[10px] sm:text-[11px] text-zinc-500 font-mono text-center mt-1.5 sm:mt-2">
                  *Buka langsung di tab baru via tombol{' '}
                  <strong className="text-amber-400">Buka Live ↗</strong> jika halaman dibatasi oleh browser.
                </p>
              </div>
            ) : (
              /* --- TECH SPECS & ARCHITECTURE TAB --- */
              <div className="space-y-4 sm:space-y-6 text-xs text-zinc-300">
                <div className="bg-zinc-900 p-3.5 sm:p-5 rounded-2xl border border-zinc-800 space-y-3 sm:space-y-4">
                  <h4 className="font-bold text-xs sm:text-sm text-white font-mono flex items-center gap-2 border-b border-zinc-800 pb-2.5">
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span>Daftar Deliverables &amp; Fitur yang didapatkan:</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                    {product.fitur.map((fiturItem, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 bg-zinc-950 p-2 sm:p-2.5 rounded-xl border border-zinc-800/80"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{fiturItem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges & Direct Demo URL */}
                <div className="bg-zinc-900 p-3.5 sm:p-5 rounded-2xl border border-zinc-800 space-y-3">
                  <h4 className="font-bold text-xs sm:text-sm text-white font-mono flex items-center gap-2">
                    <Database className="w-4 h-4 text-amber-400" />
                    <span>Tautan Demo Langsung &amp; Stack Teknologi:</span>
                  </h4>
                  <p className="text-xs text-zinc-400 font-mono truncate">
                    Live Demo Link:{' '}
                    <a
                      href={targetDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-400 hover:underline font-bold"
                    >
                      {targetDemoUrl} ↗
                    </a>
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                    {product.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-amber-400/10 text-amber-300 border border-amber-400/30 px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-bold"
                      >
                        #{tag}
                      </span>
                    ))}
                    {product.highlightBadges.map((badge) => (
                      <span
                        key={badge}
                        className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-bold"
                      >
                        ✔ {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Direct WA Action */}
          <div className="bg-zinc-950 px-3 sm:px-6 py-2.5 sm:py-3.5 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center justify-between w-full sm:w-auto text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-zinc-300 font-bold text-[11px] sm:text-xs">
                  Mulai: <strong className="text-amber-400 font-mono">{product.harga_mulai_dari}</strong>
                </span>
                {product.nego && (
                  <span className="text-emerald-400 text-[10px] sm:text-[11px]">(Bisa Nego)</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <a
                href={targetDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-zinc-700 text-xs font-mono font-bold text-amber-400 hover:text-amber-300 hover:bg-zinc-800 transition-colors shrink-0 flex items-center justify-center gap-1"
                title="Buka Link Demo di Tab Baru"
              >
                <span>Buka Link ↗</span>
              </a>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-grow sm:flex-grow-0 flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl shadow-lg transition-all border border-amber-300 shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" fill="currentColor" />
                <span>Pesan via WA</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
