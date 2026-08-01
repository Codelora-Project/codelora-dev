import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import ProB2BSection from '@/components/sections/ProB2BSection';
import SocialProofToast from '@/components/ui/SocialProofToast';
import CustomCursor from '@/components/ui/CustomCursor';
import StickyQuickBar from '@/components/ui/StickyQuickBar';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="flex-grow">{children}</main>
      <ProB2BSection />
      <Footer />
      <FloatingWhatsApp />
      <StickyQuickBar />
      <SocialProofToast />
    </>
  );
}
