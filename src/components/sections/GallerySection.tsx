import { SmartImage } from '../common/SmartImage';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Expand, Heart } from 'lucide-react';
import { galleryCategories, galleryItems } from '../../data/gallery';
import type { GalleryCategory, GalleryItem } from '../../types';
import { useFavorites } from '../../hooks/useFavorites';
import { useToast } from '../ui/ToastProvider';
import { SectionHeading } from '../common/SectionHeading';
import { SpatialGallery } from '../spatial/SpatialGallery';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

const PAGE_SIZE = 8;

function getTileLayout(item: GalleryItem, idx: number, isAll: boolean) {
  const isPortrait =
    Boolean(item.width && item.height && item.height > item.width * 1.15);

  if (isAll) {
    // Editorial asymmetric rhythm repeating every 5 items
    const slot = idx % 5;
    if (slot === 0) {
      return {
        span: 'md:col-span-2 lg:col-span-7',
        aspect: isPortrait ? 'aspect-[4/5]' : 'aspect-[16/10]',
        sizes: '(min-width: 1024px) 58vw, 100vw',
        featured: true,
      };
    }
    if (slot === 1) {
      return {
        span: 'md:col-span-1 lg:col-span-5',
        aspect: isPortrait ? 'aspect-[4/5]' : 'aspect-[4/3]',
        sizes: '(min-width: 1024px) 40vw, 50vw',
        featured: true,
      };
    }
    return {
      span: 'md:col-span-1 lg:col-span-4',
      aspect: isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]',
      sizes: '(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw',
      featured: false,
    };
  }

  return {
    span: 'md:col-span-1 lg:col-span-4',
    aspect: isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]',
    sizes: '(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw',
    featured: false,
  };
}

