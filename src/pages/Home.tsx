import { SEO } from '../components/common/SEO';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { GallerySection } from '../components/sections/GallerySection';
import { PackagesSection } from '../components/sections/PackagesSection';
import { BeforeAfterSection } from '../components/sections/BeforeAfterSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { ContactSection } from '../components/sections/ContactSection';

export function Home() {
  return (
    <>
      <SEO description="From intimate ceremonies to grand receptions, Vetri Decor designs bespoke luxury Indian wedding mandaps, floral stages, and haldi celebrations around your story." />
      <HeroSection />
      <AboutSection />
      <ServicesSection showAll />
      <GallerySection />
      <PackagesSection />
      <BeforeAfterSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
