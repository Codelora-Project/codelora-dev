'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { productsData } from '@/data/products';
import { Product } from '@/types';
import { playClickSound } from '@/lib/audio';
import {
  Search,
  X,
  Code,
  Heart,
  Play,
  ArrowRight,
  Sparkles,
  Command,
  BookOpen,
} from 'lucide-react';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDemo?: (product: Product) => void;
}

export default function CommandPaletteModal({
  isOpen,
  onClose,
  onOpenDemo,
}: CommandPaletteModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');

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

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return productsData;
    const q = query.toLowerCase();
    return productsData.filter(
      (p) =>
        p.judul.toLowerCase().includes(q) ||
        p.deskripsi.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.slug.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSelectProduct = (productId: string) => {
    playClickSound();
    onClose();
    router.push(`/produk/${productId}`);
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
                type="text"
                autoFocus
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
                    onClick={() => handleSelectProduct(product.id)}
                    className="flex items-center gap-3 min-w-0 cursor-pointer flex-grow"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-zinc-800 border border-zinc-700">
                      <img
                        src={product.thumbnail}
                        alt={product.judul}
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
                        ) : (
                          <span className="bg-rose-500/20 text-rose-300 border border-rose-400/30 text-[9px] font-bold px-1.5 py-0.2 rounded shrink-0 flex items-center gap-1">
                            <Heart className="w-2.5 h-2.5 text-rose-400" />
                            KREATIF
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
                    {onOpenDemo && (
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
                      onClick={() => handleSelectProduct(product.id)}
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
                <kbd className="px-1.5 py-0.5 bg-zinc-800 text-zinc-400 rounded">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 bg-zinc-800 text-zinc-400 rounded">K</kbd> Toggle Palette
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
