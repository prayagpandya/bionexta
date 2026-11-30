import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ProcessSteps } from '../components/ProcessSteps';
import { ListBlock, Callout } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const supports = [
{ title: 'Soil health', text: 'Biology-led approaches to soil structure, microbial activity and nutrient cycling.' },
{ title: 'Plant health', text: 'Plant-health solutions that support crop resilience through the season.' },
{ title: 'Crop productivity', text: 'Improving how efficiently a crop converts inputs into output.' },
{ title: 'Resource efficiency', text: 'Better use of water, nutrients and applied inputs per acre.' },
{ title: 'Biological inputs', text: 'Bio-based products developed as part of integrated crop management.' },
{ title: 'Sustainable crop management', text: 'Practices designed for long-term rather than single-season gain.' },
{ title: 'Crop quality', text: 'Consistency of the harvested output for downstream value chains.' },
{ title: 'Farm resilience', text: 'Reducing exposure to stress, disease pressure and climate variability.' }];


export function Biotechnology() {
  return (
    <>
      <Seo
        title="Biotechnology | Agricultural Biotechnology & Plant Science — Bionexta"
        description="Bionexta's biotechnology work covers agricultural biotechnology, plant science, microbial biotechnology, bio-input development, R&D and biotechnology-driven agricultural innovation." />
      
      <PageHero
        eyebrow="Science & Innovation — Biotechnology"
        title="Biotechnology for a More Sustainable Future."
        intro="Applying plant science, microbial biotechnology and bio-based product development to the practical problems of growing crops well."
        image={images.lab}
        imageAlt="Plant tissue-culture vessels with green seedlings under laboratory daylight"
        tint="teal"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Science & Innovation', to: '/science-innovation' },
        { label: 'Biotechnology' }]
        } />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Focus Areas"
              title="Scientific Work With a Field Destination."
              intro="Biotechnology at Bionexta is directed at agriculture: what grows, how it grows, and what it takes from the environment in the process." />
            
            <ListBlock
              className="mt-10"
              columns={1}
              items={[
              'Agricultural biotechnology',
              'Plant science',
              'Microbial biotechnology',
              'Bio-input development',
              'Biological agriculture',
              'Research & development',
              'Sustainable production technologies',
              'Plant health solutions',
              'Bio-based products',
              'Biotechnology-driven agricultural innovation']
              } />
            
          </div>
          <Reveal delay={0.05}>
            <img
              src={images.farmer}
              alt="Dark healthy soil held in a farmer's hands with a young seedling"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover" />
            
          </Reveal>
        </div>
      </Section>

      <Section className="bg-forest-900">
        <SectionHeading
          eyebrow="Development Pathway"
          title="Research → Validate → Develop → Scale → Implement"
          titleClassName="text-[clamp(1.25rem,2.6vw,2.125rem)] sm:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:whitespace-nowrap"
          intro="Nothing moves forward on promise alone. Each stage has to hold up before the next one begins."
          tone="light" />
        
        <ProcessSteps
          tone="dark"
          className="mt-12 lg:grid-cols-5"
          steps={[
          { title: 'Research', text: 'Study the biology, the crop system and the underlying constraint.' },
          { title: 'Validate', text: 'Confirm results under controlled and field conditions.' },
          { title: 'Develop', text: 'Build a usable input, protocol or plant-health approach.' },
          { title: 'Scale', text: 'Test consistency, quality and production practicality.' },
          { title: 'Implement', text: 'Deploy with agronomic support on partner farms.' }]
          } />
        
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="Agricultural Biotechnology"
          title="Science + Agriculture + Sustainability"
          intro="Agricultural biotechnology is most useful when it improves the everyday economics and ecology of a farm at the same time." />
        
        <div className="mt-12 grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2 lg:grid-cols-4">
          {supports.map((item, index) =>
          <Reveal
            key={item.title}
            delay={Math.min(index * 0.04, 0.24)}
            className="flex h-full flex-col bg-ivory p-6">
            
              <h3 className="font-display text-[16px] font-bold text-forest-900">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-graphite">
                {item.text}
              </p>
            </Reveal>
          )}
        </div>
        <Callout className="mt-12">
          Biotechnology activities are described as areas of work and research
          focus. No scientific results, product approvals, certifications or
          field-trial outcomes are claimed on this website.
        </Callout>
      </Section>

      <CTASection />
    </>);

}