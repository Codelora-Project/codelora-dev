'use client';

/* eslint-disable @next/next/no-img-element */

import React from 'react';
import Link from 'next/link';
import { Clock3, Mail, Terminal, ShieldCheck, Zap } from 'lucide-react';
import { usePublicSettings, useWhatsAppLink } from '@/components/providers/PublicSettingsProvider';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

export default function Footer() {
  const settings = usePublicSettings();
  const waLink = useWhatsAppLink();
  const content = settings.contentConfig.footer;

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
              <span>{content.statusText}</span>
            </div>
          </div>

          {/* Col 2: Layanan Akademik */}
          <div>
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              {content.primaryLinks.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <Link href={item.href} className="hover:text-amber-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Produk Kreatif Pelengkap */}
          <div>
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-4 border-l-2 border-rose-400 pl-2">
              Katalog Kreatif
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              {content.creativeLinks.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <Link href={item.href} className="hover:text-rose-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Kontak & Quick CTA */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-4 border-l-2 border-zinc-600 pl-2">
              Fast Response
            </h4>
            <p className="text-xs text-zinc-400">{content.contactText}</p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-lg w-full transition-colors shadow-lg"
            >
              <WhatsAppIcon className="w-4 h-4" fill="currentColor" />
              <span>{content.contactCta}</span>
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
            © {new Date().getFullYear()} {settings.namaBisnis} — {content.copyrightSuffix}
          </p>
          <div className="flex items-center space-x-4">
            {content.highlights.map((highlight, index) => (
              <span key={highlight} className="flex items-center gap-1">
                {index % 2 === 0 ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Zap className="w-4 h-4 text-amber-400" />
                )}
                <span>{highlight}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
