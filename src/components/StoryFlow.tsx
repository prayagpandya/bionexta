import React from 'react';
import {
  Atom,
  Cpu,
  HeartPulse,
  Leaf,
  Sparkles,
  Sprout,
  Sun
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { storyFlow } from '../data/siteData';
import { Reveal } from './Reveal';

const stageSignals: Record<string, LucideIcon> = {
  Science: Atom,
  Plants: Sprout,
  Farms: Sprout,
  Technology: Cpu,
  'Food & Health': HeartPulse,
  Sustainability: Leaf,
  Wellness: Sun,
  'Better Future': Sparkles
};

export function StoryFlow() {
  return (
    <ol className="relative mt-14 border-l border-ivory/20 pl-6 sm:pl-10">
      {storyFlow.map((item, index) => {
        const SignalIcon = stageSignals[item.stage];
        return (
          <Reveal
            as="li"
            key={item.stage}
            delay={Math.min(index * 0.04, 0.24)}
            className="relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[34px] top-1 grid h-5 w-5 place-items-center rounded-full bg-forest-900 text-sage ring-2 ring-sage sm:-left-12">
                <SignalIcon className="h-3 w-3" />
              </span>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
              <h3 className="min-w-[210px] font-display text-[24px] font-extrabold leading-none text-ivory sm:text-[30px]">
                {item.stage}
              </h3>
              <p className="max-w-xl text-[15px] leading-relaxed text-sage-100/85">
                {item.text}
              </p>
            </div>
          </Reveal>
        );
      })}
    </ol>);

}