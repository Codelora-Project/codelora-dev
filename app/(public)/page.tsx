import React from 'react';
import HeroSection from '@/components/sections/HeroSection';
import TechMarqueeSection from '@/components/sections/TechMarqueeSection';
import FeaturedCatalogSection from '@/components/sections/FeaturedCatalogSection';
import CalculatorSection from '@/components/sections/CalculatorSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CustomRequestSection from '@/components/sections/CustomRequestSection';
import FAQSection from '@/components/sections/FAQSection';
import AboutSection from '@/components/sections/AboutSection';
import { getPublishedFAQs, getPublishedProducts, getPublishedTestimonials } from '@/lib/content/public-data';

export default async function HomePage() {
  const [products, faqs, testimonials] = await Promise.all([
    getPublishedProducts(),
    getPublishedFAQs(),
    getPublishedTestimonials(),
  ]);
  return (
    <>
      <HeroSection />
      <TechMarqueeSection />
      <FeaturedCatalogSection products={products} />
      <CalculatorSection products={products} />
      <TestimonialsSection testimonials={testimonials} />
      <CustomRequestSection />
      <FAQSection faqs={faqs} />
      <AboutSection />
    </>
  );
}
