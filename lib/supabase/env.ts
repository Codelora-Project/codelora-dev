export type ContentSource = 'static' | 'supabase';

export function getContentSource(value = process.env.CONTENT_SOURCE): ContentSource {
  if (!value || value === 'static') return 'static';
  if (value === 'supabase') return 'supabase';
  throw new Error(`CONTENT_SOURCE tidak valid: ${value}. Gunakan "static" atau "supabase".`);
}

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !publishableKey) {
    throw new Error(
      'Konfigurasi Supabase belum lengkap. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.',
    );
  }
  return { url, publishableKey };
}
