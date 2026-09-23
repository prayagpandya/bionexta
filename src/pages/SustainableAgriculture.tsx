import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const balance = [
'Productivity',
'Soil Health',
'Water',
'Biodiversity',
'Farmer Economics'];


const focus = [
{ title: 'Soil health', text: 'Organic matter, structure and biological activity as the base layer.' },
{ title: 'Water efficiency', text: 'Getting more crop from every unit of water applied.' },
{ title: 'Biological inputs', text: 'Bio-based options integrated into practical crop management.' },
{ title: 'Crop diversity', text: 'Rotation and diversity to reduce risk and pressure.' },
{ title: 'Agroforestry', text: 'Trees as part of the productive farm system.' },
{ title: 'Resource efficiency', text: 'Less waste of inputs, water, labour and time.' },
{ title: 'Reduced agricultural waste', text: 'Better handling and use of crop residue and output.' },
{ title: 'Responsible input management', text: 'Right product, right rate, right timing.' },
{ title: 'Climate resilience', text: 'Systems that hold up through irregular seasons.' },
{ title: 'Farmer sustainability', text: 'Practices that remain viable for the farm household.' }];


export function SustainableAgriculture() {
  return (
    <>
      <Seo
        title="Sustainable & Climate-Smart Agriculture | Soil, Water & Resilience — Bionextaa"
        description="Bionextaa's sustainable and climate-smart agriculture work balances productivity with soil health, water efficiency, biodiversity, agroforestry, resource efficiency, climate resilience and farmer economics." />
      
      <PageHero
        eyebrow="Sustainability — Sustainable & Climate-Smart Agriculture"
        title="Agriculture That Works With Nature."
        intro="Sustainability in farming is not a separate programme. It is what happens when productivity, ecology and farm economics are planned together."
        image={images.hero}
        imageAlt="Crop rows stretching towards a treeline in early morning light"
        tint="olive"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Sustainability', to: '/sustainability' },
        { label: 'Sustainable Agriculture' }]
        } />
      

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="The Core Balance"
          title="Five Outcomes, Held Together."
          intro="Optimising any one of these alone tends to undermine the others. Climate-smart farming is the discipline of keeping all five in view." />
        
        <Reveal delay={0.06} className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3">
          {balance.map((item, index) =>
          <React.Fragment key={item}>
              <span className="border border-forest-900/15 bg-offwhite px-5 py-3 font-display text-[14px] font-bold text-forest-900 sm:text-[16px]">
                {item}
              </span>
              {index < balance.length - 1 ?
            <span
              aria-hidden="true"
              className="font-display text-[18px] text-olive">
              
                  +
                </span> :
            null}
            </React.Fragment>
          )}
        </Reveal>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="Practice Focus"
          title="What This Looks Like in the Field." />
        
        <div className="mt-12 grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2 lg:grid-cols-5">
          {focus.map((item, index) =>
          <Reveal
            key={item.title}
            delay={Math.min(index * 0.03, 0.24)}
            className="flex h-full flex-col bg-ivory p-6">
            
              <h3 className="font-display text-[15.5px] font-bold leading-snug text-forest-900">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-graphite">
                {item.text}
              </p>
            </Reveal>
          )}
        </div>
      </Section>

      <CTASection />
    </>);

}