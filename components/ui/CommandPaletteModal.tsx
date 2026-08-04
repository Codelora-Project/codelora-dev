'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/types';
import { playClickSound } from '@/lib/audio';
import { getProductDemoUrl } from '@/lib/utils';
import PublicImage from './PublicImage';
import { Search, X, Briefcase, Code, Heart, Play, ArrowRight, Sparkles } from 'lucide-react';

interface CommandPaletteModalProps {
  products: Product[];
  isOpen: boolean;
  onClose: () => void;
  onOpenDemo?: (product: Product) => void;
}

export default function CommandPaletteModal({
  products,
  isOpen,
  onClose,
  onOpenDemo,
}: CommandPaletteModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Close on ESC key or Ctrl+K toggle
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Trigger open via custom event if needed
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Reset query on open
  useEffect(() => {
    if (isOpen) {
      // Reset input setiap dialog dibuka.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    searchRef.current?.focus();

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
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
    window.addEventListener('keydown', trapFocus);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', trapFocus);
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return products;
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.judul.toLowerCase().includes(q) ||
        p.deskripsi.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.slug.toLowerCase().includes(q),
    );
  }, [products, query]);

  const handleSelectProduct = (product: Product) => {
    playClickSound();
    onClose();
    router.push(`/produk/${product.slug}`);
  };

  const handleTriggerDemo = (product: Product) => {
    playClickSound();
    onClose();
    if (onOpenDemo) {
      onOpenDemo(product);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-start justify-center pt-16 sm:pt-24 p-4 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian produk"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Command Palette Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="relative w-full max-w-2xl bg-zinc-950 text-white rounded-2xl border border-zinc-700/80 shadow-2xl overflow-hidden z-10 select-none flex flex-col max-h-[80vh]"
        >
          {/* Header Bar with Search Input */}
          <div className="p-3.5 border-b border-zinc-800 flex items-center justify-between gap-3 bg-zinc-900/90">
            <div className="flex items-center gap-2.5 flex-grow">
              <Search className="w-4 h-4 text-amber-400 shrink-0" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Ketik kata kunci (Next.js, Skripsi, Mentoring, Bucin...)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-0 outline-none text-xs sm:text-sm font-mono text-white placeholder:text-zinc-500"
              />
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono font-bold text-zinc-400 bg-zinc-800 border border-zinc-700 rounded">
                ESC
              </kbd>
              <button
                onClick={onClose}
                aria-label="Tutup pencarian"
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Product List Content */}
          <div className="p-3 overflow-y-auto flex-grow space-y-2 font-mono text-xs">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-zinc-900/80 hover:bg-zinc-900 p-3 rounded-xl border border-zinc-800/80 hover:border-amber-400/40 transition-all flex items-center justify-between gap-3"
                >
                  <div
                    onClick={() => handleSelectProduct(product)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleSelectProduct(product);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="flex items-center gap-3 min-w-0 cursor-pointer flex-grow"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-zinc-800 border border-zinc-700">
                      <PublicImage
                        src={product.thumbnail}
                        alt={product.judul}
                        sizes="48px"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        {product.kategori === 'akademik' ? (
                          <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[9px] font-bold px-1.5 py-0.2 rounded shrink-0 flex items-center gap-1">
                            <Code className="w-2.5 h-2.5 text-amber-400" />
                            AKADEMIK
                          </span>
                        ) : product.kategori === 'kreatif_lainnya' ? (
                          <span className="bg-rose-500/20 text-rose-300 border border-rose-400/30 text-[9px] font-bold px-1.5 py-0.2 rounded shrink-0 flex items-center gap-1">
                            <Heart className="w-2.5 h-2.5 text-rose-400" />
                            KREATIF
                          </span>
                        ) : (
                          <span className="flex shrink-0 items-center gap-1 rounded border border-sky-400/30 bg-sky-500/20 px-1.5 py-0.5 text-[9px] font-bold text-sky-300">
                            <Briefcase className="h-2.5 w-2.5 text-sky-400" />
                            LAYANAN UMUM
                          </span>
                        )}
                        <span className="text-zinc-400 text-[10px] truncate">{product.harga_mulai_dari}</span>
                      </div>

                      <h4 className="font-bold text-xs text-white group-hover:text-amber-400 transition-colors truncate">
                        {product.judul}
                      </h4>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {onOpenDemo && getProductDemoUrl(product) && (
                      <button
                        onClick={() => handleTriggerDemo(product)}
                        className="bg-amber-400/20 hover:bg-amber-400 hover:text-zinc-950 text-amber-300 border border-amber-400/40 text-[10px] font-bold px-2 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                        title="Buka Live Demo Modal"
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                        <span className="hidden sm:inline">Demo</span>
                      </button>
                    )}

                    <button
                      onClick={() => handleSelectProduct(product)}
                      className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700 text-[10px] font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                    >
                      <span>Detail</span>
                      <ArrowRight className="w-3 h-3 text-zinc-400" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-zinc-500 space-y-2">
                <Search className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-xs">Tidak ada modul yang cocok dengan kata kunci &quot;{query}&quot;.</p>
              </div>
            )}
          </div>

          {/* Footer Keyboard Hints Bar */}
          <div className="bg-zinc-950 px-4 py-2.5 border-t border-zinc-800 flex items-center justify-between text-[10px] font-mono text-zinc-500 shrink-0">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-zinc-800 text-zinc-400 rounded">Ctrl</kbd> +{' '}
                <kbd className="px-1.5 py-0.5 bg-zinc-800 text-zinc-400 rounded">K</kbd> Toggle Palette
              </span>
            </div>

            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Sparkles className="w-3 h-3" />
              <span>Codelora Dev Quick Finder</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
