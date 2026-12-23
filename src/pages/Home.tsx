import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { SectionHeading } from '../components/common/SectionHeading';
import { AnimatedButton } from '../components/animations/AnimatedButton';
import { Reveal } from '../components/common/Reveal';
import { clientLooks } from '../data/gallery';
import { SmartImage } from '../components/common/SmartImage';
import { BeforeAfterSection } from '../components/sections/BeforeAfterSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { ContactSection } from '../components/sections/ContactSection';

const featuredCelebrations = [
  { item: clientLooks['garden-stage'], position: '50% 54%' },
  { item: clientLooks['garlanded-doors'], position: '50% 38%' },
  { item: clientLooks['courtyard-stage'], position: '50% 46%' },
];

export function Home() {
  return (
    <>
      <SEO description="From intimate ceremonies to grand receptions, Vetri Wedding Event Planners designs bespoke luxury Indian wedding mandaps, floral stages, and haldi celebrations around your story." />
      <HeroSection />
      <AboutSection />
      <ServicesSection showAll={false} />

      {/* Editorial Asymmetric Featured Work Section */}
      <section className="py-20 sm:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Featured Work"
              title="Our Recent"
              italicWord="Celebrations"
              description="Selected client wedding mandaps, floral stages, and architectural ceremony styling crafted by our team."
            />
            <AnimatedButton to="/gallery" variant="primary" className="shrink-0">
              <span>View Full Gallery</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </AnimatedButton>
          </div>

          <Reveal>
            <div className="celebrations">
              {featuredCelebrations.map(({ item, position }, idx) => (
                <Link
                  key={item.id}
                  to={`/gallery?design=${item.id}`}
                  aria-label={`View ${item.title}`}
                  className="group shadow-[0_14px_38px_-12px_rgba(28,20,24,0.18)] bg-beige"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    sizes={
                      idx === 0
                        ? '(min-width: 1024px) 66vw, 100vw'
                        : '(min-width: 1024px) 33vw, 50vw'
                    }
                    style={{ objectPosition: position }}
                  />
                  <div className="celebration-caption">
                    <span className="celebration-meta">{item.category}</span>
                    <div className="flex items-end justify-between gap-3">
                      <span className="celebration-title">{item.title}</span>
                      <span className="glass-dark w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        <ArrowUpRight className="w-4 h-4 text-ivory" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <BeforeAfterSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
