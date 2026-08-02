import { describe, expect, it } from 'vitest';
import { safeAdminNextPath } from './navigation';
import { formatRupiah, validateImageFile } from './validation';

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
  it('enforces image MIME and 2 MB limit', () => {
    expect(validateImageFile({ type: 'image/webp', size: 1024 } as File)).toBeNull();
    expect(validateImageFile({ type: 'image/gif', size: 1024 } as File)).toMatch(/JPG/);
    expect(validateImageFile({ type: 'image/png', size: 2 * 1024 * 1024 + 1 } as File)).toMatch(/2 MB/);
  });
});
