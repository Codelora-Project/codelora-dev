'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);
  const waLink = buildWhatsAppLink(undefined, "Halo Codelora Dev! Saya mau tanya-tanya mengenai pengerjaan tugas / project web.");

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2">
      {/* Friendly Tooltip Bubble (hidden on small mobile screens to prevent overlapping buttons) */}
      {showTooltip && (
        <div className="hidden sm:flex relative bg-zinc-900 text-white text-xs px-3.5 py-2 rounded-xl shadow-xl border border-zinc-700 max-w-xs items-center justify-between gap-2 animate-bounce">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>Butuh bantuan tugas web / skripsi? Chat yuk!</span>
          </div>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-zinc-400 hover:text-white p-0.5"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          {/* Arrow */}
          <div className="absolute -bottom-1.5 right-5 w-3 h-3 bg-zinc-900 rotate-45 border-r border-b border-zinc-700" />
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 focus:outline-none"
        aria-label="Chat WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 sm:h-4 sm:w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 sm:h-4 sm:w-4 bg-emerald-400 border-2 border-white"></span>
        </span>
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" />
      </a>
    </div>
  );
}
