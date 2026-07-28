import React from 'react';
import HeroSection from '@/components/sections/HeroSection';
import FeaturedCatalogSection from '@/components/sections/FeaturedCatalogSection';
import CalculatorSection from '@/components/sections/CalculatorSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CustomRequestSection from '@/components/sections/CustomRequestSection';
import FAQSection from '@/components/sections/FAQSection';
import AboutSection from '@/components/sections/AboutSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCatalogSection />
      <CalculatorSection />
      <TestimonialsSection />
      <CustomRequestSection />
      <FAQSection />
      <AboutSection />
    </>
  );
}
