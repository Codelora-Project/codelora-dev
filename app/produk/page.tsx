'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { productsData } from '@/data/products';
import ProductCard from '@/components/ui/ProductCard';
import LiveDemoModal from '@/components/ui/LiveDemoModal';
import CustomRequestSection from '@/components/sections/CustomRequestSection';
import { useLiveDemoModal } from '@/hooks/useLiveDemoModal';
import { ProductCategory } from '@/types';
import { BookOpen, Heart, Search, SlidersHorizontal, Terminal } from 'lucide-react';

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('kategori') as ProductCategory) || 'semua';

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { demoProduct, isOpen, openDemo, closeDemo } = useLiveDemoModal();

  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      // Category filter
      const matchesCategory =
        activeCategory === 'semua' || product.kategori === activeCategory;

      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        product.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.deskripsi.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="py-12 md:py-20 bg-stone-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title & Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            <Terminal className="w-3.5 h-3.5 text-amber-500" />
            <span>KATALOG SERVICE &amp; PRODUK CODELORA DEV</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight">
            Semua Layanan Akademik &amp; Produk Kreatif
          </h1>
          <p className="text-sm text-zinc-600">
            Temukan solusi tugas web, skripsi fullstack, mentoring koding 1-on-1, hingga kado ultah digital interaktif dalam satu katalog terpusat.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveCategory('semua')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeCategory === 'semua'
                  ? 'bg-zinc-900 text-white shadow-md'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              <span>Semua Produk</span>
              <span className="bg-zinc-700 text-zinc-200 text-[10px] font-mono px-1.5 py-0.2 rounded-full">
                {productsData.length}
              </span>
            </button>

            <button
              onClick={() => setActiveCategory('akademik')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeCategory === 'akademik'
                  ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Akademik &amp; Edu (Utama)</span>
            </button>

            <button
              onClick={() => setActiveCategory('kreatif_lainnya')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeCategory === 'kreatif_lainnya'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                  : 'bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200'
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Produk Kreatif Pelengkap</span>
            </button>
          </div>

          {/* Live Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari tugas / skripsi / bucin..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-stone-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-amber-500 text-zinc-900 placeholder:text-zinc-400"
            />
          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <ProductCard
                  product={product}
                  onOpenDemo={openDemo}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-zinc-200 shadow-sm max-w-md mx-auto my-12 space-y-4">
            <SlidersHorizontal className="w-10 h-10 text-zinc-300 mx-auto" />
            <h3 className="text-base font-bold text-zinc-800">Tidak ada produk ditemukan</h3>
            <p className="text-xs text-zinc-500">
              Coba gunakan kata kunci pencarian lain atau ganti opsi filter kategori.
            </p>
            <button
              onClick={() => {
                setActiveCategory('semua');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-zinc-950 text-xs font-bold rounded-lg transition-colors"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Custom Request Banner Section */}
        <CustomRequestSection />

      </div>

      {/* Live Demo Modal Window */}
      <LiveDemoModal
        product={demoProduct}
        isOpen={isOpen}
        onClose={closeDemo}
      />
    </div>
  );
}

export default function AllProductsPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs font-mono text-zinc-500">Memuat Katalog Codelora Dev...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
