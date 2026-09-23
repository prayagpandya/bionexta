import React from 'react';
import { twMerge } from 'tailwind-merge';
import { Reveal } from './Reveal';

type Step = {title: string;text?: string;};

type ProcessStepsProps = {
  steps: Step[];
  variant?: 'flow' | 'timeline';
  tone?: 'light' | 'dark';
  className?: string;
};

export function ProcessSteps({
  steps,
  variant = 'flow',
  tone = 'light',
  className
}: ProcessStepsProps) {
  if (variant === 'timeline') {
    return (
      <ol className={twMerge('relative', className)}>
        <span
          aria-hidden="true"
          className={twMerge(
            'absolute left-[15px] top-2 h-[calc(100%-16px)] w-px',
            tone === 'light' ? 'bg-sage-200' : 'bg-ivory/20'
          )} />
        
        {steps.map((step, index) =>
        <Reveal
          as="li"
          key={step.title}
          delay={Math.min(index * 0.04, 0.24)}
          className="relative flex gap-5 pb-8 last:pb-0">
          
            <span
            className={twMerge(
              'relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full font-display text-[11px] font-bold',
              tone === 'light' ?
              'bg-forest-800 text-ivory' :
              'bg-sage text-forest-900'
            )}>
            
              {index + 1}
            </span>
            <div className="pt-1">
              <h3
              className={twMerge(
                'font-display text-[16.5px] font-bold',
                tone === 'light' ? 'text-forest-900' : 'text-ivory'
              )}>
              
                {step.title}
              </h3>
              {step.text ?
            <p
              className={twMerge(
                'mt-2 max-w-xl text-[14.5px] leading-relaxed',
                tone === 'light' ? 'text-graphite' : 'text-sage-100/85'
              )}>
              
                  {step.text}
                </p> :
            null}
            </div>
          </Reveal>
        )}
      </ol>);

  }

  return (
    <ol
      className={twMerge(
        'grid gap-px overflow-hidden border sm:grid-cols-2 lg:grid-cols-4',
        tone === 'light' ?
        'border-forest-900/12 bg-forest-900/12' :
        'border-ivory/15 bg-ivory/15',
        className
      )}>
      
      {steps.map((step, index) =>
      <Reveal
        as="li"
        key={step.title}
        delay={Math.min(index * 0.04, 0.24)}
        className={twMerge(
          'flex h-full flex-col p-6',
          tone === 'light' ? 'bg-offwhite' : 'bg-forest-700'
        )}>
        
          <span
          className={twMerge(
            'font-display text-[11px] font-bold uppercase tracking-overline',
            tone === 'light' ? 'text-olive' : 'text-sage'
          )}>
          
            Step {String(index + 1).padStart(2, '0')}
          </span>
          <h3
          className={twMerge(
            'mt-4 font-display text-[16.5px] font-bold leading-snug',
            tone === 'light' ? 'text-forest-900' : 'text-ivory'
          )}>
          
            {step.title}
          </h3>
          {step.text ?
        <p
          className={twMerge(
            'mt-2.5 text-[14px] leading-relaxed',
            tone === 'light' ? 'text-graphite' : 'text-sage-100/85'
          )}>
          
              {step.text}
            </p> :
        null}
        </Reveal>
      )}
    </ol>);

}