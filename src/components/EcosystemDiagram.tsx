import React from 'react';
import { Link } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';
import { ecosystem } from '../data/siteData';
import { Reveal } from './Reveal';

const accents: Record<string, {rule: string;dot: string;label: string;}> = {
  forest: { rule: 'bg-forest-700', dot: 'bg-forest-700', label: 'text-forest-700' },
  olive: { rule: 'bg-olive', dot: 'bg-olive', label: 'text-olive' },
  teal: { rule: 'bg-teal', dot: 'bg-teal', label: 'text-teal' },
  gold: { rule: 'bg-gold', dot: 'bg-gold', label: 'text-gold' },
  terracotta: {
    rule: 'bg-terracotta',
    dot: 'bg-terracotta',
    label: 'text-terracotta'
  }
};

export function EcosystemDiagram() {
  return (
    <div>
      <Reveal className="relative">
        <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-forest-900/15 lg:block" />
        <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
          {ecosystem.map((group, index) => {
            const accent = accents[group.accent];
            return (
              <Reveal
                as="li"
                key={group.id}
                delay={Math.min(index * 0.05, 0.25)}
                className="relative">
                
                <span
                  aria-hidden="true"
                  className={twMerge(
                    'relative z-10 block h-3.5 w-3.5 rounded-full ring-4 ring-ivory',
                    accent.dot
                  )} />
                
                <h3
                  className={twMerge(
                    'mt-6 font-display text-[11px] font-bold uppercase tracking-overline',
                    accent.label
                  )}>
                  
                  {group.category}
                </h3>
                <p className="mt-3 min-h-[3.5rem] text-[13.5px] leading-relaxed text-warmgrey">
                  {group.intro}
                </p>
                <ul className="mt-4 border-t border-forest-900/12">
                  {group.items.map((item) =>
                  <li key={item.label}>
                      <Link
                      to={item.to}
                      className="group flex items-center justify-between gap-2 border-b border-forest-900/10 py-3.5 transition-colors duration-200 ease-premium hover:text-botanical">
                      
                        <span className="font-display text-[14.5px] font-bold text-forest-900 transition-colors duration-200 ease-premium group-hover:text-botanical">
                          {item.label}
                        </span>
                        <span
                        aria-hidden="true"
                        className="font-display text-[13px] text-warmgrey/60 transition-transform duration-200 ease-premium group-hover:translate-x-0.5">
                        
                          →
                        </span>
                      </Link>
                    </li>
                  )}
                </ul>
              </Reveal>);

          })}
        </ol>
      </Reveal>
    </div>);

}