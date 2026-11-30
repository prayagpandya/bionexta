import React from 'react';
import { ClipboardList, Eye, Search, Sprout, TrendingUp } from 'lucide-react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ProcessSteps } from '../components/ProcessSteps';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const areas = [
{ title: 'Soil assessment', text: 'Understanding what the soil can and cannot currently support.' },
{ title: 'Crop planning', text: 'Selecting crop, variety and calendar for the specific plot.' },
{ title: 'Irrigation optimisation', text: 'Matching water delivery to crop stage and soil behaviour.' },
{ title: 'Farm management', text: 'Coordinating operations, inputs, labour and records.' },
{ title: 'Biological agriculture', text: 'Integrating bio-inputs into conventional practice.' },
{ title: 'Crop monitoring', text: 'Structured field observation through the season.' },
{ title: 'Plant nutrition', text: 'Nutrient planning aligned to crop demand curves.' },
{ title: 'Soil health', text: 'Building organic matter, structure and biological activity.' },
{ title: 'Pest & disease support', text: 'Practical support for identification and response planning.' },
{ title: 'Post-harvest planning', text: 'Handling, grading and storage decided before harvest.' },
{ title: 'Supply-chain coordination', text: 'Linking farm output to aggregation and buyers.' },
{ title: 'Farmer training', text: 'Knowledge transfer that stays useful after we leave the field.' },
{ title: 'Digital agriculture', text: 'Records, monitoring and data that support decisions.' }];


export function AgriSolutions() {
  return (
    <>
      <Seo
        title="Agri Solutions | Practical Farm Productivity & Sustainability Support — Bionexta"
        description="Bionexta agri solutions cover soil assessment, crop planning, irrigation optimisation, farm management, biological agriculture, crop monitoring, plant nutrition, soil health, post-harvest planning, farmer training and digital agriculture." />
      
      <PageHero
        eyebrow="Agriculture — Agri Solutions"
        title="Practical Solutions for Real Farming Challenges."
        intro="Most farm problems are not mysterious. They are specific, local and solvable with the right diagnosis, plan and follow-through."
        image={images.sustainability}
        imageAlt="Aerial view of fields with trees, hedgerows and a small pond"
        tint="olive"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Agriculture', to: '/agriculture' },
        { label: 'Agri Solutions' }]
        } />
      

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="Our Approach"
          title="Diagnose → Plan → Implement → Monitor → Improve"
          titleClassName="text-[clamp(1.25rem,2.6vw,2.125rem)] sm:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:whitespace-nowrap"
          intro="The same loop is applied whether the question is soil, water, nutrition or market timing." />
        
        <ProcessSteps
          className="mt-12 lg:grid-cols-5"
          steps={[
          { title: 'Diagnose', text: 'Establish what is actually limiting the crop.', icon: Search },
          { title: 'Plan', text: 'Agree a specific, sequenced intervention.', icon: ClipboardList },
          { title: 'Implement', text: 'Support the farm through execution.', icon: Sprout },
          { title: 'Monitor', text: 'Observe response in the field, not on paper.', icon: Eye },
          { title: 'Improve', text: 'Adjust the plan for the next stage or season.', icon: TrendingUp }]
          } />
        
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="Solution Areas"
          title="Where We Can Help." />
        
        <div className="mt-12 grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, index) =>
          <Reveal
            key={area.title}
            delay={Math.min(index * 0.03, 0.24)}
            className="flex h-full flex-col bg-ivory p-6">
            
              <h3 className="font-display text-[16px] font-bold text-forest-900">
                {area.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-graphite">
                {area.text}
              </p>
            </Reveal>
          )}
        </div>
      </Section>

      <CTASection heading="Need Support on a Specific Farm or Crop?" />
    </>);

}