'use client';

/* eslint-disable @next/next/no-img-element */

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Terminal, Menu, X, Volume2, VolumeX, Search } from 'lucide-react';
import { usePublicSettings, useWhatsAppLink } from '@/components/providers/PublicSettingsProvider';
import { toggleSoundState, initSoundState, playClickSound } from '@/lib/audio';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import CommandPaletteModal from '@/components/ui/CommandPaletteModal';
import type { Product } from '@/types';

export default function Navbar({ products }: { products: Product[] }) {
  const settings = usePublicSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(true);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    // Preferensi suara dibaca dari localStorage setelah hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsSoundOn(initSoundState());

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        playClickSound();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleSound = () => {
    const nextState = toggleSoundState();
    setIsSoundOn(nextState);
    if (nextState) {
      playClickSound();
    }
  };

  const handleOpenSearch = () => {
    playClickSound();
    setIsCommandPaletteOpen(true);
  };

  const waLink = useWhatsAppLink(
    undefined,
    'Halo Codelora Dev! Saya berminat konsultasi bantuan tugas / project web.',
  );

  return (
    <>
      <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <Link href="/" onClick={playClickSound} className="flex items-center gap-2 group">
              <div
                className={`grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg border shadow-md transition-colors ${settings.logoUrl ? 'border-zinc-200 bg-white p-1 group-hover:border-amber-400' : 'border-zinc-800 bg-zinc-900 p-2 text-amber-400 group-hover:border-amber-400'}`}
              >
                {settings.logoUrl ? (
                  <img src={settings.logoUrl} alt="" className="h-full w-full object-contain" />
                ) : (
                  <Terminal className="w-5 h-5" />
                )}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 font-bold text-lg text-zinc-900 tracking-tight">
                  <span>{settings.namaBisnis}</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 -mt-1">{settings.tagline}</span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-zinc-600">
              <Link href="/" onClick={playClickSound} className="hover:text-amber-600 transition-colors">
                Beranda
              </Link>
              <Link
                href="/produk"
                onClick={playClickSound}
                className="hover:text-amber-600 transition-colors flex items-center gap-1"
              >
                <span>Semua Produk</span>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-mono px-1.5 py-0.2 rounded font-bold">
                  Katalog
                </span>
              </Link>
              <Link
                href="/#testimoni"
                onClick={playClickSound}
                className="hover:text-amber-600 transition-colors"
              >
                Testimoni
              </Link>
              <Link href="/#faq" onClick={playClickSound} className="hover:text-amber-600 transition-colors">
                FAQ
              </Link>
              <Link
                href="/#tentang"
                onClick={playClickSound}
                className="hover:text-amber-600 transition-colors"
              >
                Tentang Kami
              </Link>
            </nav>

            {/* Right Action CTA, Search & Sound Toggle */}
            <div className="hidden md:flex items-center gap-2.5">
              {/* Quick Search Ctrl+K Button */}
              <button
                onClick={handleOpenSearch}
                className="flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-zinc-600 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-mono transition-colors"
                title="Cari Layanan (Ctrl + K)"
              >
                <Search className="w-3.5 h-3.5 text-amber-500" />
                <span>Cari</span>
                <kbd className="bg-white text-zinc-500 border border-zinc-300 px-1.5 py-0.2 rounded text-[10px] font-mono font-bold shadow-xs">
                  Ctrl K
                </kbd>
              </button>

              {/* Sound FX Toggle Button */}
              <button
                onClick={handleToggleSound}
                className={`p-2 rounded-lg border text-xs font-mono font-bold flex items-center gap-1.5 transition-colors ${
                  isSoundOn
                    ? 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200'
                    : 'bg-zinc-100 text-zinc-500 border-zinc-200 hover:text-zinc-900'
                }`}
                title={isSoundOn ? 'Matikan Suara Micro-Interactions' : 'Aktifkan Suara Micro-Interactions'}
              >
                {isSoundOn ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-amber-600" />
                    <span>FX: ON</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
                    <span>FX: OFF</span>
                  </>
                )}
              </button>

              <a
                href={waLink}
                onClick={playClickSound}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-xs px-4 py-2.5 rounded-lg shadow-md shadow-amber-500/20 hover:shadow-amber-500/30 transition-all border border-amber-400"
              >
                <WhatsAppIcon className="w-4 h-4" fill="currentColor" />
                <span>Konsultasi Gratis</span>
              </a>
            </div>

            {/* Mobile Menu & Search Toggles */}
            <div className="md:hidden flex items-center gap-1.5">
              <button
                onClick={handleOpenSearch}
                className="p-2 rounded-md text-zinc-700 hover:bg-zinc-200/60"
                title="Cari"
              >
                <Search className="w-5 h-5 text-amber-600" />
              </button>
              <button
                onClick={handleToggleSound}
                className="p-2 rounded-md text-zinc-700 hover:bg-zinc-200/60"
                title="Toggle Sound FX"
              >
                {isSoundOn ? (
                  <Volume2 className="w-5 h-5 text-amber-600" />
                ) : (
                  <VolumeX className="w-5 h-5 text-zinc-400" />
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-zinc-700 hover:text-zinc-900 hover:bg-zinc-200/60 focus:outline-none"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden bg-white/95 backdrop-blur-lg border-b border-zinc-200 px-4 pt-2 pb-6 space-y-3"
          >
            <Link
              href="/"
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 rounded-md text-base font-semibold text-zinc-800 hover:bg-amber-50 hover:text-amber-600"
            >
              Beranda
            </Link>
            <Link
              href="/produk"
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 rounded-md text-base font-semibold text-zinc-800 hover:bg-amber-50 hover:text-amber-600"
            >
              Semua Produk &amp; Katalog
            </Link>
            <Link
              href="/#testimoni"
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 rounded-md text-base font-semibold text-zinc-800 hover:bg-amber-50 hover:text-amber-600"
            >
              Testimoni Mahasiswa
            </Link>
            <Link
              href="/#faq"
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 rounded-md text-base font-semibold text-zinc-800 hover:bg-amber-50 hover:text-amber-600"
            >
              FAQ
            </Link>
            <Link
              href="/#tentang"
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 rounded-md text-base font-semibold text-zinc-800 hover:bg-amber-50 hover:text-amber-600"
            >
              Tentang Kami
            </Link>

            <div className="pt-2 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenSearch();
                }}
                className="w-full flex items-center justify-center gap-2 bg-stone-100 text-zinc-900 font-bold text-sm px-4 py-2.5 rounded-lg border border-zinc-200"
              >
                <Search className="w-4 h-4 text-amber-500" />
                <span>Buka Quick Finder (Ctrl + K)</span>
              </button>

              <a
                href={waLink}
                onClick={playClickSound}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-sm px-4 py-3 rounded-lg shadow-md"
              >
                <WhatsAppIcon className="w-5 h-5" fill="currentColor" />
                <span>Chat WhatsApp Sekarang</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Command Palette Quick Search Modal */}
      <CommandPaletteModal
        products={products}
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />
    </>
  );
}
