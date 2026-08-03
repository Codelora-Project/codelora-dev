import type { Metadata } from 'next';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import ProB2BSection from '@/components/sections/ProB2BSection';
import SocialProofToast from '@/components/ui/SocialProofToast';
import CustomCursor from '@/components/ui/CustomCursor';
import StickyQuickBar from '@/components/ui/StickyQuickBar';
import AnnouncementBar from '@/components/ui/AnnouncementBar';
import { PublicSettingsProvider } from '@/components/providers/PublicSettingsProvider';
import {
  getPublishedProducts,
  getPublishedTestimonials,
  getPublicSiteSettings,
} from '@/lib/content/public-data';
import { serializeJsonLd } from '@/lib/security';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSiteSettings();
  const socialImages = settings.ogImageUrl
    ? [{ url: settings.ogImageUrl, alt: settings.namaBisnis }]
    : undefined;
  return {
    metadataBase: new URL(settings.siteUrl),
    title: { default: settings.seoTitle, template: `%s | ${settings.namaBisnis}` },
    description: settings.seoDescription,
    alternates: { canonical: '/' },
    icons: { icon: settings.faviconUrl || '/default-favicon.ico' },
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      url: settings.siteUrl,
      siteName: settings.namaBisnis,
      locale: 'id_ID',
      type: 'website',
      images: socialImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: socialImages,
    },
  };
}

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [settings, products, testimonials] = await Promise.all([
    getPublicSiteSettings(),
    getPublishedProducts(),
    getPublishedTestimonials(),
  ]);
  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: settings.namaBisnis,
    url: settings.siteUrl,
    description: settings.seoDescription,
    telephone: `+${settings.nomorWhatsApp}`,
    email: settings.businessEmail || undefined,
    address: { '@type': 'PostalAddress', addressCountry: 'ID' },
  };
  return (
    <PublicSettingsProvider settings={settings}>
      <div className="public-site flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdSchema) }}
        />
        <CustomCursor />
        <AnnouncementBar />
        <Navbar products={products} />
        <main className="flex-grow">{children}</main>
        <ProB2BSection />
        <Footer />
        <FloatingWhatsApp />
        <StickyQuickBar />
        <SocialProofToast testimonials={testimonials} />
      </div>
    </PublicSettingsProvider>
  );
}
