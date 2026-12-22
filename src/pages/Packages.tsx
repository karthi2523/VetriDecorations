import { SEO } from '../components/common/SEO';
import { PageHero } from '../components/common/PageHero';
import { PackagesSection } from '../components/sections/PackagesSection';
import { FaqSection } from '../components/sections/FaqSection';

export function Packages() {
  return (
    <>
      <SEO title="Packages" description="Compare Essential, Premium, Luxury, and Custom decoration packages and request a tailored quote." />
      <PageHero
        eyebrow="Decoration Packages"
        title="Thoughtful collections,"
        italicWord="custom quoted"
        description="Every celebration is priced transparently around your venue scale, floral seasonality, and lighting design."
      />
      <PackagesSection />
      <FaqSection />
    </>
  );
}
