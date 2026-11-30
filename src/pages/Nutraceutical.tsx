import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ListBlock, Callout } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const pillars = [
{ title: 'Quality', text: 'Ingredient identity, consistency and specification control.' },
{ title: 'Formulation', text: 'Designing products around a clear nutritional purpose.' },
{ title: 'Evidence', text: 'Communicating only what the science reasonably supports.' },
{ title: 'Regulatory compliance', text: 'Working within the frameworks that govern nutrition products.' }];


export function Nutraceutical() {
  return (
    <>
      <Seo
        title="Nutraceuticals | Functional Nutrition & Botanical Ingredients — Bionexta"
        description="Bionexta's nutraceutical work focuses on plant-based ingredients, functional nutrition, botanical actives, natural bioactive compounds and nutrition-focused product development." />
      
      <PageHero
        eyebrow="Science & Innovation — Nutraceuticals"
        title="Where Nutrition Meets Science."
        intro="Plant-based ingredients and functional nutrition, developed with attention to formulation, evidence and regulatory compliance."
        image={images.botanicals}
        imageAlt="Dried medicinal botanicals, turmeric root and plant powder arranged on warm beige linen"
        tint="earth"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Science & Innovation', to: '/science-innovation' },
        { label: 'Nutraceuticals' }]
        } />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Focus"
              title="From Botanical Crop to Considered Nutrition."
              intro="Because Bionexta works upstream in agriculture, nutraceutical development can begin at the crop rather than at the ingredient catalogue." />
            
            <ListBlock
              className="mt-10"
              columns={1}
              items={[
              'Plant-based ingredients',
              'Functional nutrition',
              'Nutraceutical formulations',
              'Botanical ingredients',
              'Wellness nutrition',
              'Natural bioactive compounds',
              'Nutrition-focused product development',
              'Research and innovation']
              } />
            
          </div>
          <Reveal delay={0.05} className="flex flex-col gap-8">
            <div className="border-l-2 border-gold pl-6">
              <p className="font-display text-[22px] font-extrabold leading-snug text-forest-900 sm:text-[26px]">
                Science should help people make informed choices.
              </p>
            </div>
            <img
              src={images.tourism}
              alt="A rural farm path lined with crops and baskets of freshly harvested vegetables"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover" />
            
          </Reveal>
        </div>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="Our Approach"
          title="Four Things We Will Not Compromise." />
        
        <div className="mt-12 grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, index) =>
          <Reveal
            key={item.title}
            delay={Math.min(index * 0.04, 0.16)}
            className="flex h-full flex-col bg-ivory p-7">
            
              <h3 className="font-display text-[18px] font-bold text-forest-900">
                {item.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-graphite">
                {item.text}
              </p>
            </Reveal>
          )}
        </div>
        <Callout className="mt-12" tone="compliance">
          Nutraceutical activities operate within applicable regulatory, quality
          and safety requirements. No product names, health claims, clinical
          results or certifications are presented on this website.
        </Callout>
      </Section>

      <CTASection />
    </>);

}