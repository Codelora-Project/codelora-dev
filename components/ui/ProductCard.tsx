'use client';

import React, { useRef, memo } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Product } from '@/types';
import { Briefcase, Code, Heart, ArrowRight, Clock, Play } from 'lucide-react';
import { getOptimizedImageUrl, getProductDemoUrl } from '@/lib/utils';
import { playClickSound } from '@/lib/audio';
import PublicImage from './PublicImage';

interface ProductCardProps {
  product: Product;
  onOpenDemo?: (product: Product) => void;
}

function ProductCardComponent({ product, onOpenDemo }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const hasLiveDemo = Boolean(getProductDemoUrl(product));

  // Motion values for mouse movement
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for rotation with optimal damping
  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });

  // Map mouse offsets relative to card center to rotate angles (-7 deg to 7 deg)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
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

  const isAcademic = product.kategori === 'akademik';
  const isCreative = product.kategori === 'kreatif_lainnya';
  const optimizedThumbnail = getOptimizedImageUrl(product.thumbnail, 600, 400, 80);

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className={`group relative flex flex-col justify-between h-full rounded-2xl overflow-hidden border bg-white shadow-md hover:shadow-xl transition-shadow ${
          isAcademic
            ? 'border-zinc-200 hover:border-amber-400'
            : isCreative
              ? 'border-zinc-200 hover:border-rose-300'
              : 'border-zinc-200 hover:border-sky-400'
        }`}
      >
        <div>
          {/* IDE Editor Header Style for Academic Items */}
          {isAcademic ? (
            <div
              className="bg-zinc-900 text-zinc-300 px-4 py-2.5 flex items-center justify-between text-xs font-mono border-b border-zinc-800 select-none"
              style={{ transform: 'translateZ(20px)' }}
            >
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
                <span className="text-zinc-400 ml-2 font-semibold flex items-center gap-1.5 truncate max-w-[150px]">
                  <Code className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  {product.slug}.tsx
                </span>
              </div>
              <span className="bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded text-[10px] font-bold border border-amber-400/30 shrink-0">
                AKADEMIK &amp; EDU
              </span>
            </div>
          ) : isCreative ? (
            <div
              className="bg-gradient-to-r from-rose-50 to-pink-50 text-rose-700 px-4 py-2.5 flex items-center justify-between text-xs font-mono border-b border-rose-100 select-none"
              style={{ transform: 'translateZ(20px)' }}
            >
              <div className="flex items-center space-x-1.5 font-semibold truncate max-w-[160px]">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse shrink-0" />
                <span className="truncate">{product.slug}</span>
              </div>
              <span className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded text-[10px] font-bold border border-rose-200 shrink-0">
                PRODUK KREATIF
              </span>
            </div>
          ) : (
            <div
              className="flex select-none items-center justify-between border-b border-sky-100 bg-sky-50 px-4 py-2.5 font-mono text-xs text-sky-800"
              style={{ transform: 'translateZ(20px)' }}
            >
              <div className="flex max-w-[160px] items-center space-x-1.5 truncate font-semibold">
                <Briefcase className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                <span className="truncate">{product.slug}</span>
              </div>
              <span className="shrink-0 rounded border border-sky-200 bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800">
                LAYANAN UMUM
              </span>
            </div>
          )}

          {/* Thumbnail Image Container */}
          <div
            className="relative h-44 w-full overflow-hidden bg-zinc-100"
            style={{ transform: 'translateZ(15px)' }}
          >
            <PublicImage
              src={optimizedThumbnail}
              alt={product.judul}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Live Demo Trigger Button Top-Right Badge */}
            {onOpenDemo && hasLiveDemo && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSound();
                  onOpenDemo(product);
                }}
                aria-label={`Buka Live Demo ${product.judul}`}
                className="absolute top-3 right-3 bg-zinc-950/90 text-amber-400 border border-amber-400/40 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg shadow-xl flex items-center gap-1 backdrop-blur-md hover:bg-amber-400 hover:text-zinc-950 transition-colors z-20"
                style={{ transform: 'translateZ(40px)' }}
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Live Demo</span>
              </button>
            )}

            {/* Price Tag Badge */}
            <div
              className="absolute bottom-3 left-3 right-3 flex items-center justify-between"
              style={{ transform: 'translateZ(30px)' }}
            >
              <div className="bg-zinc-900/90 text-white backdrop-blur-md px-3 py-1 rounded-lg text-sm font-bold shadow-lg flex items-center gap-1.5 border border-white/10">
                <span className="text-amber-400 font-mono text-xs">Mulai</span>
                <span className="text-white">{product.harga_mulai_dari}</span>
              </div>
              {product.nego && (
                <span className="bg-emerald-500/90 text-white backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-white/20">
                  Bisa Nego
                </span>
              )}
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5" style={{ transform: 'translateZ(25px)' }}>
            <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2 font-mono">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>Estimasi: {product.estimasi}</span>
            </div>

            <h3 className="text-base font-bold text-zinc-900 group-hover:text-amber-600 transition-colors line-clamp-1 mb-2">
              {product.judul}
            </h3>

            <p className="text-xs text-zinc-600 line-clamp-2 leading-relaxed mb-4">{product.deskripsi}</p>

            {/* Key Features Bullet List */}
            <ul className="space-y-1.5 mb-4">
              {product.fitur.slice(0, 3).map((fiturItem, idx) => (
                <li key={idx} className="text-xs text-zinc-700 flex items-start gap-2">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${isAcademic ? 'bg-amber-500' : isCreative ? 'bg-rose-400' : 'bg-sky-500'}`}
                  />
                  <span>{fiturItem}</span>
                </li>
              ))}
            </ul>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-2">
              {product.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-mono bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-md border border-zinc-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-5 pt-0 flex items-center gap-2.5 mt-auto" style={{ transform: 'translateZ(35px)' }}>
          {onOpenDemo && hasLiveDemo && (
            <button
              onClick={() => {
                playClickSound();
                onOpenDemo(product);
              }}
              aria-label={`Lihat Live Demo ${product.judul}`}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold text-amber-950 bg-amber-300 hover:bg-amber-400 rounded-xl transition-all shadow-sm border border-amber-400"
            >
              <Play className="w-3.5 h-3.5 fill-amber-950 text-amber-950" />
              <span>Live Demo</span>
            </button>
          )}

          <Link
            href={`/produk/${product.slug}`}
            onClick={playClickSound}
            aria-label={`Rincian Detail ${product.judul}`}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-xl transition-colors border border-zinc-300"
          >
            <span>Detail Produk</span>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default memo(ProductCardComponent);
