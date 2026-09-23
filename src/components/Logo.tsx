import React from 'react';
import { Link } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

/**
 * Typographic wordmark. No official logo asset was supplied with the source
 * content, so the brand is set in type rather than inventing a symbol.
 * Drop the official logo file in here when it is available.
 */
export function Logo({
  tone = 'dark',
  className



}: {tone?: 'dark' | 'light';className?: string;}) {
  return (
    <Link
      to="/"
      className={twMerge(
        'group inline-flex items-center gap-3 transition-opacity duration-200 ease-premium hover:opacity-85',
        className
      )}
      aria-label="Bionextaa Life Science Pvt. Ltd. — Home">
      
      <span
        aria-hidden="true"
        className={twMerge(
          'grid h-10 w-10 shrink-0 place-items-center border',
          tone === 'dark' ?
          'border-forest-800/25 bg-forest-800 text-ivory' :
          'border-ivory/30 bg-ivory/10 text-ivory'
        )}>
        
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 21V9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round" />
          
          <path
            d="M12 13c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round" />
          
          <path
            d="M12 11C12 7.7 9.3 5 6 5c0 3.3 2.7 6 6 6Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round" />
          
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={twMerge(
            'font-display text-[15px] font-extrabold tracking-tight sm:text-[17px]',
            tone === 'dark' ? 'text-forest-900' : 'text-ivory'
          )}>
          
          BIONEXTAA
        </span>
        <span
          className={twMerge(
            'mt-1 font-display text-[9px] font-semibold uppercase tracking-overline',
            tone === 'dark' ? 'text-warmgrey' : 'text-sage'
          )}>
          
          Life Science Pvt. Ltd.
        </span>
      </span>
    </Link>);

}