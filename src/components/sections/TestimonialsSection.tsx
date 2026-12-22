import { Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { testimonials } from '../../data/content';
import { SectionHeading } from '../common/SectionHeading';

/**
 * Hidden automatically when no verified real testimonials exist.
 * Add verified reviews in src/data/content.ts to enable this carousel.
 */
export function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 bg-beige/45 border-y border-beige-deep/60"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Kind Words"
          title="Stories from our"
          italicWord="couples"
          align="center"
        />

        <div className="mt-12">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={28}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 6500, disableOnInteraction: true }}
            className="pb-12"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <blockquote className="text-center max-w-2xl mx-auto px-4">
                  <Quote className="w-8 h-8 text-gold/70 mx-auto mb-5" />
                  <p className="font-serif italic text-2xl sm:text-3xl leading-relaxed text-burgundy">
                    “{item.quote}”
                  </p>
                  <footer className="mt-7 flex flex-col items-center gap-2">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-14 h-14 rounded-full object-cover border border-gold/50"
                      />
                    )}
                    <cite className="not-italic text-sm font-medium uppercase tracking-[0.18em] text-burgundy">
                      {item.name}
                    </cite>
                    <span className="text-xs text-muted">
                      {item.eventType} · {item.location}
                    </span>
                  </footer>
                </blockquote>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
