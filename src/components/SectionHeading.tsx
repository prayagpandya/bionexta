import React from 'react';
import { twMerge } from 'tailwind-merge';
import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
  titleClassName?: string;
  level?: 'h2' | 'h3';
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  className,
  titleClassName,
  level = 'h2'
}: SectionHeadingProps) {
  const Tag = level;
  return (
    <Reveal
      className={twMerge(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}>
      
      {eyebrow ?
      <p
        className={twMerge(
          'mb-4 font-display text-[11px] font-bold uppercase tracking-overline',
          tone === 'dark' ? 'text-botanical' : 'text-sage'
        )}>
        
          {eyebrow}
        </p> :
      null}
      <Tag
        className={twMerge(
          'font-display font-extrabold leading-[1.08]',
          level === 'h2' ?
          'text-[30px] sm:text-[40px] lg:text-[46px]' :
          'text-[24px] sm:text-[30px]',
          tone === 'dark' ? 'text-forest-900' : 'text-ivory',
          titleClassName
        )}>
        
        {title}
      </Tag>
      {intro ?
      <p
        className={twMerge(
          'mt-5 text-[16px] leading-relaxed sm:text-[17px]',
          tone === 'dark' ? 'text-graphite' : 'text-sage-100'
        )}>
        
          {intro}
        </p> :
      null}
    </Reveal>);

}

export function Section({
  children,
  className,
  id,
  as = 'section'





}: {children: React.ReactNode;className?: string;id?: string;as?: 'section' | 'div';}) {
  const Tag = as;
  return (
    <Tag
      id={id}
      className={twMerge('px-5 py-16 sm:px-8 sm:py-20 lg:py-28', className)}>
      
      <div className="mx-auto max-w-content">{children}</div>
    </Tag>);

}