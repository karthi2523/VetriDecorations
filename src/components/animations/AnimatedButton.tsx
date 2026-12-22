import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface AnimatedButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'light' | 'outline';
  external?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

export function AnimatedButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  external = false,
  className = '',
  type = 'button',
}: AnimatedButtonProps) {
  const styleMap = {
    primary: 'bg-burgundy text-ivory hover:bg-burgundy-mid',
    light: 'bg-ivory text-burgundy hover:bg-gold-pale',
    outline:
      'border border-ivory/60 bg-espresso/25 backdrop-blur-xs text-ivory hover:bg-ivory/15 hover:border-gold-light',
  }[variant];

  const classes = `group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.99] ${styleMap} ${className}`;

  const shimmer = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-gold-light/30 to-transparent"
    />
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {shimmer}
        <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {shimmer}
        <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {shimmer}
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </button>
  );
}
