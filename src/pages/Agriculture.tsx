import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { DivisionCard } from '../components/DivisionCard';
import { Reveal } from '../components/Reveal';
import { Action } from '../components/Action';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const equation = [
'Farmers',
'Science',
'Technology',
'Markets',
'Sustainability'];


const divisions = [
{
  meta: 'Farmer Partnership',
  title: 'Contract Farming',
  text: 'Structured agreements covering crop planning, guidance, quality and market linkage.',
  to: '/agriculture/contract-farming',
  image: images.farmer
},
{
  meta: 'Production',
  title: 'Agri Production',
  text: 'Planned cultivation from land assessment through to post-harvest handling.',
  to: '/agriculture/agri-production',
  image: images.tourism
},
{
  meta: 'Advisory',
  title: 'Agri Solutions',
  text: 'Soil, irrigation, nutrition, crop monitoring and farm management support.',
  to: '/agriculture/agri-solutions',
  image: images.sustainability
},
{
  meta: 'Technology',
  title: 'Agri-AI & Precision Agriculture',
  text: 'Farm data and analytics applications built around real agronomic questions.',
  to: '/agriculture/agri-ai',
  image: images.agritech
}];


const alsoPartOf = [
{
  title: 'Sustainable Agriculture',
  text: 'Productivity balanced with soil, water, biodiversity and farmer economics.',
  to: '/sustainability/sustainable-agriculture'
},
{
  title: 'Farm Management',
  text: 'Coordinating operations, inputs, labour and records across a season.',
  to: '/agriculture/agri-solutions'
},
{
  title: 'Crop Planning',
  text: 'Choosing the right crop, window and input plan before the season starts.',
  to: '/agriculture/agri-production'
},
{
  title: 'Agricultural Tourism',
  text: 'Opening the farm to families, schools, teams and travellers.',
  to: '/wellness/agricultural-tourism'
}];


export function Agriculture() {
  return (
    <>
      <Seo
        title="Agriculture | Contract Farming, Agri Production & Agri Solutions — Bionextaa"
        description="Bionextaa's agriculture ecosystem spans contract farming, agri production, agri solutions, agri-AI, sustainable agriculture, farm management, crop planning and agricultural tourism." />
      
      <PageHero
        eyebrow="Agriculture"
        title="Growing More Than Crops."
        intro="Agriculture at Bionextaa is a partnership between farmers, science, technology, markets and sustainability — each one weaker without the others."
        image={images.hero}
        imageAlt="Rows of green crops in a large field at sunrise with mist over the land"
        tint="olive"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Agriculture' }]} />
      

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="The Core Concept"
          title="Five Things That Have to Work Together."
          intro="A farm plan that ignores the market fails commercially. A market plan that ignores agronomy fails in the field. We plan for both at once." />
        
        <Reveal delay={0.06} className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3">
          {equation.map((item, index) =>
          <React.Fragment key={item}>
              <span className="border border-forest-900/15 bg-offwhite px-5 py-3 font-display text-[14px] font-bold text-forest-900 sm:text-[16px]">
                {item}
              </span>
              {index < equation.length - 1 ?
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
          eyebrow="Agriculture Divisions"
          title="Four Divisions, One Field." />
        
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {divisions.map((division) =>
          <DivisionCard key={division.title} {...division} />
          )}
        </div>
      </Section>

      <Section className="bg-olive/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Also Part of Agriculture"
            title="The Work That Connects the Divisions."
            intro="Some of our agricultural work sits across divisions rather than inside any single one." />
          
          <ul className="border-t border-forest-900/12">
            {alsoPartOf.map((item, index) =>
            <Reveal
              as="li"
              key={item.title}
              delay={Math.min(index * 0.04, 0.16)}
              className="border-b border-forest-900/12 py-6">
              
                <h3 className="font-display text-[18px] font-bold text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-graphite">
                  {item.text}
                </p>
                <Action
                to={item.to}
                variant="secondary"
                className="mt-4 border-0 px-0 py-0 text-forest-800 hover:bg-transparent">
                
                  Learn more
                </Action>
              </Reveal>
            )}
          </ul>
        </div>
      </Section>

      <CTASection />
    </>);

}