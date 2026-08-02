const DEFAULT_DEMO_HOSTS = [
  'demo.codelora-dev.com',
  'react.dev',
  'nextjs.org',
  'tailwindcss.com',
  'prisma.io',
  'typescriptlang.org',
  'bucin-01.vercel.app',
  'canvas-confetti.js.org',
  'framer.com',
  'stitch.withgoogle.com',
];

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function isTrustedDemoUrl(
  value: string,
  configuredHosts = process.env.NEXT_PUBLIC_DEMO_ALLOWED_HOSTS,
): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return false;
    const hosts = new Set([
      ...DEFAULT_DEMO_HOSTS,
      ...(configuredHosts ?? '')
        .split(',')
        .map((host) => host.trim().toLowerCase())
        .filter(Boolean),
    ]);
    return hosts.has(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function normalizeHttpUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}
