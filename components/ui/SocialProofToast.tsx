'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import type { Testimonial } from '@/types';

export default function SocialProofToast({ testimonials }: { testimonials: Testimonial[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!testimonials.length) return;
    const initialTimer = window.setTimeout(() => setIsVisible(true), 4500);
    const interval = window.setInterval(() => {
      setIsVisible(false);
      window.setTimeout(() => {
        setCurrentIndex((previous) => (previous + 1) % testimonials.length);
        setIsVisible(true);
      }, 450);
    }, 12000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [testimonials.length]);

  const testimonial = testimonials[currentIndex];
  if (!testimonial) return null;

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="relative flex w-[340px] items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xl"
          >
            <div className="rounded-full bg-emerald-500 p-2 text-white">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div className="min-w-0 space-y-1 pr-4 text-xs">
              <div className="font-bold text-zinc-900">
                {testimonial.nama_pembeli}{' '}
                <span className="font-normal text-zinc-400">({testimonial.role})</span>
              </div>
              <p className="line-clamp-2 leading-relaxed text-zinc-600">“{testimonial.isi_testimoni}”</p>
              <span className="block pt-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                Testimoni terverifikasi
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              aria-label="Tutup testimoni"
              className="absolute right-2 top-2 rounded p-1 text-zinc-400 hover:bg-zinc-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
