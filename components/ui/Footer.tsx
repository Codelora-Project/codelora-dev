'use client';

/* eslint-disable @next/next/no-img-element */

import React from 'react';
import Link from 'next/link';
import { Clock3, Mail, Terminal, ShieldCheck, Zap } from 'lucide-react';
import { usePublicSettings, useWhatsAppLink } from '@/components/providers/PublicSettingsProvider';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

export default function Footer() {
  const settings = usePublicSettings();
  const waLink = useWhatsAppLink(undefined, 'Halo Codelora Dev! Saya butuh bantuan tugas / skripsi web.');

  return (
    <footer className="bg-zinc-900 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div
                className={`grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg ${settings.footerLogoUrl ? 'border border-zinc-700 bg-zinc-800 p-1' : 'bg-amber-400 p-2 font-black text-zinc-950'}`}
              >
                {settings.footerLogoUrl ? (
                  <img src={settings.footerLogoUrl} alt="" className="h-full w-full object-contain" />
                ) : (
                  <Terminal className="w-5 h-5" />
                )}
              </div>
              <span className="font-bold text-xl text-white tracking-tight">{settings.namaBisnis}</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">{settings.footerDescription}</p>
            {(settings.businessEmail || settings.businessHours) && (
              <div className="space-y-2 text-xs text-zinc-400">
                {settings.businessEmail && (
                  <a
                    href={`mailto:${settings.businessEmail}`}
                    className="flex items-center gap-2 hover:text-amber-400"
                  >
                    <Mail className="h-3.5 w-3.5" /> {settings.businessEmail}
                  </a>
                )}
                {settings.businessHours && (
                  <p className="flex items-start gap-2">
                    <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {settings.businessHours}
                  </p>
                )}
              </div>
            )}
            <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>Status: Ready for New Project Brief</span>
            </div>
          </div>

          {/* Col 2: Layanan Akademik */}
          <div>
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <Link href="/produk" className="hover:text-amber-400 transition-colors">
                  Bantuan Skripsi Web Fullstack
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-amber-400 transition-colors">
                  Mentoring &amp; Debugging 1-on-1
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-amber-400 transition-colors">
                  Jasa Tugas Web Praktikum (Express)
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-amber-400 transition-colors">
                  Starter Kit &amp; Source Code Project
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-amber-400 transition-colors">
                  Revisi Fast-Track Dosen
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Produk Kreatif Pelengkap */}
          <div>
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-4 border-l-2 border-rose-400 pl-2">
              Katalog Kreatif
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <Link href="/produk" className="hover:text-rose-400 transition-colors">
                  Website Bucin &amp; Love Gallery
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-rose-400 transition-colors">
                  Kado Ultah Digital Interaktif
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-rose-400 transition-colors">
                  Undangan Digital &amp; Event Page
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Kontak & Quick CTA */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-4 border-l-2 border-zinc-600 pl-2">
              Fast Response
            </h4>
            <p className="text-xs text-zinc-400">
              Punya pertanyaan atau butuh estimasi biaya tugasmu? Hubungi kami langsung via WhatsApp.
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-lg w-full transition-colors shadow-lg"
            >
              <WhatsAppIcon className="w-4 h-4" fill="currentColor" />
              <span>Chat Fast Response WA</span>
            </a>
            {(settings.instagramUrl || settings.tiktokUrl) && (
              <div className="flex flex-wrap gap-3 text-xs font-bold">
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-amber-400"
                  >
                    Instagram
                  </a>
                )}
                {settings.tiktokUrl && (
                  <a
                    href={settings.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-amber-400"
                  >
                    TikTok
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>
            © {new Date().getFullYear()} {settings.namaBisnis} — Part of Codelora Group. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Garansi Revisi Dosen</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Pengerjaan Express</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
