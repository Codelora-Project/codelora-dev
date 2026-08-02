'use client';

import { FormEvent, Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Terminal } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { safeAdminNextPath } from '@/lib/admin/navigation';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!email.includes('@') || password.length < 6) {
      setError('Isi email valid dan password minimal 6 karakter.');
      return;
    }

    setPending(true);
    const supabase = createClient();
    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError || !data.user) {
      setError('Email atau password tidak sesuai.');
      setPending(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from('admin_profiles')
      .select('role')
      .eq('user_id', data.user.id)
      .eq('role', 'admin')
      .maybeSingle();
    if (profileError || !profile) {
      await supabase.auth.signOut();
      setError('Akun ini tidak memiliki akses administrator.');
      setPending(false);
      return;
    }

    router.replace(safeAdminNextPath(searchParams.get('next')));
    router.refresh();
  };

  return (
    <div className="admin-native-cursor grid min-h-screen bg-stone-100 lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-zinc-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-3 text-amber-400">
            <Terminal className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xl font-black">Codelora Admin</p>
            <p className="text-xs font-mono text-zinc-500">Content workspace</p>
          </div>
        </div>
        <div className="relative max-w-lg">
          <p className="mb-4 text-xs font-mono font-bold uppercase tracking-[0.2em] text-amber-400">
            Secure content workspace
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight">
            Kelola katalog tanpa menyentuh source code.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-400">
            Kelola katalog, publikasi, dan pengaturan website melalui ruang kerja yang terhubung ke Supabase.
          </p>
        </div>
        <div className="relative flex items-center gap-2 text-xs text-zinc-500">
          <ShieldCheck className="h-4 w-4 text-emerald-400" /> Akses dibatasi untuk akun administrator.
        </div>
      </section>

      <main className="flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-zinc-900"
          >
            <ArrowLeft className="h-4 w-4" /> Kembali ke website
          </Link>
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl shadow-zinc-200/50 sm:p-8">
            <div className="mb-7">
              <div className="mb-4 inline-flex rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-amber-700 lg:hidden">
                <Terminal className="h-5 w-5" />
              </div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-amber-700">
                Administrator
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-zinc-950">Masuk ke dashboard</h2>
              <p className="mt-2 text-sm text-zinc-500">
                Masuk menggunakan akun admin Supabase yang telah dikonfirmasi.
              </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
              <label className="block text-sm font-bold text-zinc-800">
                Email
                <span className="relative mt-2 block">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    type="email"
                    autoComplete="email"
                    className="w-full rounded-xl border border-zinc-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  />
                </span>
              </label>
              <label className="block text-sm font-bold text-zinc-800">
                Password
                <span className="relative mt-2 block">
                  <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-zinc-200 py-3 pl-10 pr-11 text-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-800"
                    aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </span>
              </label>
              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={pending}
                className="w-full rounded-xl bg-zinc-950 px-4 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-zinc-800 disabled:cursor-wait disabled:opacity-60"
              >
                {pending ? 'Memverifikasi akses…' : 'Masuk ke Dashboard'}
              </button>
            </form>
          </div>
          <p className="mt-5 text-center text-xs leading-relaxed text-zinc-500">
            Jangan bagikan password administrator kepada siapa pun.
          </p>
        </div>
      </main>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center bg-stone-100 text-sm text-zinc-500">
          Memuat login…
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
