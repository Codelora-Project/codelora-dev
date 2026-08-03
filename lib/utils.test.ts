import { describe, expect, it } from 'vitest';
import type { Product } from '@/types';
import { getProductDemoUrl } from './utils';

const product = {
  slug: 'jasa-kustom',
  demoUrl: '',
} as Product;

describe('getProductDemoUrl', () => {
  it('mengembalikan string kosong saat produk tidak memiliki demo', () => {
    expect(getProductDemoUrl(product)).toBe('');
  });

  it('mengembalikan URL demo HTTPS yang valid dari domain mana pun', () => {
    expect(getProductDemoUrl({ ...product, demoUrl: 'https://demo.example.com/app' })).toBe(
      'https://demo.example.com/app',
    );
  });

  it('menolak URL HTTP dan skema yang tidak aman', () => {
    expect(getProductDemoUrl({ ...product, demoUrl: 'http://demo.example.com' })).toBe('');
    expect(getProductDemoUrl({ ...product, demoUrl: 'javascript:alert(1)' })).toBe('');
  });
});
