import { describe, expect, it, vi } from 'vitest';
import { withContentSnapshot } from './fallback';

describe('withContentSnapshot', () => {
  it('mengembalikan data Supabase ketika pembacaan berhasil', async () => {
    const fallback = vi.fn(() => ['snapshot']);

    await expect(withContentSnapshot('produk', async () => ['live'], fallback)).resolves.toEqual(['live']);
    expect(fallback).not.toHaveBeenCalled();
  });

  it('mengembalikan snapshot ketika pembacaan Supabase gagal', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(
      withContentSnapshot(
        'produk',
        async () => {
          throw new Error('project paused');
        },
        () => ['snapshot'],
      ),
    ).resolves.toEqual(['snapshot']);
    expect(consoleError).toHaveBeenCalledOnce();
    consoleError.mockRestore();
  });
});
