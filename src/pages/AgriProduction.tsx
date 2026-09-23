import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ProcessSteps } from '../components/ProcessSteps';
import { Callout } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const steps = [
{ title: 'Land Assessment', text: 'Soil, water, history and suitability of the plot.' },
{ title: 'Crop Planning', text: 'Crop, variety and calendar chosen for the conditions.' },
{ title: 'Input Planning', text: 'Nutrition, biological inputs and protection planned ahead.' },
{ title: 'Cultivation', text: 'Field operations carried out to the agreed plan.' },
{ title: 'Crop Monitoring', text: 'Stage-wise observation of growth, stress and pressure.' },
{ title: 'Harvest Management', text: 'Harvest timed to maturity, quality and logistics.' },
{ title: 'Post-Harvest Handling', text: 'Cleaning, grading, drying or storage as the crop requires.' },
{ title: 'Market Linkage', text: 'Aggregated output connected to identified demand.' }];


const cropCategories = [
'Medicinal & aromatic crops',
'Nutraceutical crops',
'Horticultural crops',
'Vegetables',
'Fruits',
'Herbs',
'Specialty crops',
'Seed production'];


export function AgriProduction() {
  return (
    <>
      <Seo
        title="Agri Production | From Seed to Harvest — Bionextaa"
        description="Bionextaa agri production covers land assessment, crop planning, input planning, cultivation, crop monitoring, harvest management, post-harvest handling and market linkage." />
      
      <PageHero
        eyebrow="Agriculture — Agri Production"
        title="From Seed to Harvest."
        intro="Production planned as one continuous sequence, so that decisions taken at land assessment still make sense at market linkage."
        image={images.tourism}
        imageAlt="A farm path lined with crops and baskets of harvested vegetables"
        tint="olive"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Agriculture', to: '/agriculture' },
        { label: 'Agri Production' }]
        } />
      

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="Production Sequence"
          title="Eight Stages, One Crop Cycle." />
        
        <ProcessSteps className="mt-12" steps={steps} />
      </Section>

      <Section className="bg-offwhite">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Potential Crop Categories"
              title="Categories We Are Set Up to Work With."
              intro="These are potential crop categories for production planning based on agro-climatic suitability and demand — not a statement that every crop is currently under cultivation." />
            
            <Callout className="mt-9">
              Crop categories are presented as potential areas of production.
              Actual cultivation depends on location, season, farm partner
              suitability and confirmed demand.
            </Callout>
          </div>
          <Reveal delay={0.05}>
            <ul className="grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2">
              {cropCategories.map((crop) =>
              <li
                key={crop}
                className="bg-ivory p-6 font-display text-[15.5px] font-bold text-forest-900">
                
                  {crop}
                </li>
              )}
            </ul>
          </Reveal>
        </div>
      </Section>

      <CTASection />
    </>);

}