import { SEO } from '../components/common/SEO';
import { PageHero } from '../components/common/PageHero';
import { PlannerSection } from '../components/sections/PlannerSection';

export function WeddingPlanner() {
  return (
    <>
      <SEO title="Wedding Planner" description="Build your custom wedding décor brief in seven easy steps and send it directly via WhatsApp." />
      <PageHero
        eyebrow="Interactive Planner"
        title="Plan your wedding"
        italicWord="décor brief"
        description="Choose your ceremony, aesthetic, palette, and indicative budget to receive a tailored consultation."
      />
      <PlannerSection />
    </>
  );
}
