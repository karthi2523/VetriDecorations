import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { PageHero } from '../components/common/PageHero';
import { AboutSection } from '../components/sections/AboutSection';
import { FaqSection } from '../components/sections/FaqSection';
import { Reveal } from '../components/common/Reveal';

const processSteps = [
  {
    number: '01',
    title: 'Listening & Discovery',
    description:
      'We begin by understanding your rituals, family priorities, venue architecture, and preferred colour mood.',
  },
  {
    number: '02',
    title: 'Concept & Floral Direction',
    description:
      'We curate a cohesive palette of seasonal flowers, fabrics, brassware, chandeliers, and seating layouts.',
  },
  {
    number: '03',
    title: 'Artisanal Installation',
    description:
      'Our styling team builds every arch, mandap, and tablescape with calm precision ahead of your ceremony.',
  },
  {
    number: '04',
    title: 'Celebration in Full Bloom',
    description:
      'Every floral angle and warm light is refined for both guest comfort and timeless wedding photography.',
  },
];

export function About() {
  return (
    <>
      <SEO title="About Us" description="Discover Vetri Wedding Event Planners's luxury Indian wedding and event decoration philosophy." />
      <PageHero
        eyebrow="About Vetri Wedding Event Planners"
        title="Design rooted in"
        italicWord="tradition & romance"
        description="We believe wedding décor should feel lived-in, luminous, and unmistakably yours."
      />
      <AboutSection compact />

      <section className="py-20 sm:py-24 bg-beige/50 border-y border-beige-deep/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold font-medium">
            Our Creative Process
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-burgundy">
            From first conversation to <em className="italic text-gold">final petal</em>
          </h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.07}>
                <div className="border-t border-gold/50 pt-5">
                  <span className="font-serif italic text-3xl text-gold">{step.number}</span>
                  <h3 className="mt-3 font-serif text-2xl text-burgundy">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to="/planner"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors"
            >
              <span>Begin Your Plan</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
