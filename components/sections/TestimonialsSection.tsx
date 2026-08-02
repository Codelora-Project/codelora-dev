'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Testimonial } from '@/types';
import { Star, Quote, CheckCircle2, UserCheck } from 'lucide-react';

function Testimonial3DCard({ testi }: { testi: Testimonial }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 250, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 250, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: '1000px' }}>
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
        transition={{ duration: 0.2 }}
        className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-md flex flex-col justify-between hover:shadow-xl hover:border-amber-400/60 transition-all relative overflow-hidden group"
      >
        {/* Floating 3D Background Quote Icon */}
        <Quote
          className="absolute top-4 right-4 w-12 h-12 text-amber-500/10 group-hover:text-amber-500/20 transition-colors pointer-events-none"
          style={{ transform: 'translateZ(30px)' }}
        />

        <div style={{ transform: 'translateZ(25px)' }}>
          {/* Rating Stars */}
          <div className="flex items-center space-x-1 mb-4" style={{ transform: 'translateZ(35px)' }}>
            {[...Array(testi.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>

          {/* Quote Content */}
          <p className="text-sm text-zinc-700 leading-relaxed italic mb-6">
            &ldquo;{testi.isi_testimoni}&rdquo;
          </p>
        </div>

        {/* Author Footer */}
        <div
          className="pt-4 border-t border-zinc-100 flex items-center justify-between"
          style={{ transform: 'translateZ(40px)' }}
        >
          <div>
            <h4 className="text-sm font-bold text-zinc-900 group-hover:text-amber-600 transition-colors">
              {testi.nama_pembeli}
            </h4>
            <p className="text-xs text-zinc-500 font-mono">{testi.role}</p>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 shadow-sm shrink-0">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
            <span>Verified Student</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="testimoni" className="py-16 md:py-24 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full mb-3 border border-amber-200">
            <UserCheck className="w-3.5 h-3.5 text-amber-600" />
            <span>TESTIMONI PEMBELI (INTERACTIVE 3D)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Cerita Sukses Mahasiswa &amp; Klien
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            Pengalaman nyata teman-teman mahasiswa yang terbantu lolos skripsi web dan tugas praktikum bersama
            Codelora Dev.
          </p>
        </div>

        {/* Testimonial Cards Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testi, idx) => (
            <motion.div
              key={testi.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Testimonial3DCard testi={testi} />
            </motion.div>
          ))}
          {testimonials.length === 0 && (
            <p className="md:col-span-2 lg:col-span-3 rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-500">
              Belum ada testimoni yang dipublikasikan.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
