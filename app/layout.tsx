import { Geist, Geist_Mono } from 'next/font/google';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

export const metadata: Metadata = {
  icons: { icon: '/default-favicon.ico' },
};

const geistSans = Geist({ variable: '--font-sans', subsets: ['latin'], display: 'swap', preload: true });
const geistMono = Geist_Mono({ variable: '--font-mono', subsets: ['latin'], display: 'swap', preload: true });

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-stone-100 font-sans text-zinc-900 selection:bg-amber-400 selection:text-zinc-950">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
