import { describe, expect, it } from 'vitest';
import { normalizeHttpUrl, normalizeHttpsUrl, serializeJsonLd } from './security';

describe('serializeJsonLd', () => {
  it('mencegah penutupan elemen script dari data CMS', () => {
    const output = serializeJsonLd({ name: '</script><script>alert(1)</script>' });
    expect(output).not.toContain('</script>');
    expect(output).toContain('\\u003c/script\\u003e');
  });
});

describe('normalizeHttpUrl', () => {
  it('menolak skema URL yang dapat menjalankan script', () => {
    expect(normalizeHttpUrl('javascript:alert(1)')).toBeNull();
    expect(normalizeHttpUrl('https://example.com/demo')).toBe('https://example.com/demo');
  });
});

describe('normalizeHttpsUrl', () => {
  it('menerima URL HTTPS dari domain mana pun', () => {
    expect(normalizeHttpsUrl('https://bucin-50.vercel.app/demo')).toBe('https://bucin-50.vercel.app/demo');
    expect(normalizeHttpsUrl('https://demo.example.com')).toBe('https://demo.example.com/');
  });

  it('menolak HTTP dan skema yang dapat menjalankan script', () => {
    expect(normalizeHttpsUrl('http://demo.example.com')).toBeNull();
    expect(normalizeHttpsUrl('javascript:alert(1)')).toBeNull();
  });
});
