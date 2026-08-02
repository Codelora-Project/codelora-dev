'use client';

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import ProductCard from '@/components/ui/ProductCard';
import { useLiveDemoModal } from '@/hooks/useLiveDemoModal';
import { BookOpen, Sparkles, ArrowRight } from 'lucide-react';
import type { Product } from '@/types';

const LiveDemoModal = dynamic(() => import('@/components/ui/LiveDemoModal'), { ssr: false });

export default function FeaturedCatalogSection({ products }: { products: Product[] }) {
  const { demoProduct, isOpen, openDemo, closeDemo } = useLiveDemoModal();

  // Select featured items (mostly Academic & Edu)
  const featuredProducts = products.filter((p) => p.unggulan);

  return (
    <section className="py-16 md:py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full mb-3 border border-amber-200">
              <BookOpen className="w-3.5 h-3.5" />
              <span>KATALOG UNGGULAN (FASE 1)</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
              Layanan &amp; Bantuan Akademik Terpopuler
            </h2>
            <p className="text-sm text-zinc-600 max-w-xl mt-2">
              Dipercaya ratusan mahasiswa untuk menyelesaikan skripsi web, tugas praktikum, hingga sesi
              mentoring koding 1-on-1 dengan harga terjangkau.
            </p>
          </div>

          <Link
            href="/produk"
            className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold font-mono px-5 py-3 rounded-xl transition-all shadow-md shrink-0 self-start md:self-auto"
          >
            <span>Lihat Semua Katalog</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>

        {/* Product Cards Grid with 3D Tilt */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <ProductCard product={product} onOpenDemo={openDemo} />
            </motion.div>
          ))}
        </div>

        {/* Secondary Banner linking to Creative Category */}
        <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold text-zinc-900 flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span>Mencari Produk Kreatif Pelengkap?</span>
            </h3>
            <p className="text-xs text-zinc-600 max-w-lg">
              Kami juga menyediakan pembuatan website bucin romantis, kado ultah digital interaktif, dan
              undangan digital unik.
            </p>
          </div>
          <Link
            href="/produk?kategori=kreatif_lainnya"
            className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-lg border border-rose-200 transition-colors shrink-0"
          >
            Cek Katalog Kreatif →
          </Link>
        </div>
      </div>

      {/* Live Demo Modal Window */}
      {isOpen && <LiveDemoModal product={demoProduct} isOpen onClose={closeDemo} />}
    </section>
  );
}
