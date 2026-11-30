import React from 'react';
import { Link } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';
import {
  ArrowRight,
  Compass,
  Cpu,
  FlaskConical,
  Leaf,
  Sprout
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ecosystem } from '../data/siteData';
import { Reveal } from './Reveal';

const accents: Record<string, {label: string;signal: string;}> = {
  forest: { label: 'text-forest-700', signal: 'bg-forest-700/10 text-forest-700' },
  olive: { label: 'text-olive', signal: 'bg-olive/10 text-olive' },
  teal: { label: 'text-teal', signal: 'bg-teal/10 text-teal' },
  gold: { label: 'text-gold', signal: 'bg-gold/10 text-gold' },
  terracotta: {
    label: 'text-terracotta',
    signal: 'bg-terracotta/10 text-terracotta'
  }
};

const signals: Record<string, LucideIcon> = {
  science: FlaskConical,
  agriculture: Sprout,
  technology: Cpu,
  sustainability: Leaf,
  experience: Compass
};

export function EcosystemDiagram() {
  return (
    <div>
      <Reveal className="relative">
        <div className="absolute left-0 right-0 top-5 hidden h-px bg-forest-900/15 lg:block" />
        <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
          {ecosystem.map((group, index) => {
            const accent = accents[group.accent];
            const SignalIcon = signals[group.id];
            return (
              <Reveal
                as="li"
                key={group.id}
                delay={Math.min(index * 0.05, 0.25)}
                className="relative">
                
                <span
                  aria-hidden="true"
                  className={twMerge(
                    'relative z-10 grid h-10 w-10 place-items-center rounded-full ring-4 ring-ivory',
                    accent.signal
                  )}>
                  <SignalIcon className="h-5 w-5" />
                </span>
                {index < ecosystem.length - 1 ?
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -right-4 top-[13px] hidden h-4 w-4 text-warmgrey/60 lg:block" /> :
                null}
                
                <h3
                  className={twMerge(
                    'mt-5 font-display text-[11px] font-bold uppercase tracking-overline',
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