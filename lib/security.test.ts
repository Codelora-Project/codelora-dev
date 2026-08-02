import { describe, expect, it } from 'vitest';
import { isTrustedDemoUrl, normalizeHttpUrl, serializeJsonLd } from './security';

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

describe('isTrustedDemoUrl', () => {
  it('hanya menerima HTTPS dari host allowlist', () => {
    expect(isTrustedDemoUrl('https://react.dev')).toBe(true);
    expect(isTrustedDemoUrl('http://react.dev')).toBe(false);
    expect(isTrustedDemoUrl('https://evil.example')).toBe(false);
    expect(isTrustedDemoUrl('https://preview.example/path', 'preview.example')).toBe(true);
  });
});
