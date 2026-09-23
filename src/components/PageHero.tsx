import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

type Crumb = {label: string;to?: string;};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  crumbs?: Crumb[];
  tint?: 'forest' | 'olive' | 'teal' | 'earth';
  children?: React.ReactNode;
};

const tints: Record<string, string> = {
  forest: 'from-forest-900/92 via-forest-900/70 to-forest-900/30',
  olive: 'from-forest-900/92 via-olive/60 to-olive/20',
  teal: 'from-forest-900/92 via-teal/60 to-teal/20',
  earth: 'from-forest-900/92 via-earth/55 to-earth/20'
};

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  crumbs,
  tint = 'forest',
  children
}: PageHeroProps) {
  return (
    <header className="relative isolate overflow-hidden bg-forest-900">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager" />
      
      <div
        className={twMerge(
          'absolute inset-0 bg-gradient-to-r',
          tints[tint]
        )}
        aria-hidden="true" />
      
      <div className="relative mx-auto max-w-content px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
        {crumbs && crumbs.length > 0 ?
        <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1 text-[12px] text-sage-100">
              {crumbs.map((crumb, index) =>
            <li key={crumb.label} className="flex items-center gap-1">
                  {crumb.to ?
              <Link
                to={crumb.to}
                className="transition-colors duration-200 ease-premium hover:text-ivory">
                
                      {crumb.label}
                    </Link> :

              <span className="text-ivory">{crumb.label}</span>
              }
                  {index < crumbs.length - 1 ?
              <ChevronRightIcon
                className="h-3.5 w-3.5 text-sage/70"
                aria-hidden="true" /> :

              null}
                </li>
            )}
            </ol>
          </nav> :
        null}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl">
          
          <p className="font-display text-[11px] font-bold uppercase tracking-overline text-sage">
            {eyebrow}
          </p>
          <h1 className="mt-5 font-display text-[34px] font-extrabold leading-[1.05] text-ivory sm:text-[48px] lg:text-[58px]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-sage-100 sm:text-[18px]">
            {intro}
          </p>
          {children ? <div className="mt-9">{children}</div> : null}
        </motion.div>
      </div>
    </header>);

}