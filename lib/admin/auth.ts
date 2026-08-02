import 'server-only';

import { cache } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export const requireAdmin = cache(async () => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (error || !userId) redirect('/admin/login');

  const { data: profile, error: profileError } = await supabase
    .from('admin_profiles')
    .select('user_id, role')
    .eq('user_id', userId)
    .eq('role', 'admin')
    .maybeSingle();

  if (profileError || !profile) redirect('/admin/login?error=unauthorized');
  return { userId, role: profile.role };
});
