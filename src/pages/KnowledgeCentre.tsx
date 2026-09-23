import React, { useMemo, useState } from 'react';
import { SearchIcon, XIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ArticleCard } from '../components/ArticleCard';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { articleCategories, articles } from '../data/articles';
import { images } from '../data/siteData';

export function KnowledgeCentre() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
      category === 'All' || article.category === category;
      const matchesTerm =
      term.length === 0 ||
      article.title.toLowerCase().includes(term) ||
      article.summary.toLowerCase().includes(term);
      return matchesCategory && matchesTerm;
    });
  }, [query, category]);

  return (
    <>
      <Seo
        title="Knowledge Centre | Agriculture, Biotechnology & Sustainability Topics — Bionextaa"
        description="Explanatory topics from Bionextaa across contract farming, sustainable and precision agriculture, agricultural biotechnology, nutraceuticals, environmental credits and farm wellness." />
      
      <PageHero
        eyebrow="Knowledge Centre"
        title="Plain Explanations of Complicated Subjects."
        intro="Reference topics across agriculture, biotechnology, nutraceuticals, sustainability and wellness — written to explain, not to sell."
        image={images.agritech}
        imageAlt="A tablet showing agronomy data held above a green crop canopy"
        tint="teal"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Knowledge Centre' }]} />
      

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow={`${articles.length} Topics`}
          title="Search the Knowledge Centre."
          intro="Filter by subject area or search by keyword to find the topic you need." />
        

        <Reveal delay={0.05} className="mt-10">
          <div className="flex flex-col gap-5">
            <div className="relative max-w-xl">
              <SearchIcon
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-warmgrey"
                aria-hidden="true" />
              
              <label htmlFor="knowledge-search" className="sr-only">
                Search topics
              </label>
              <input
                id="knowledge-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search topics, e.g. soil carbon"
                className="w-full border border-forest-900/15 bg-offwhite py-3.5 pl-11 pr-11 text-[15px] text-charcoal placeholder:text-warmgrey/70 transition-colors duration-200 ease-premium focus:border-forest-800 focus:outline-none" />
              
              {query ?
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-warmgrey transition-colors duration-200 ease-premium hover:text-forest-800">
                
                  <XIcon className="h-4 w-4" aria-hidden="true" />
                </button> :
              null}
            </div>

            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap gap-2">
              
              {['All', ...articleCategories].map((option) =>
              <button
                key={option}
                type="button"
                aria-pressed={category === option}
                onClick={() => setCategory(option)}
                className={twMerge(
                  'border px-4 py-2.5 font-display text-[12px] font-bold uppercase tracking-overline transition-[background-color,border-color,color] duration-200 ease-premium',
                  category === option ?
                  'border-forest-800 bg-forest-800 text-ivory' :
                  'border-forest-900/15 bg-offwhite text-graphite hover:border-forest-800/50'
                )}>
                
                  {option}
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <p className="mt-8 text-[13.5px] text-warmgrey" role="status">
          Showing {filtered.length} of {articles.length} topics
        </p>

        {filtered.length > 0 ?
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article, index) =>
          <Reveal
            key={article.title}
            delay={Math.min(index * 0.03, 0.18)}
            className="h-full">
            
                <ArticleCard article={article} />
              </Reveal>
          )}
          </div> :

        <div className="mt-6 border border-forest-900/12 bg-offwhite p-10 text-center">
            <h3 className="font-display text-[19px] font-bold text-forest-900">
              No topics match that search
            </h3>
            <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-graphite">
              Try a different keyword, or clear the filters to browse all
              knowledge topics.
            </p>
            <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-6 border border-forest-800 px-5 py-3 font-display text-[11px] font-bold uppercase tracking-overline text-forest-800 transition-colors duration-200 ease-premium hover:bg-forest-800 hover:text-ivory">
            
              Reset filters
            </button>
          </div>
        }
      </Section>

      <CTASection heading="Want to Discuss a Topic in More Detail?" />
    </>);

}