export function GallerySection() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | 'Saved'>('All');
  const { favorites: savedIds, toggleFavorite, isFavorite } = useFavorites();
  const favorites = savedIds.filter((id) => galleryItems.some((item) => item.id === id));
  const { showToast } = useToast();
  const reduced = useReducedMotionPreference();

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Saved') return favorites.includes(item.id);
    return item.category === activeCategory;
  });

  const shownItems = filteredItems.slice(0, visibleCount);
  const remaining = Math.max(0, filteredItems.length - shownItems.length);

  const openPhoto = (index: number) =>
    window.dispatchEvent(
      new CustomEvent('design-preview', {
        detail: { id: filteredItems[index].id, ids: filteredItems.map((item) => item.id) },
      }),
    );

  const handleToggleFavorite = (item: GalleryItem) => {
    const saved = isFavorite(item.id);
    toggleFavorite(item.id);
    showToast({
      title: saved ? 'Removed from saved looks' : 'Saved to favourites',
      description: item.title,
      variant: saved ? 'info' : 'success',
    });
  };

  const availableCategories = galleryCategories.filter(
    (cat) => cat === 'All' || galleryItems.some((item) => item.category === cat),
  );

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-ivory overflow-x-clip">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial header inspired by Goodside & Artforum */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-beige-deep/80">
          <SectionHeading
            eyebrow="Editorial Portfolio"
            title="Curated client"
            italicWord="celebrations"
            description="Authentic mandaps, floral stages, chandelier receptions, and ceremony entrances—arranged naturally around each photograph’s proportion."
          />
          <p className="text-xs uppercase tracking-[0.22em] text-muted shrink-0 lg:pb-2">
            Showing <strong className="text-burgundy font-medium">{shownItems.length}</strong> of{' '}
            <strong className="text-burgundy font-medium">{filteredItems.length}</strong>{' '}
            photographs
          </p>
        </div>

        {/* Category Filter Bar with animated active pill */}
        <div
          className="flex items-center gap-2 overflow-x-auto whitespace-nowrap py-7"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {availableCategories.map((category) => {
            const active = activeCategory === category;
            const count = galleryItems.filter(
              (item) => category === 'All' || item.category === category,
            ).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setVisibleCount(PAGE_SIZE);
                  setActiveCategory(category);
                }}
                className={`relative px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-medium border transition-colors duration-300 ${
                  active
                    ? 'text-ivory border-burgundy'
                    : 'bg-transparent text-ink/80 border-beige-deep hover:border-gold hover:text-burgundy'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-burgundy -z-0"
                  />
                )}
                <span className="relative z-10">
                  {category} ({count})
                </span>
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'Saved'}
            onClick={() => {
              setVisibleCount(PAGE_SIZE);
              setActiveCategory('Saved');
            }}
            className={`relative inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-medium border transition-colors duration-300 ${
              activeCategory === 'Saved'
                ? 'text-ivory border-burgundy'
                : 'bg-transparent text-ink/80 border-beige-deep hover:border-gold hover:text-burgundy'
            }`}
          >
            {activeCategory === 'Saved' && (
              <motion.span
                layoutId="gallery-filter-pill"
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                className="absolute inset-0 rounded-full bg-burgundy -z-0"
              />
            )}
            <Heart
              className={`relative z-10 w-3.5 h-3.5 ${
                activeCategory === 'Saved'
                  ? 'fill-blush text-blush'
                  : favorites.length > 0
                    ? 'fill-burgundy text-burgundy'
                    : ''
              }`}
            />
            <span className="relative z-10">Saved ({favorites.length})</span>
          </button>
        </div>

        {/* Interactive 3D Spatial Perspective Carousel */}
        {activeCategory === 'All' && filteredItems.length > 0 && (
          <SpatialGallery
            items={filteredItems.slice(0, 5)}
            onOpenLightbox={(idx) => openPhoto(idx)}
          />
        )}

        {/* Asymmetric Editorial Masonry Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-beige-deep bg-ivory-soft">
            <Heart className="w-8 h-8 text-gold mx-auto mb-3" />
            <p className="font-serif text-3xl text-burgundy">No saved looks yet</p>
            <p className="text-sm text-muted mt-2 max-w-md mx-auto">
              Tap the heart icon on any décor photograph to bookmark your favourites here.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-6 rounded-full bg-burgundy text-ivory px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors"
            >
              Explore All Looks
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-6 lg:gap-x-8 gap-y-10 lg:gap-y-12 items-start"
          >
            <AnimatePresence mode="popLayout">
              {shownItems.map((item, idx) => {
                const saved = isFavorite(item.id);
                const layout = getTileLayout(item, idx, activeCategory === 'All');

                return (
                  <motion.article
                    key={item.id}
                    layout={!reduced}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.55,
                      delay: Math.min((idx % 3) * 0.06, 0.18),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group flex flex-col ${layout.span}`}
                  >
                    {/* Archival ivory-matted photograph frame */}
                    <div
                      className="relative bg-ivory p-2 border border-beige-deep/85 shadow-[0_14px_38px_-16px_rgba(28,20,24,0.16)] cursor-zoom-in transition-shadow duration-500 group-hover:shadow-[0_22px_50px_-14px_rgba(28,20,24,0.22)]"
                      onClick={() => openPhoto(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          openPhoto(idx);
                        }
                      }}
                      aria-label={`View ${item.title} in fullscreen`}
                    >
                      <div className={`relative overflow-hidden bg-beige ${layout.aspect}`}>
                        <SmartImage
                          src={item.image}
                          alt={item.alt}
                          sizes={layout.sizes}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        />

                        {/* Hover-only subtle bottom caption veil (never darkens photo at rest) */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-espresso/65 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-between text-ivory">
                          <span className="text-[11px] uppercase tracking-[0.2em]">
                            Open Fullscreen
                          </span>
                          <span className="glass-dark w-9 h-9 rounded-full flex items-center justify-center">
                            <Expand className="w-4 h-4" />
                          </span>
                        </div>

                        {/* Save favourite button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleFavorite(item);
                          }}
                          aria-label={
                            saved
                              ? `Remove ${item.title} from favourites`
                              : `Save ${item.title} to favourites`
                          }
                          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-ivory/92 backdrop-blur-xs border border-beige-deep/70 flex items-center justify-center text-burgundy hover:bg-ivory transition-transform duration-200 hover:scale-105"
                        >
                          <Heart
                            className={`w-4 h-4 transition-colors ${
                              saved ? 'fill-burgundy text-burgundy' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Minimal editorial caption outside the photo */}
                    <div className="pt-4 px-1 flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.22em] text-gold font-medium">
                          <span>{item.category}</span>
                          {layout.featured && (
                            <span className="text-muted/70">&middot; Featured</span>
                          )}
                        </div>
                        <h3 className="mt-1 font-serif text-2xl sm:text-[27px] text-burgundy group-hover:text-gold transition-colors leading-tight">
                          {item.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => openPhoto(idx)}
                        className="shrink-0 mt-2 text-burgundy/70 hover:text-gold transition-colors"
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

        {/* Load More control */}
        {remaining > 0 && (
          <div className="mt-16 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="group inline-flex items-center gap-2.5 rounded-full bg-burgundy text-ivory px-8 py-3.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors shadow-[0_10px_28px_-10px_rgba(104,36,56,0.4)]"
            >
              <span>Load More Photographs ({remaining} remaining)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
