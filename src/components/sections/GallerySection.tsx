import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  Heart,
  X,
} from 'lucide-react';
import { galleryCategories, galleryItems } from '../../data/gallery';
import type { GalleryCategory, GalleryItem } from '../../types';
import { useFavorites } from '../../hooks/useFavorites';
import { buildLookEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { useToast } from '../ui/ToastProvider';
import { SectionHeading } from '../common/SectionHeading';
import { SpatialGallery } from '../spatial/SpatialGallery';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | 'Saved'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { showToast } = useToast();

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Saved') return favorites.includes(item.id);
    return item.category === activeCategory;
  });

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const navigateLightbox = useCallback(
    (delta: number) => {
      if (lightboxIndex === null || filteredItems.length === 0) return;
      setLightboxIndex(
        (lightboxIndex + delta + filteredItems.length) % filteredItems.length,
      );
    },
    [lightboxIndex, filteredItems.length],
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, navigateLightbox]);

  const handleToggleFavorite = (item: GalleryItem) => {
    const saved = isFavorite(item.id);
    toggleFavorite(item.id);
    showToast({
      title: saved ? 'Removed from saved looks' : 'Saved to favourites',
      description: item.title,
      variant: saved ? 'info' : 'success',
    });
  };

  // Only show categories that have items (plus All & Saved when user saved something)
  const availableCategories = galleryCategories.filter(
    (cat) => cat === 'All' || galleryItems.some((item) => item.category === cat),
  );

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <SectionHeading
            eyebrow="Décor Portfolio"
            title="Find your"
            italicWord="signature style"
            description="Curated wedding mandaps, reception stages, marigold haldi swings, and candlelit floral tablescapes."
          />

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            {availableCategories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-medium border transition-colors duration-300 ${
                    active
                      ? 'bg-burgundy text-ivory border-burgundy'
                      : 'bg-transparent text-ink/80 border-beige-deep hover:border-gold hover:text-burgundy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'Saved'}
              onClick={() => {
                setActiveCategory('Saved');
                setLightboxIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-medium border transition-colors duration-300 ${
                activeCategory === 'Saved'
                  ? 'bg-burgundy text-ivory border-burgundy'
                  : 'bg-transparent text-ink/80 border-beige-deep hover:border-gold hover:text-burgundy'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  activeCategory === 'Saved'
                    ? 'fill-blush text-blush'
                    : favorites.length > 0
                      ? 'fill-burgundy text-burgundy'
                      : ''
                }`}
              />
              <span>Saved ({favorites.length})</span>
            </button>
          </div>
        </div>

        {/* Interactive 3D Spatial Perspective Carousel */}
        {activeCategory === 'All' && filteredItems.length > 0 && (
          <SpatialGallery
            items={filteredItems}
            onOpenLightbox={(idx) => setLightboxIndex(idx)}
          />
        )}

        {/* Responsive editorial masonry grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center border border-dashed border-beige-deep bg-ivory-soft">
            <Heart className="w-8 h-8 text-gold mx-auto mb-3" />
            <p className="font-serif text-2xl text-burgundy">No saved looks yet</p>
            <p className="text-sm text-muted mt-2 max-w-md mx-auto">
              Tap the heart icon on any décor inspiration to bookmark your favourites here.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-5 rounded-full bg-burgundy text-ivory px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors"
            >
              Explore All Looks
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                // Editorial asymmetric spans when showing all items
                const spanClass =
                  activeCategory === 'All' && idx === 0
                    ? 'lg:col-span-7'
                    : activeCategory === 'All' && idx === 1
                      ? 'lg:col-span-5'
                      : 'lg:col-span-4';

                const aspectClass =
                  activeCategory === 'All' && idx <= 1
                    ? 'aspect-[16/11] lg:aspect-[16/10]'
                    : 'aspect-[4/3.2]';

                const saved = isFavorite(item.id);

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={`group flex flex-col ${spanClass}`}
                  >
                    <div
                      className={`relative overflow-hidden bg-beige border border-beige-deep/70 cursor-pointer ${aspectClass}`}
                      onClick={() => setLightboxIndex(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setLightboxIndex(idx);
                        }
                      }}
                      aria-label={`View ${item.title} in fullscreen`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-between p-5">
                        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ivory">
                          <Expand className="w-4 h-4" />
                          <span>View Look</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleFavorite(item);
                        }}
                        aria-label={saved ? `Remove ${item.title} from favourites` : `Save ${item.title} to favourites`}
                        className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-ivory/92 backdrop-blur-xs border border-beige-deep/70 flex items-center justify-center text-burgundy hover:bg-ivory transition-transform duration-200 hover:scale-105"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            saved ? 'fill-burgundy text-burgundy' : ''
                          }`}
                        />
                      </button>

                      <span className="absolute top-3.5 left-3.5 bg-ivory/92 backdrop-blur-xs text-burgundy text-[10px] font-medium uppercase tracking-[0.2em] px-3 py-1 border border-beige-deep/70">
                        {item.category}
                        {item.isSampleConcept && (
                          <span className="ml-2 text-gold border-l border-beige-deep pl-2">
                            Concept
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="pt-4 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-2xl sm:text-[26px] text-burgundy group-hover:text-gold transition-colors leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-xs text-muted mt-1 tracking-wide">
                          {item.subtitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="shrink-0 mt-1 text-burgundy/70 hover:text-gold transition-colors"
                        aria-label={`Open ${item.title}`}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX;
              if (Math.abs(diff) > 50) {
                navigateLightbox(diff > 0 ? -1 : 1);
              }
              setTouchStartX(null);
            }}
            className="fixed inset-0 z-[80] bg-espresso/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
          >
            {/* Top bar */}
            <div
              className="flex items-center justify-between text-ivory"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs uppercase tracking-[0.22em] text-gold-light">
                0{lightboxIndex + 1} / 0{filteredItems.length} — {activeLightboxItem.category}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleToggleFavorite(activeLightboxItem)}
                  aria-label="Toggle favourite"
                  className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center hover:bg-ivory/15 transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFavorite(activeLightboxItem.id)
                        ? 'fill-blush text-blush'
                        : 'text-ivory'
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center hover:bg-ivory/15 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main image */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => navigateLightbox(-1)}
                aria-label="Previous image"
                className="hidden sm:flex absolute left-0 z-10 w-12 h-12 rounded-full border border-ivory/30 bg-espresso/40 items-center justify-center text-ivory hover:bg-ivory/15 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <motion.img
                key={activeLightboxItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="max-h-[62vh] max-w-full object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() => navigateLightbox(1)}
                aria-label="Next image"
                className="hidden sm:flex absolute right-0 z-10 w-12 h-12 rounded-full border border-ivory/30 bg-espresso/40 items-center justify-center text-ivory hover:bg-ivory/15 transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom caption & CTA */}
            <div
              className="max-w-4xl mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-between gap-5 pt-4 border-t border-ivory/15"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-1.5">
                <h3 className="font-serif text-3xl text-ivory">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-sm text-ivory/75 max-w-xl leading-relaxed">
                  {activeLightboxItem.description}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-ivory/50 mr-1">
                    Palette
                  </span>
                  {activeLightboxItem.palette.map((color) => (
                    <span
                      key={color}
                      className="w-4 h-4 rounded-full border border-ivory/35"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl(buildLookEnquiryMessage(activeLightboxItem.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ivory text-burgundy px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium hover:bg-gold-pale transition-colors"
                >
                  <span>Enquire About This Look</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
