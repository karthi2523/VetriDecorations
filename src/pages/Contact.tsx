import { SEO } from '../components/common/SEO';
import { PageHero } from '../components/common/PageHero';
import { ContactSection } from '../components/sections/ContactSection';
import { FaqSection } from '../components/sections/FaqSection';

export function Contact() {
  return (
    <>
      <SEO title="Contact" description="Contact Vetri Wedding Event Planners via WhatsApp enquiry to reserve your celebration date." />
      <PageHero
        eyebrow="Contact"
        title="Start a conversation"
        italicWord="with us"
        description="We would love to hear about your date, venue, and the atmosphere you envision."
      />
      <ContactSection />
      <FaqSection />
    </>
  );
}
