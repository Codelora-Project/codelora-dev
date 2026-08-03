'use client';

/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Archive,
  ChevronRight,
  CircleHelp,
  FolderKanban,
  Gauge,
  LogOut,
  Menu,
  MessageSquareQuote,
  PanelsTopLeft,
  Settings,
  Terminal,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useAdminData } from '@/components/admin/AdminDataProvider';

const navigation = [
  { href: '/admin', label: 'Ringkasan', icon: Gauge, exact: true },
  { href: '/admin/produk', label: 'Produk', icon: FolderKanban },
  { href: '/admin/faq', label: 'FAQ', icon: CircleHelp },
  { href: '/admin/testimoni', label: 'Testimoni', icon: MessageSquareQuote },
  { href: '/admin/konten', label: 'Konten Situs', icon: PanelsTopLeft },
  { href: '/admin/pengaturan', label: 'Pengaturan', icon: Settings },
  { href: '/admin/arsip', label: 'Arsip', icon: Archive },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { snapshot } = useAdminData();
  const settings = snapshot?.settings;

  const logout = async () => {
    await createClient().auth.signOut();
    router.replace('/admin/login');
    router.refresh();
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-zinc-800 px-5">
        <div
          className={`grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg border ${settings?.logoUrl ? 'border-zinc-700 bg-white p-1' : 'border-zinc-700 bg-zinc-800 p-2 text-amber-400'}`}
        >
          {settings?.logoUrl ? (
            <img src={settings.logoUrl} alt="" className="h-full w-full object-contain" />
          ) : (
            <Terminal className="h-5 w-5" />
          )}
        </div>
        <div>
          <p className="font-black tracking-tight text-white">{settings?.namaBisnis ?? 'Codelora'} Admin</p>
          <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Content workspace</p>
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-xl border border-amber-400/20 bg-amber-400/10 px-3 py-2.5">
        <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
          Supabase Content
        </p>
        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
          Perubahan disimpan ke database dan dilindungi RLS.
        </p>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {navigation.map((item) => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                active ? 'bg-amber-400 text-zinc-950' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                {item.label}
              </span>
              <ChevronRight
                className={`h-3.5 w-3.5 ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
              />
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-zinc-800 p-3">
        <button
          type="button"
          onClick={() => void logout()}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-zinc-400 hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut className="h-4 w-4" />
          Keluar
        </button>
      </div>
    </div>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-100 text-zinc-900">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-zinc-950 lg:block">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
          />
          <aside className="relative h-full w-72 max-w-[85vw] bg-zinc-950 shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              aria-label="Tutup menu"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-200 bg-white/90 px-4 backdrop-blur md:px-8">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg border border-zinc-200 p-2 text-zinc-700 lg:hidden"
            aria-label="Buka menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden lg:block">
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">Codelora Dev</p>
            <p className="text-sm font-semibold text-zinc-800">Kelola konten website</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 sm:inline-flex">
              Supabase aktif
            </span>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-zinc-900 text-xs font-black text-amber-400">
              CA
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
