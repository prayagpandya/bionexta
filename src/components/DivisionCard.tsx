import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

type DivisionCardProps = {
  title: string;
  text: string;
  to?: string;
  meta?: string;
  image?: string;
  tone?: 'light' | 'dark';
  className?: string;
};

export function DivisionCard({
  title,
  text,
  to,
  meta,
  image,
  tone = 'light',
  className
}: DivisionCardProps) {
  const inner =
  <div
    className={twMerge(
      'group flex h-full flex-col border transition-[border-color,background-color] duration-200 ease-premium',
      tone === 'light' ?
      'border-forest-900/12 bg-offwhite hover:border-forest-800/40' :
      'border-ivory/15 bg-forest-700 hover:border-sage/60',
      className
    )}>
    
      {image ?
    <div className="aspect-[16/10] overflow-hidden">
          <img
        src={image}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 ease-premium group-hover:scale-[1.03]" />
      
        </div> :
    null}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {meta ?
      <p
        className={twMerge(
          'mb-4 font-display text-[10.5px] font-bold uppercase tracking-overline',
          tone === 'light' ? 'text-olive' : 'text-sage'
        )}>
        
            {meta}
          </p> :
      null}
        <h3
        className={twMerge(
          'font-display text-[19px] font-bold leading-snug',
          tone === 'light' ? 'text-forest-900' : 'text-ivory'
        )}>
        
          {title}
        </h3>
        <p
        className={twMerge(
          'mt-3 text-[14.5px] leading-relaxed',
          tone === 'light' ? 'text-graphite' : 'text-sage-100/85'
        )}>
        
          {text}
        </p>
        {to ?
      <span
        className={twMerge(
          'mt-auto flex items-center gap-1.5 pt-6 font-display text-[11px] font-bold uppercase tracking-overline',
          tone === 'light' ? 'text-forest-800' : 'text-ivory'
        )}>
        
            Explore
            <ArrowUpRightIcon
          className="h-3.5 w-3.5 transition-transform duration-200 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true" />
        
          </span> :
      null}
      </div>
    </div>;


  if (to) {
    return (
      <Link to={to} className="block h-full">
        {inner}
      </Link>);

  }
  return inner;
}