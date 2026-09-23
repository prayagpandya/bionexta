import React from 'react';
import { storyFlow } from '../data/siteData';
import { Reveal } from './Reveal';

export function StoryFlow() {
  return (
    <ol className="relative mt-14 border-l border-ivory/20 pl-6 sm:pl-10">
      {storyFlow.map((item, index) =>
      <Reveal
        as="li"
        key={item.stage}
        delay={Math.min(index * 0.04, 0.24)}
        className="relative pb-10 last:pb-0">
        
          <span
          aria-hidden="true"
          className="absolute -left-[26px] top-3 h-2 w-2 rounded-full bg-sage ring-4 ring-forest-900 sm:-left-[42px]" />
        
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
            <h3 className="min-w-[210px] font-display text-[24px] font-extrabold leading-none text-ivory sm:text-[30px]">
              {item.stage}
            </h3>
            <p className="max-w-xl text-[15px] leading-relaxed text-sage-100/85">
              {item.text}
            </p>
          </div>
        </Reveal>
      )}
    </ol>);

}