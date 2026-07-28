import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import ProB2BSection from "@/components/sections/ProB2BSection";
import SocialProofToast from "@/components/ui/SocialProofToast";
import CustomCursor from "@/components/ui/CustomCursor";
import StickyQuickBar from "@/components/ui/StickyQuickBar";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const SITE_URL = "https://codelora-dev.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Codelora Dev — Bantuan Tugas & Skripsi Web Mahasiswa | Mentoring & Debugging Koding",
    template: "%s | Codelora Dev",
  },
  description:
    "Solusi cepat & terjangkau bantuan tugas web, skripsi fullstack (React, Next.js, Laravel, Python), dan mentoring koding 1-on-1 untuk mahasiswa. Garansi revisi dosen sampai sidang.",
  keywords: [
    "bantuan skripsi web",
    "joki tugas web mahasiswa",
    "mentoring koding 1 on 1",
    "debugging next.js",
    "pembuatan website skripsi",
    "website bucin romantis",
    "kado ultah digital interaktif",
    "codelora dev",
    "joki koding murah",
  ],
  authors: [{ name: "Codelora Dev Team", url: SITE_URL }],
  creator: "Codelora Dev",
  publisher: "Codelora Group",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Codelora Dev — Solusi Cepat & Terjangkau Tugas Web & Skripsi Mahasiswa",
    description:
      "Stuck tugas web atau skripsi? Codelora Dev siap bimbing 1-on-1, perbaiki bug, hingga buatkan program fullstack siap sidang. Garansi revisi dosen!",
    url: SITE_URL,
    siteName: "Codelora Dev",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Codelora Dev — Bantuan Tugas & Skripsi Web Mahasiswa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Codelora Dev — Bantuan Tugas Web & Skripsi Mahasiswa",
    description:
      "Solusi pengerjaan skripsi web fullstack, mentoring debugging 1-on-1, dan kado ultah digital interaktif.",
    images: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Codelora Dev",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80",
    description: "Layanan bantuan tugas web, pengerjaan skripsi fullstack, dan mentoring koding 1-on-1 untuk mahasiswa dengan garansi revisi dosen.",
    priceRange: "Rp 75.000 - Rp 350.000",
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
    },
    telephone: "+6285111245634",
    offers: [
      {
        "@type": "Offer",
        name: "Pendampingan & Bantuan Skripsi Web Fullstack",
        price: "350000",
        priceCurrency: "IDR",
      },
      {
        "@type": "Offer",
        name: "Mentoring & Debugging 1-on-1",
        price: "95000",
        priceCurrency: "IDR",
      },
    ],
  };

  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-stone-100 text-zinc-900 selection:bg-amber-400 selection:text-zinc-950 font-sans">
        <CustomCursor />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <ProB2BSection />
        <Footer />
        <FloatingWhatsApp />
        <StickyQuickBar />
        <SocialProofToast />
      </body>
    </html>
  );
}
