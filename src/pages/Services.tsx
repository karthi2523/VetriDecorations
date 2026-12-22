import { SEO } from '../components/common/SEO';
import { PageHero } from '../components/common/PageHero';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ContactSection } from '../components/sections/ContactSection';

export function Services() {
  return (
    <>
      <SEO title="Services" description="Explore wedding mandaps, reception stages, haldi, mehendi, floral, and corporate event decoration services." />
      <PageHero
        eyebrow="Our Services"
        title="Bespoke styling for"
        italicWord="every milestone"
        description="Intimate ceremonies, vibrant daytime rituals, and candlelit grand receptions designed around your story."
      />
      <ServicesSection showAll />
      <ContactSection />
    </>
  );
}
