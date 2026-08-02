import nextEnv from '@next/env';

const { loadEnvConfig } = nextEnv;

export function getSupabaseScriptEnv() {
  loadEnvConfig(process.cwd());
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && publishableKey ? { url, publishableKey } : null;
}

export async function querySupabaseRest(env, table, searchParams) {
  const response = await fetch(`${env.url}/rest/v1/${table}?${searchParams}`, {
    headers: {
      apikey: env.publishableKey,
      Authorization: `Bearer ${env.publishableKey}`,
    },
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const detail = (await response.text()).slice(0, 500);
    throw new Error(`${table} mengembalikan HTTP ${response.status}: ${detail}`);
  }
  return response.json();
}
