import React from 'react';

export function PartnershipCard({
  title,
  text



}: {title: string;text: string;}) {
  return (
    <div className="flex h-full flex-col border border-forest-900/12 bg-offwhite p-6 transition-colors duration-200 ease-premium hover:border-forest-800/40 sm:p-7">
      <h3 className="font-display text-[17.5px] font-bold leading-snug text-forest-900">
        {title}
      </h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-graphite">{text}</p>
    </div>);

}