import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { beforeAfterItems } from '../../data/content';
import { SectionHeading } from '../common/SectionHeading';

function ComparisonSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (e.buttons === 1 || e.pointerType === 'touch') {
          updateFromClientX(e.clientX);
        }
      }}
      onClick={(e) => updateFromClientX(e.clientX)}
      className="relative aspect-[16/10] w-full overflow-hidden border border-beige-deep select-none touch-none cursor-ew-resize bg-beige"
    >
      <img
        src={afterImage}
        alt={afterAlt}
        className="w-full h-full object-cover pointer-events-none"
      />
      <div
        className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
        style={{ width: `${position}%` }}
      >
        <img
          src={beforeImage}
          alt={beforeAlt}
          className="h-full max-w-none object-cover"
          style={{ width: containerRef.current?.offsetWidth || '100%' }}
        />
      </div>

      <span className="absolute top-4 left-4 bg-espresso/75 text-ivory text-[10px] uppercase tracking-[0.2em] px-3 py-1">
        Before
      </span>
      <span className="absolute top-4 right-4 bg-burgundy/85 text-ivory text-[10px] uppercase tracking-[0.2em] px-3 py-1">
        After
      </span>

      <div
        className="absolute inset-y-0 w-[2px] bg-ivory shadow-lg pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-ivory text-burgundy shadow-lg border border-gold flex items-center justify-center">
          <MoveHorizontal className="w-4 h-4" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(position)}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Comparison slider position"
        className="sr-only"
      />
    </div>
  );
}

/**
 * Hidden automatically until genuine matching before-and-after images
 * are added to `beforeAfterItems` in src/data/content.ts.
 */
export function BeforeAfterSection() {
  if (beforeAfterItems.length === 0) return null;

  return (
    <section id="transformations" className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Venue Transformations"
          title="Before &"
          italicWord="after"
          align="center"
        />
        <div className="mt-12 space-y-10">
          {beforeAfterItems.map((item) => (
            <div key={item.id} className="space-y-4">
              <ComparisonSlider
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
                beforeAlt={item.beforeAlt}
                afterAlt={item.afterAlt}
              />
              <div className="text-center">
                <h3 className="font-serif text-2xl text-burgundy">{item.title}</h3>
                {item.description && (
                  <p className="text-sm text-muted mt-1">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
