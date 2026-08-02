import { describe, expect, it } from 'vitest';
import { safeAdminNextPath } from './navigation';
import { DEFAULT_SITE_SETTINGS } from '@/lib/content/defaults';
import {
  deriveProductSlug,
  formatRupiah,
  getNextSortOrder,
  validateImageFile,
  validateSettings,
} from './validation';

describe('admin navigation', () => {
  it('allows internal admin destinations only', () => {
    expect(safeAdminNextPath('/admin/produk')).toBe('/admin/produk');
    expect(safeAdminNextPath('https://evil.example')).toBe('/admin');
    expect(safeAdminNextPath('//evil.example/admin')).toBe('/admin');
    expect(safeAdminNextPath('/admin/login?next=/admin')).toBe('/admin');
  });
});

describe('admin validation helpers', () => {
  it('formats integer prices in rupiah', () => expect(formatRupiah(125000)).toContain('125.000'));
  it('preserves a manually edited slug', () => {
    expect(deriveProductSlug('Judul Baru', 'slug-manual', true)).toBe('slug-manual');
    expect(deriveProductSlug('Judul Baru', '', false)).toBe('judul-baru');
  });
  it('uses the highest sort order rather than collection length', () => {
    expect(getNextSortOrder([{ urutan: 1 }, { urutan: 8 }])).toBe(9);
    expect(getNextSortOrder([])).toBe(1);
  });
  it('enforces image MIME and 2 MB limit', () => {
    expect(validateImageFile({ type: 'image/webp', size: 1024 } as File)).toBeNull();
    expect(validateImageFile({ type: 'image/gif', size: 1024 } as File)).toMatch(/JPG/);
    expect(validateImageFile({ type: 'image/png', size: 2 * 1024 * 1024 + 1 } as File)).toMatch(/2 MB/);
  });
  it('validates optional contact and active announcements', () => {
    expect(validateSettings(DEFAULT_SITE_SETTINGS)).toEqual({});
    expect(
      validateSettings({
        ...DEFAULT_SITE_SETTINGS,
        businessEmail: 'alamat-tidak-valid',
        announcementEnabled: true,
        announcementText: '',
      }),
    ).toMatchObject({
      businessEmail: expect.stringMatching(/email/i),
      announcementText: expect.stringMatching(/5–160/),
    });
  });
});
