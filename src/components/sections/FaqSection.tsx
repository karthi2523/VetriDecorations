import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { faqs } from '../../data/content';
import { SectionHeading } from '../common/SectionHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Common Questions"
          title="Everything to know"
          italicWord="before you book"
          align="center"
        />

        <div className="mt-14 divide-y divide-beige-deep border-y border-beige-deep">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left group"
                >
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-gold mb-1">
                      {faq.category}
                    </span>
                    <span className="font-serif text-2xl sm:text-[27px] text-burgundy group-hover:text-gold transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <span className="w-9 h-9 rounded-full border border-beige-deep flex items-center justify-center shrink-0 text-burgundy group-hover:border-gold transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-sm sm:text-[15px] leading-relaxed text-muted">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
