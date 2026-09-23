import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import type { Article } from '../data/articles';

export function ArticleCard({ article }: {article: Article;}) {
  return (
    <article className="group flex h-full flex-col border border-forest-900/12 bg-ivory p-6 transition-colors duration-200 ease-premium hover:border-forest-800/40">
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-[10.5px] font-bold uppercase tracking-overline text-olive">
          {article.category}
        </span>
        <span className="text-[12px] text-warmgrey">{article.readTime}</span>
      </div>
      <h3 className="mt-5 font-display text-[17.5px] font-bold leading-snug text-forest-900">
        {article.title}
      </h3>
      <p className="mt-3 text-[14px] leading-relaxed text-graphite">
        {article.summary}
      </p>
      <span className="mt-auto flex items-center gap-1.5 pt-6 font-display text-[11px] font-bold uppercase tracking-overline text-forest-800">
        Read topic
        <ArrowRightIcon
          className="h-3.5 w-3.5 transition-transform duration-200 ease-premium group-hover:translate-x-0.5"
          aria-hidden="true" />
        
      </span>
    </article>);

}