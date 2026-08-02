import { describe, expect, it } from 'vitest';
import { isAuthorizedCronRequest } from './auth';

describe('isAuthorizedCronRequest', () => {
  it('gagal tertutup ketika secret belum dikonfigurasi', () => {
    const request = new Request('https://example.com/api/cron/supabase-keepalive');
    expect(isAuthorizedCronRequest(request, undefined)).toBe(false);
  });

  it('hanya menerima bearer token yang sama persis', () => {
    const validRequest = new Request('https://example.com/api/cron/supabase-keepalive', {
      headers: { authorization: 'Bearer secret-value' },
    });
    const invalidRequest = new Request('https://example.com/api/cron/supabase-keepalive', {
      headers: { authorization: 'Bearer wrong-value' },
    });

    expect(isAuthorizedCronRequest(validRequest, 'secret-value')).toBe(true);
    expect(isAuthorizedCronRequest(invalidRequest, 'secret-value')).toBe(false);
  });
});
