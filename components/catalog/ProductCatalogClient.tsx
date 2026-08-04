'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { BookOpen, Briefcase, Heart, Search, SlidersHorizontal, Terminal } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import CustomRequestSection from '@/components/sections/CustomRequestSection';
import { useLiveDemoModal } from '@/hooks/useLiveDemoModal';
import type { Product, ProductCategory } from '@/types';
import { usePublicSettings } from '@/components/providers/PublicSettingsProvider';
import { isProductCategory } from '@/lib/product-categories';

const LiveDemoModal = dynamic(() => import('@/components/ui/LiveDemoModal'), { ssr: false });

export default function ProductCatalogClient({ products }: { products: Product[] }) {
  const content = usePublicSettings().contentConfig.sections.catalog;
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get('kategori');
  const initialCategory: ProductCategory | 'semua' = isProductCategory(requestedCategory)
    ? requestedCategory
    : 'semua';
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'semua'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const { demoProduct, isOpen, openDemo, closeDemo } = useLiveDemoModal();

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = activeCategory === 'semua' || product.kategori === activeCategory;
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !query ||
          product.judul.toLowerCase().includes(query) ||
          product.deskripsi.toLowerCase().includes(query) ||
          product.tags.some((tag) => tag.toLowerCase().includes(query));
        return matchesCategory && matchesSearch;
      }),
    [activeCategory, products, searchQuery],
  );

  return (
    <div className="min-h-screen bg-stone-100 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-600">
            <Terminal className="h-3.5 w-3.5" /> {content.eyebrow}
          </div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 sm:text-5xl">{content.title}</h1>
          <p className="text-sm text-zinc-600">{content.description}</p>
        </div>

        <div className="mb-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm md:flex-row">
          <div className="flex w-full items-center gap-2 overflow-x-auto pb-2 md:w-auto md:pb-0">
            <button
              onClick={() => setActiveCategory('semua')}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold ${activeCategory === 'semua' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600'}`}
            >
              Semua Produk{' '}
              <span className="rounded-full bg-zinc-700 px-1.5 text-[10px] text-zinc-200">
                {products.length}
              </span>
            </button>
            <button
              onClick={() => setActiveCategory('akademik')}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold ${activeCategory === 'akademik' ? 'border-amber-500 bg-amber-500 text-zinc-950' : 'border-amber-200 bg-amber-50 text-amber-800'}`}
            >
              <BookOpen className="h-3.5 w-3.5" /> Akademik &amp; Edu
            </button>
            <button
              onClick={() => setActiveCategory('kreatif_lainnya')}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold ${activeCategory === 'kreatif_lainnya' ? 'border-rose-500 bg-rose-500 text-white' : 'border-rose-200 bg-rose-50 text-rose-800'}`}
            >
              <Heart className="h-3.5 w-3.5" /> Produk Kreatif
            </button>
            <button
              onClick={() => setActiveCategory('layanan_umum')}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold ${activeCategory === 'layanan_umum' ? 'border-sky-600 bg-sky-600 text-white' : 'border-sky-200 bg-sky-50 text-sky-800'}`}
            >
              <Briefcase className="h-3.5 w-3.5" /> Layanan Umum
            </button>
          </div>
          <label className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari layanan…"
              className="w-full rounded-xl border border-zinc-200 bg-stone-50 py-2 pl-9 pr-4 text-xs outline-none focus:border-amber-500"
            />
          </label>
        </div>

        {filteredProducts.length ? (
          <div className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <ProductCard product={product} onOpenDemo={openDemo} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="mx-auto my-12 max-w-md space-y-4 rounded-2xl border border-zinc-200 bg-white p-12 text-center shadow-sm">
            <SlidersHorizontal className="mx-auto h-10 w-10 text-zinc-300" />
            <h3 className="font-bold text-zinc-800">Tidak ada produk ditemukan</h3>
            <p className="text-xs text-zinc-500">Coba kata kunci atau kategori lain.</p>
            <button
              onClick={() => {
                setActiveCategory('semua');
                setSearchQuery('');
              }}
              className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold"
            >
              Reset Filter
            </button>
          </div>
        )}
        <CustomRequestSection />
      </div>
      {isOpen && <LiveDemoModal product={demoProduct} isOpen onClose={closeDemo} />}
    </div>
  );
}
