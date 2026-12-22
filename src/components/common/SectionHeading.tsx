interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  italicWord,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const eyebrowColor = tone === 'light' ? 'text-gold-light' : 'text-gold';
  const titleColor = tone === 'light' ? 'text-ivory' : 'text-burgundy';
  const descColor = tone === 'light' ? 'text-ivory/80' : 'text-muted';

  return (
    <div
      className={`${isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-xl'} ${className}`}
    >
      <div
        className={`flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.28em] ${eyebrowColor} ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="w-10 h-px bg-current" aria-hidden="true" />
        <span>{eyebrow}</span>
        {isCenter && <span className="w-10 h-px bg-current" aria-hidden="true" />}
      </div>
      <h2
        className={`mt-4 font-serif text-4xl sm:text-5xl lg:text-[58px] font-normal leading-[1.04] tracking-[-0.02em] ${titleColor}`}
      >
        {title}{' '}
        {italicWord && (
          <em className="font-serif italic font-normal text-gold">{italicWord}</em>
        )}
      </h2>
      {description && (
        <p className={`mt-5 text-[15px] leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
