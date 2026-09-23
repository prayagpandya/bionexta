import React from 'react';

export function ValueCard({
  index,
  title,
  text




}: {index: number;title: string;text: string;}) {
  return (
    <div className="flex h-full flex-col border-t-2 border-forest-800/80 bg-ivory p-6 sm:p-7">
      <span className="font-display text-[11px] font-bold uppercase tracking-overline text-warmgrey">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="mt-5 font-display text-[19px] font-bold text-forest-900">
        {title}
      </h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-graphite">{text}</p>
    </div>);

}