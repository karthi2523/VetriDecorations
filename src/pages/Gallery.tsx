import { SEO } from '../components/common/SEO';
import { PageHero } from '../components/common/PageHero';
import { GallerySection } from '../components/sections/GallerySection';
import { BeforeAfterSection } from '../components/sections/BeforeAfterSection';

export function Gallery() {
  return (
    <>
      <SEO title="Portfolio Gallery" description="Browse Vetri Wedding Event Planners's wedding mandap, reception stage, birthday, and floral décor portfolio." />
      <PageHero
        eyebrow="Portfolio Gallery"
        title="Celebrations"
        italicWord="in full bloom"
        description="Save your favourite looks and enquire directly on WhatsApp to customise any concept for your venue."
      />
      <GallerySection />
      <BeforeAfterSection />
    </>
  );
}
