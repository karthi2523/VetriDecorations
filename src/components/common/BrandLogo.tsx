import { siteConfig } from '../../config/siteConfig';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = 'dark',
  showSubtitle = false,
  className = '',
}: BrandLogoProps) {
  const strokeColor = tone === 'light' ? '#F2D4D0' : '#8F3A51';
  const textColor = tone === 'light' ? 'text-ivory' : 'text-burgundy';
  const subColor = tone === 'light' ? 'text-gold-light' : 'text-muted';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="40"
        height="38"
        viewBox="0 0 50 46"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.4"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-500 group-hover:scale-105"
      >
        <path d="M25 40Q6 23 25 3Q44 23 25 40ZM25 40Q5 35 7 12L17 17M25 40Q45 35 43 12L33 17M25 40Q5 44 1 24L9 26M25 40Q45 44 49 24L41 26" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif max-w-[178px] leading-[1.05] text-[19px] sm:text-[22px] font-medium tracking-[0.06em] ${textColor}`}
        >
          {siteConfig.brandName}
        </span>
        {showSubtitle && (
          <span
            className={`text-[9px] font-medium uppercase tracking-[0.26em] mt-1 ${subColor}`}
          >
            {siteConfig.brandSubtitle}
          </span>
        )}
      </span>
    </span>
  );
}
