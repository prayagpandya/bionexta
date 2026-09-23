import React from 'react';
import { Link } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

type Variant = 'primary' | 'secondary' | 'onDark' | 'quiet';
type Size = 'md' | 'lg';

const base =
'inline-flex items-center justify-center gap-2 font-display text-[11px] sm:text-xs font-bold uppercase tracking-overline transition-[background-color,color,border-color,transform] duration-200 ease-premium focus-visible:outline-2 focus-visible:outline-offset-2';

const variants: Record<Variant, string> = {
  primary:
  'bg-forest-800 text-ivory border border-forest-800 hover:bg-forest-600 active:translate-y-px',
  secondary:
  'bg-transparent text-forest-800 border border-forest-800/30 hover:border-forest-800 hover:bg-forest-800/5 active:translate-y-px',
  onDark:
  'bg-ivory text-forest-900 border border-ivory hover:bg-sage-100 active:translate-y-px',
  quiet:
  'bg-transparent text-ivory border border-ivory/40 hover:border-ivory hover:bg-ivory/10 active:translate-y-px'
};

const sizes: Record<Size, string> = {
  md: 'px-5 py-3',
  lg: 'px-7 py-4'
};

type CommonProps = {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ActionProps = CommonProps & {
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
};

export function Action({
  children,
  variant = 'primary',
  size = 'md',
  className,
  to,
  href,
  onClick,
  type = 'button',
  disabled,
  ariaLabel
}: ActionProps) {
  const classes = twMerge(base, variants[variant], sizes[size], className);

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>);

  }

  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...external ?
        { target: '_blank', rel: 'noopener noreferrer' } :
        {}}>
        
        {children}
      </a>);

  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={twMerge(classes, disabled && 'opacity-60 cursor-not-allowed')}>
      
      {children}
    </button>);

}