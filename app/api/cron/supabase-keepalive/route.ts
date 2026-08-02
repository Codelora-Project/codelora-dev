import { isAuthorizedCronRequest } from '@/lib/cron/auth';
import { createPublicClient } from '@/lib/supabase/public';

export const dynamic = 'force-dynamic';

function json(body: Record<string, unknown>, status: number): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function GET(request: Request): Promise<Response> {
  if (!process.env.CRON_SECRET) {
    return json({ ok: false, error: 'Cron belum dikonfigurasi.' }, 503);
  }
  if (!isAuthorizedCronRequest(request, process.env.CRON_SECRET)) {
    return json({ ok: false, error: 'Unauthorized.' }, 401);
  }

  try {
    const { data, error } = await createPublicClient()
      .from('site_settings')
      .select('singleton_key')
      .eq('singleton_key', 'global')
      .maybeSingle();

    if (error) {
      console.error('[supabase-keepalive] Query gagal.', error);
      return json({ ok: false, error: 'Query Supabase gagal.' }, 503);
    }

    return json(
      {
        ok: true,
        checkedAt: new Date().toISOString(),
        settingsFound: Boolean(data),
      },
      200,
    );
  } catch (error) {
    console.error('[supabase-keepalive] Konfigurasi atau koneksi gagal.', error);
    return json({ ok: false, error: 'Supabase tidak dapat dijangkau.' }, 503);
  }
}
