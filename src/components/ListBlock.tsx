import React from 'react';
import { twMerge } from 'tailwind-merge';
import { Reveal } from './Reveal';

type ListBlockProps = {
  title?: string;
  items: string[];
  columns?: 1 | 2 | 3;
  tone?: 'light' | 'dark';
  className?: string;
};

export function ListBlock({
  title,
  items,
  columns = 2,
  tone = 'light',
  className
}: ListBlockProps) {
  return (
    <Reveal className={className}>
      {title ?
      <h3
        className={twMerge(
          'mb-5 font-display text-[11px] font-bold uppercase tracking-overline',
          tone === 'light' ? 'text-olive' : 'text-sage'
        )}>
        
          {title}
        </h3> :
      null}
      <ul
        className={twMerge(
          'grid gap-x-8 gap-y-0',
          columns === 2 && 'sm:grid-cols-2',
          columns === 3 && 'sm:grid-cols-2 lg:grid-cols-3'
        )}>
        
        {items.map((item) =>
        <li
          key={item}
          className={twMerge(
            'flex items-start gap-3 border-b py-3 text-[15px] leading-snug',
            tone === 'light' ?
            'border-forest-900/10 text-graphite' :
            'border-ivory/12 text-sage-100/90'
          )}>
          
            <span
            aria-hidden="true"
            className={twMerge(
              'mt-[9px] h-1.5 w-1.5 shrink-0',
              tone === 'light' ? 'bg-botanical' : 'bg-sage'
            )} />
          
            {item}
          </li>
        )}
      </ul>
    </Reveal>);

}

export function Callout({
  children,
  tone = 'note',
  className




}: {children: React.ReactNode;tone?: 'note' | 'compliance';className?: string;}) {
  return (
    <Reveal
      className={twMerge(
        'border-l-2 p-6 text-[14px] leading-relaxed sm:p-7',
        tone === 'note' ?
        'border-gold bg-beige/45 text-graphite' :
        'border-teal bg-mist text-graphite',
        className
      )}>
      
      {children}
    </Reveal>);

}