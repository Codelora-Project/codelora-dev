import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import ProB2BSection from "@/components/sections/ProB2BSection";
import SocialProofToast from "@/components/ui/SocialProofToast";
import CustomCursor from "@/components/ui/CustomCursor";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Codelora Dev — Bantuan Tugas & Skripsi Web Mahasiswa | Mentoring & Debugging Koding",
  description: "Solusi cepat & terjangkau bantuan tugas web, skripsi fullstack (React, Next.js, Laravel), dan mentoring koding 1-on-1 untuk mahasiswa & siswa. Garansi revisi dosen.",
  keywords: ["joki tugas web", "bantuan skripsi web", "mentoring koding", "debugging next.js", "website bucin", "kado ultah digital", "codelora dev"],
  openGraph: {
    title: "Codelora Dev — Solusi Cepat & Terjangkau Tugas Web & Skripsi Mahasiswa",
    description: "Pendampingan koding 1-on-1, pembuatan aplikasi skripsi web fullstack, dan katalog produk kreatif interaktif.",
    siteName: "Codelora Dev",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-stone-100 text-zinc-900 selection:bg-amber-400 selection:text-zinc-950">
        <CustomCursor />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <ProB2BSection />
        <Footer />
        <FloatingWhatsApp />
        <SocialProofToast />
      </body>
    </html>
  );
}
