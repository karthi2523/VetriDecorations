import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Heart,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { galleryItems, clientLooks } from '../../data/gallery';
import { services } from '../../data/services';
import { buildDesignEnquiry } from '../../utils/whatsapp';
import { useFavorites } from '../../hooks/useFavorites';
import { SmartImage } from './SmartImage';

const serviceNames: Record<string, string> = {
  Wedding: 'Wedding Mandap Decoration',
  Reception: 'Reception Decoration',
  Birthday: 'Birthday Decoration',
  Entrance: 'Entrance Decoration',
  Floral: 'Floral Decoration',
};

const portfolio = galleryItems.map((item) => ({
  ...item,
  service: serviceNames[item.category] ?? `${item.category} Decoration`,
  concept: false,
  route: 'gallery',
}));

const catalogue = services.map((item) => ({
  id: 'service-' + item.id,
  image: item.image!,
  alt: item.imageAlt!,
  title: item.title,
  service: item.title,
  concept: !!item.isConcept,
  route: 'services',
}));

const designs = [...portfolio, ...catalogue];
const byId = new Map(designs.map((item) => [item.id, item]));

type Selection = { id: string; ids: string[] };

export function PhotoViewer() {
  const location = useLocation();
  const [selection, setSelection] = useState<Selection | null>(null);
  const [zoom, setZoom] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const gesture = useRef({ x: 0, y: 0, distance: 0, zoom: 1, tap: 0, pinch: false });
  const { isFavorite, toggleFavorite } = useFavorites();
  const item = selection && byId.get(selection.id);

  useEffect(() => {
    function open(id: string, ids?: string[]) {
      if (!byId.has(id)) return;
      setZoom(1);
      setSelection({
        id,
        ids: ids ?? (id.startsWith('service-') ? catalogue : portfolio).map((photo) => photo.id),
      });
    }
    const linked = new URLSearchParams(location.search).get('design');
    if (linked) open(linked);
    const receive = (event: Event) => {
      const value = (event as CustomEvent<string | Selection>).detail;
      if (typeof value === 'string') open('service-' + value);
      else open(value.id, value.ids);
    };
    window.addEventListener('design-preview', receive);
    return () => window.removeEventListener('design-preview', receive);
  }, [location.search, location.pathname]);

  const visible = !!item;
  useEffect(() => {
    if (!visible) return;
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  if (!selection || !item) return null;

  const index = selection.ids.indexOf(item.id);
  function select(id: string) {
    setZoom(1);
    setSelection((current) => current && { ...current, id });
  }
  function move(delta: number) {
    if (selection) {
      select(selection.ids[(index + delta + selection.ids.length) % selection.ids.length]);
    }
  }

  const photoId =
    Object.values(clientLooks).find((photo) => photo.image === item.image)?.id ?? item.id;
  const saved = isFavorite(photoId);

  return (
    <dialog
      ref={dialog}
      className="design-viewer"
      aria-label={item.title}
      onClose={() => setSelection(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1);
        if (e.key === 'ArrowLeft') move(-1);
      }}
    >
      <header>
        <span className="text-[11px] uppercase tracking-[0.2em] text-gold-light">
          {String(index + 1).padStart(2, '0')} / {String(selection.ids.length).padStart(2, '0')}
          <span className="mx-2 opacity-40">&middot;</span>
          {item.concept ? 'Design inspiration' : item.service}
        </span>
        <button
          type="button"
          aria-label="Close viewer"
          onClick={() => dialog.current?.close()}
          className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] text-ivory hover:border-gold-light transition-colors"
        >
          <span className="hidden sm:inline">Close</span>
          <X className="w-4 h-4" />
        </button>
      </header>

      <div
        className="design-stage"
        onDoubleClick={() => setZoom(zoom === 1 ? 2 : 1)}
        onTouchStart={(e) => {
          const [a, b] = Array.from(e.touches);
          Object.assign(gesture.current, {
            x: a.clientX,
            y: a.clientY,
            zoom,
            pinch: !!b,
            distance: b ? Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) : 0,
          });
        }}
        onTouchMove={(e) => {
          const [a, b] = Array.from(e.touches);
          if (b && gesture.current.distance) {
            setZoom(
              Math.max(
                1,
                Math.min(
                  4,
                  (gesture.current.zoom * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)) /
                    gesture.current.distance,
                ),
              ),
            );
          }
        }}
        onTouchEnd={(e) => {
          if (gesture.current.pinch) return;
          const dx = e.changedTouches[0].clientX - gesture.current.x;
          if (Math.abs(dx) > 55 && zoom === 1) move(dx < 0 ? 1 : -1);
          else if (Math.abs(dx) < 12) {
            const now = Date.now();
            if (now - gesture.current.tap < 300) setZoom(zoom === 1 ? 2 : 1);
            gesture.current.tap = now;
          }
        }}
      >
        <img
          key={item.id}
          src={item.image}
          alt={item.alt}
          style={{ transform: `scale(${zoom})` }}
        />
      </div>

      <nav aria-label="Photo controls" className="items-center">
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => move(-1)}
          className="glass-dark rounded-full w-11 h-11 flex items-center justify-center text-ivory hover:border-gold-light transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => setZoom(Math.max(1, zoom - 0.5))}
          className="glass-dark rounded-full w-11 h-11 flex items-center justify-center text-ivory hover:border-gold-light transition-colors"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <span className="text-[11px] tracking-[0.14em] text-ivory/75 min-w-[44px] text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => setZoom(Math.min(4, zoom + 0.5))}
          className="glass-dark rounded-full w-11 h-11 flex items-center justify-center text-ivory hover:border-gold-light transition-colors"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-pressed={saved}
          aria-label={saved ? 'Remove from saved' : 'Save design'}
          onClick={() => toggleFavorite(photoId)}
          className="glass-dark rounded-full h-11 px-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-ivory hover:border-gold-light transition-colors"
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-blush text-blush' : ''}`} />
          <span className="hidden sm:inline">{saved ? 'Saved' : 'Save'}</span>
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => move(1)}
          className="glass-dark rounded-full w-11 h-11 flex items-center justify-center text-ivory hover:border-gold-light transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </nav>

      <div className="design-thumbs">
        {selection.ids.slice(Math.max(0, index - 3), index + 4).map((id) => {
          const photo = byId.get(id)!;
          return (
            <button
              key={id}
              type="button"
              aria-label={'View ' + photo.title}
              aria-pressed={id === item.id}
              onClick={() => select(id)}
            >
              <SmartImage sizes="72px" src={photo.image} alt="" />
            </button>
          );
        })}
      </div>

      <footer className="flex-wrap">
        <div>
          <h2>{item.title}</h2>
          <small className="text-gold-light/90 uppercase">Design ID: {photoId}</small>
        </div>
        <a
          href={buildDesignEnquiry(item.service, photoId, item.route, item.id)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-ivory text-burgundy px-6 py-3 text-xs uppercase tracking-[0.14em] font-medium hover:bg-gold-pale transition-colors"
        >
          <span>Enquire About This Design</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </footer>
    </dialog>
  );
}
