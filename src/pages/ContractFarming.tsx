import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ProcessSteps } from '../components/ProcessSteps';
import { ListBlock, Callout } from '../components/ListBlock';
import { FarmerForm } from '../components/FarmerForm';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const steps = [
{ title: 'Crop Selection', text: 'Matching crop to agro-climatic conditions and demand.' },
{ title: 'Farmer Onboarding', text: 'Understanding the farm, water, soil and farmer objectives.' },
{ title: 'Crop Planning', text: 'Season calendar, input plan and expected production window.' },
{ title: 'Input & Technical Guidance', text: 'Agronomic advice through the critical crop stages.' },
{ title: 'Crop Monitoring', text: 'Regular field observation and problem escalation.' },
{ title: 'Quality Management', text: 'Working to agreed quality parameters from the start.' },
{ title: 'Harvest Planning', text: 'Timing harvest around maturity, weather and logistics.' },
{ title: 'Aggregation', text: 'Collecting and consolidating produce across the network.' },
{ title: 'Market Linkage', text: 'Connecting planned production to identified demand.' }];


export function ContractFarming() {
  return (
    <>
      <Seo
        title="Contract Farming | Farmer–Market Partnerships — Bionextaa"
        description="Bionextaa contract farming connects farmers and markets through crop selection, farmer onboarding, crop planning, technical guidance, monitoring, quality management, aggregation and market linkage." />
      
      <PageHero
        eyebrow="Agriculture — Contract Farming"
        title="Contract Farming: Creating Stronger Farmer–Market Partnerships."
        intro="Partnership should create value for both farmer and market. That principle shapes how every crop programme is designed."
        image={images.farmer}
        imageAlt="A farmer's hands holding soil with a green seedling"
        tint="olive"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Agriculture', to: '/agriculture' },
        { label: 'Contract Farming' }]
        } />
      

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="The Process"
          title="Nine Stages, Agreed Before the Season Begins."
          intro="Structured production removes guesswork on both sides: the farmer knows the plan, and the buyer knows what is coming." />
        
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <ProcessSteps variant="timeline" steps={steps} />
          <Reveal delay={0.06}>
            <img
              src={images.tourism}
              alt="Freshly harvested vegetables in baskets beside a farm path"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover" />
            
          </Reveal>
        </div>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="Mutual Value"
          title="What Each Side Gets."
          intro="A contract only works when both parties can see the benefit clearly." />
        
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="border-t-2 border-botanical pt-8">
            <ListBlock
              title="For Farmers"
              columns={1}
              items={[
              'Technical guidance',
              'Planned crop production',
              'Agricultural knowledge',
              'Production planning',
              'Quality standards',
              'Market linkage opportunities',
              'Better coordination']
              } />
            
          </div>
          <div className="border-t-2 border-teal pt-8">
            <ListBlock
              title="For Buyers"
              columns={1}
              items={[
              'Planned production',
              'Traceability',
              'Consistent quality',
              'Farmer network',
              'Supply coordination',
              'Crop-specific production']
              } />
            
          </div>
        </div>
        <Callout className="mt-14">
          Contract farming programmes are described as a working model. Specific
          crops, volumes, buyers and commercial terms are agreed case by case,
          and no existing agreements or partners are represented here.
        </Callout>
      </Section>

      <Section className="bg-olive/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Farm Partner Enquiry"
            title="Partnership should create value for both farmer and market."
            intro="If you farm land and want a structured production opportunity, share your details and our team can discuss suitable options with you." />
          
          <FarmerForm />
        </div>
      </Section>

      <CTASection />
    </>);

}