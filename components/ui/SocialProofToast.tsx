'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles, X, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';

interface SocialProofItem {
  id: number;
  name: string;
  campusOrCity: string;
  action: string;
  timeAgo: string;
  category: 'akademik' | 'kreatif';
}

const SOCIAL_PROOFS: SocialProofItem[] = [
  {
    id: 1,
    name: 'Rian Pratama',
    campusOrCity: 'Teknik Informatika - Univ A',
    action: 'baru saja konsultasi Skripsi Web Next.js',
    timeAgo: '2 menit lalu',
    category: 'akademik',
  },
  {
    id: 2,
    name: 'Anisa R.',
    campusOrCity: 'Sistem Informasi',
    action: 'selesai revisi H-1 praktikum PHP',
    timeAgo: '8 menit lalu',
    category: 'akademik',
  },
  {
    id: 3,
    name: 'Dhea Kusuma',
    campusOrCity: 'Bandung',
    action: 'baru saja order Website Bucin Anniversary',
    timeAgo: '15 menit lalu',
    category: 'kreatif',
  },
  {
    id: 4,
    name: 'Fikri Haikal',
    campusOrCity: 'Ilmu Komputer',
    action: 'lulus sidang skripsi web dengan nilai A 🎉',
    timeAgo: '25 menit lalu',
    category: 'akademik',
  },
];

export default function SocialProofToast() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show first toast after 3 seconds
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    // Rotate toast every 10 seconds
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % SOCIAL_PROOFS.length);
        setIsVisible(true);
      }, 500);
    }, 10000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const currentProof = SOCIAL_PROOFS[currentIndex];
  const waLink = buildWhatsAppLink(undefined, `Halo Codelora Dev! Saya mau tanya-tanya mengenai pengerjaan tugas web / skripsi koding.`);

  if (!currentProof) return null;

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-zinc-200/90 max-w-sm flex items-start gap-3 relative group"
          >
            {/* Category Icon Badge */}
            <div className={`p-2.5 rounded-xl text-white shrink-0 shadow-md ${
              currentProof.category === 'akademik' ? 'bg-amber-500' : 'bg-rose-500'
            }`}>
              {currentProof.category === 'akademik' ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
            </div>

            {/* Content */}
            <div className="space-y-0.5 text-xs pr-4">
              <div className="flex items-center gap-1.5 font-bold text-zinc-900">
                <span>{currentProof.name}</span>
                <span className="text-[10px] text-zinc-400 font-normal font-mono">
                  ({currentProof.campusOrCity})
                </span>
              </div>
              <p className="text-zinc-600 leading-tight">
                {currentProof.action}
              </p>
              <span className="text-[10px] text-amber-600 font-mono font-semibold block pt-0.5">
                • {currentProof.timeAgo}
              </span>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsVisible(false)}
              className="text-zinc-400 hover:text-zinc-700 p-1 absolute top-2 right-2 rounded-md hover:bg-zinc-100 transition-colors"
              aria-label="Dismiss toast"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
