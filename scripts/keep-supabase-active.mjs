import { getSupabaseScriptEnv, querySupabaseRest } from './supabase-rest.mjs';

const env = getSupabaseScriptEnv();
if (!env) {
  console.error(
    'Keep-alive dibatalkan: isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.',
  );
  process.exitCode = 1;
} else {
  try {
    const params = new URLSearchParams({
      select: 'singleton_key',
      singleton_key: 'eq.global',
      limit: '1',
    });
    const rows = await querySupabaseRest(env, 'site_settings', params);
    console.log(
      `Supabase aktif pada ${new Date().toISOString()}; site_settings ditemukan: ${rows.length > 0}.`,
    );
  } catch (error) {
    console.error('Keep-alive Supabase gagal.', error);
    process.exitCode = 1;
  }
}
