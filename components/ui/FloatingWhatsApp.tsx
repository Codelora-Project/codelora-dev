'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);
  const waLink = buildWhatsAppLink(undefined, "Halo Codelora Dev! Saya mau tanya-tanya mengenai pengerjaan tugas / project web.");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Friendly Tooltip Bubble */}
      {showTooltip && (
        <div className="relative bg-zinc-900 text-white text-xs px-3.5 py-2 rounded-xl shadow-xl border border-zinc-700 max-w-xs flex items-center justify-between gap-2 animate-bounce">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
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
        className="group relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 focus:outline-none"
        aria-label="Chat WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-400 border-2 border-white"></span>
        </span>
        <WhatsAppIcon className="w-7 h-7" fill="currentColor" />
      </a>
    </div>
  );
}
