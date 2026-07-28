'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Product } from '@/types';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { Code, Heart, ArrowRight, Clock, Play } from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

interface ProductCardProps {
  product: Product;
  onOpenDemo?: (product: Product) => void;
}

export default function ProductCard({ product, onOpenDemo }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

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
  const waLink = buildWhatsAppLink(product.judul);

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
            : 'border-zinc-200 hover:border-rose-300'
        }`}
      >
        <div>
          {/* IDE Editor Header Style for Academic Items */}
          {isAcademic ? (
            <div
              className="bg-zinc-900 text-zinc-300 px-4 py-2.5 flex items-center justify-between text-xs font-mono border-b border-zinc-800"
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
          ) : (
            <div
              className="bg-gradient-to-r from-rose-50 to-pink-50 text-rose-700 px-4 py-2.5 flex items-center justify-between text-xs font-mono border-b border-rose-100"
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
          )}

          {/* Thumbnail Image Container */}
          <div className="relative h-44 w-full overflow-hidden bg-zinc-100" style={{ transform: 'translateZ(15px)' }}>
            <img
              src={product.thumbnail}
              alt={product.judul}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            
            {/* Live Demo Trigger Button Top-Right Badge */}
            {onOpenDemo && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDemo(product);
                }}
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

            <p className="text-xs text-zinc-600 line-clamp-2 leading-relaxed mb-4">
              {product.deskripsi}
            </p>

            {/* Key Features Bullet List */}
            <ul className="space-y-1.5 mb-4">
              {product.fitur.slice(0, 3).map((fiturItem, idx) => (
                <li key={idx} className="text-xs text-zinc-700 flex items-start gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${isAcademic ? 'bg-amber-500' : 'bg-rose-400'}`} />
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
        <div className="p-5 pt-0 flex items-center gap-2 mt-auto" style={{ transform: 'translateZ(35px)' }}>
          {onOpenDemo && (
            <button
              onClick={() => onOpenDemo(product)}
              className="flex-1 flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors border border-amber-300"
            >
              <Play className="w-3 h-3 fill-amber-700 text-amber-700" />
              <span>Live Demo</span>
            </button>
          )}

          <Link
            href={`/produk/${product.id}`}
            className="flex-1 flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-semibold text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors border border-zinc-200"
          >
            <span>Detail</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-1 px-3 py-2 text-xs font-bold text-white rounded-lg shadow-sm transition-colors ${
              isAcademic
                ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/20 text-zinc-950'
                : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20 text-white'
            }`}
          >
            <WhatsAppIcon className="w-3.5 h-3.5" fill="currentColor" />
            <span>WA</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
