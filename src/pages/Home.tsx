import React from 'react';
import { Seo } from '../components/Seo';
import { Hero } from '../components/Hero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { EcosystemDiagram } from '../components/EcosystemDiagram';
import { StoryFlow } from '../components/StoryFlow';
import { DivisionCard } from '../components/DivisionCard';
import { Action } from '../components/Action';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images, taglines, whyBionextaa } from '../data/siteData';

const collaborators = [
{
  title: 'Science',
  text: 'Research that answers practical questions in the field.'
},
{
  title: 'Farmers',
  text: 'The people whose decisions shape every season.'
},
{
  title: 'Technology',
  text: 'Data and tools that make decisions clearer.'
},
{
  title: 'Industry',
  text: 'Demand-side partners across food, pharma and nutrition.'
},
{
  title: 'Consumers',
  text: 'People asking better questions about food and health.'
},
{
  title: 'Environment',
  text: 'Soil, water, trees and biodiversity as long-term assets.'
}];


export function Home() {
  return (
    <>
      <Seo
        title="Bionexta | GROVA VENTURES LLP | Biotechnology, Agriculture, Pharma & Agri Solutions"
        description="Bionexta | GROVA VENTURES LLP integrates biotechnology, agriculture, pharmaceutical and nutraceutical innovation with contract farming, agri solutions, agri-AI, sustainable agriculture, environmental initiatives, wellness retreats and agricultural tourism."
        keywords={[
        'Biotechnology',
        'Agricultural Biotechnology',
        'Agriculture',
        'Contract Farming',
        'Agri Solutions',
        'Agri Production',
        'Agri-AI',
        'Precision Agriculture',
        'Pharmaceutical',
        'Nutraceutical',
        'Sustainable Agriculture',
        'Environmental Credits',
        'Wellness Retreats',
        'Agricultural Tourism',
        'Science & Innovation']
        } />
      
      <Hero />

      {/* VISION */}
      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Our Vision"
              title="Building a Better Future Through Science & Sustainable Innovation."
              intro="The future of food, health and agriculture will not be decided by any one discipline. It requires collaboration between science, farmers, technology, industry, consumers and the environment." />
            
            <Reveal delay={0.05} className="mt-9 border-l-2 border-botanical pl-6">
              <p className="text-[16.5px] font-medium leading-relaxed text-forest-800">
                Build a science-driven and sustainable ecosystem that improves
                agricultural productivity, supports innovation and creates
                meaningful value across scientific and wellness sectors.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-9">
              <Action to="/about" variant="secondary">
                About Bionexta
              </Action>
            </Reveal>
          </div>

          <ul className="grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2">
            {collaborators.map((item, index) =>
            <Reveal
              as="li"
              key={item.title}
              delay={Math.min(index * 0.04, 0.2)}
              className="bg-offwhite p-6">
              
                <h3 className="font-display text-[16px] font-bold text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-graphite">
                  {item.text}
                </p>
              </Reveal>
            )}
          </ul>
        </div>
      </Section>

      {/* ECOSYSTEM */}
      <Section id="ecosystem" className="bg-offwhite">
        <SectionHeading
          eyebrow="Business Ecosystem"
          title="One Integrated Ecosystem"
          intro="Bionexta is not ten unrelated businesses. Each division exists because it strengthens the others — from laboratory research through to the land, the market and the people who visit it." />
        
        <div className="mt-14">
          <EcosystemDiagram />
        </div>
      </Section>

      {/* STORY FLOW */}
      <Section className="bg-forest-900">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow={taglines.supporting}
              title="One Story, Told Across Every Division."
              intro="Lab to farm. Farm to technology. Technology to health. Health to environment. Environment to wellness."
              tone="light" />
            
            <Reveal delay={0.08} className="mt-10 overflow-hidden">
              <img
                src={images.lab}
                alt="Green seedlings growing in glass tissue-culture vessels on laboratory shelving"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover" />
              
            </Reveal>
          </div>
          <StoryFlow />
        </div>
      </Section>

      {/* DIVISION HIGHLIGHTS */}
      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="Where We Work"
          title="From the Laboratory to the Landscape."
          intro="Five connected fields of work, each grounded in the same scientific and agricultural foundation." />
        
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <DivisionCard
            meta="Science & Innovation"
            title="Biotechnology"
            text="Plant science, microbial biotechnology and bio-input development for biological agriculture."
            to="/science-innovation/biotechnology"
            image={images.lab} />
          
          <DivisionCard
            meta="Agriculture"
            title="Contract Farming"
            text="Structured crop planning, technical guidance and market linkage built around farm partners."
            to="/agriculture/contract-farming"
            image={images.farmer} />
          
          <DivisionCard
            meta="Technology"
            title="Agri-AI & Precision Agriculture"
            text="Farm data, monitoring and analytics applications that support better field decisions."
            to="/agriculture/agri-ai"
            image={images.agritech} />
          
          <DivisionCard
            meta="Sustainability"
            title="Environmental Initiatives"
            text="Agroforestry, soil carbon and restoration work approached through measurement and reporting."
            to="/sustainability"
            image={images.sustainability} />
          
          <DivisionCard
            meta="Science & Innovation"
            title="Nutraceuticals"
            text="Functional nutrition and botanical ingredients developed with formulation and quality focus."
            to="/science-innovation/nutraceuticals"
            image={images.botanicals} />
          
          <DivisionCard
            meta="Experience"
            title="Wellness & Agricultural Tourism"
            text="Farm stays, nature experiences and educational visits that reconnect people with the land."
            to="/wellness"
            image={images.wellness} />
          
        </div>
      </Section>

      {/* WHY BIONEXTAA */}
      <Section className="bg-mist">
        <SectionHeading
          eyebrow="Why Bionexta"
          title="One Company. Multiple Connected Opportunities."
          intro="Integration is the point. Research informs agronomy, agronomy generates data, data improves sustainability outcomes, and those outcomes shape nutrition, health and experience." />
        
        <div className="mt-12 grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2 lg:grid-cols-3">
          {whyBionextaa.map((item, index) =>
          <Reveal
            key={item.title}
            delay={Math.min(index * 0.04, 0.2)}
            className="flex h-full flex-col bg-ivory p-7">
            
              <span
              aria-hidden="true"
              className="h-1 w-10 bg-botanical" />
            
              <h3 className="mt-6 font-display text-[18px] font-bold text-forest-900">
                {item.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-graphite">
                {item.text}
              </p>
            </Reveal>
          )}
        </div>
      </Section>

      {/* FARMER FIRST */}
      <Section className="bg-olive/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <Reveal className="order-2 overflow-hidden lg:order-1">
            <img
              src={images.farmer}
              alt="A farmer's hands holding dark soil with a young green seedling"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover" />
            
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Farmer First"
              title="Empowering Farmers Through Knowledge, Technology & Market Linkages."
              intro="Farmers are not just suppliers. They are partners." />
            
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-graphite">
              Through the Bionexta network, farm partners can access
              agricultural knowledge, crop planning, technology, data, market
              information, production opportunities, training and quality
              systems.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Action to="/agriculture/contract-farming">
                Join the Bionexta Farm Network
              </Action>
              <Action to="/farmers-partners" variant="secondary">
                Partnership Opportunities
              </Action>
            </div>
          </div>
        </div>
      </Section>

      <CTASection />
    </>);

}