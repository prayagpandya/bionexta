import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ValueCard } from '../components/ValueCard';
import { Reveal } from '../components/Reveal';
import { ListBlock, Callout } from '../components/ListBlock';
import { EcosystemDiagram } from '../components/EcosystemDiagram';
import { CTASection } from '../components/CTASection';
import { Action } from '../components/Action';
import { coreValues, images, taglines } from '../data/siteData';

const connections = [
{ left: 'Science', right: 'Agriculture' },
{ left: 'Agriculture', right: 'Technology' },
{ left: 'Technology', right: 'Sustainability' },
{ left: 'Nutrition', right: 'Wellness' },
{ left: 'Farmers', right: 'Markets' },
{ left: 'Nature', right: 'Human Wellbeing' }];


export function About() {
  return (
    <>
      <Seo
        title="About Bionextaa Life Science Pvt. Ltd. | Diversified Life Science & Sustainable Innovation"
        description="Bionextaa Life Science Pvt. Ltd. is a diversified life-science and sustainable innovation company working across biotechnology, agriculture, pharmaceutical, nutraceutical, agri-tech, environmental initiatives and wellness experiences." />
      
      <PageHero
        eyebrow={taglines.innovating}
        title="About Bionextaa Life Science Pvt. Ltd."
        intro="A diversified life-science and sustainable innovation company working where biology, agriculture, technology and human wellbeing meet."
        image={images.sustainability}
        imageAlt="Aerial view of an agroforestry landscape with young trees intercropped between green fields"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="One Company Working Across Connected Sectors."
              intro="Bionextaa operates across biotechnology, agriculture, pharmaceutical, nutraceutical, agri-tech, environmental initiatives and wellness experiences — deliberately structured as one ecosystem rather than a set of separate ventures." />
            
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-graphite">
              The company's work begins with scientific understanding of plants,
              soil and biological systems, and extends outward into how crops
              are produced, how data supports farming decisions, how nutrition
              and healthcare value chains use agricultural output, and how
              people experience rural landscapes.
            </p>
            <ListBlock
              className="mt-10"
              title="Areas of Work"
              columns={2}
              items={[
              'Biotechnology',
              'Agriculture',
              'Pharmaceutical',
              'Nutraceutical',
              'Agri-tech',
              'Environmental initiatives',
              'Wellness experiences']
              } />
            
          </div>

          <Reveal delay={0.05}>
            <h2 className="font-display text-[11px] font-bold uppercase tracking-overline text-olive">
              Core Connections
            </h2>
            <ul className="mt-6 border-t border-forest-900/12">
              {connections.map((pair) =>
              <li
                key={`${pair.left}-${pair.right}`}
                className="flex items-center gap-4 border-b border-forest-900/10 py-4">
                
                  <span className="font-display text-[15.5px] font-bold text-forest-900">
                    {pair.left}
                  </span>
                  <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-sage-200" />
                
                  <span className="font-display text-[15.5px] font-bold text-botanical">
                    {pair.right}
                  </span>
                </li>
              )}
            </ul>
            <Callout className="mt-10">
              Bionextaa presents its divisions as an interconnected value chain.
              Descriptions on this website reflect the company's areas of work,
              intent and capability focus, and do not represent approvals,
              certifications or completed commercial deployments.
            </Callout>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="Core Values"
          title="What Guides Our Decisions." />
        
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, index) =>
          <Reveal key={value.title} delay={Math.min(index * 0.04, 0.2)}>
              <ValueCard index={index} title={value.title} text={value.text} />
            </Reveal>
          )}
        </div>
      </Section>

      <Section className="bg-mist">
        <SectionHeading
          eyebrow="The Ecosystem"
          title="How the Divisions Connect."
          intro="Each column below depends on the others for its value — scientific work reaches the field, the field generates data, and the outcomes feed nutrition, sustainability and experience." />
        
        <div className="mt-14">
          <EcosystemDiagram />
        </div>
        <Reveal delay={0.1} className="mt-12">
          <Action to="/research" variant="secondary">
            Research & Innovation
          </Action>
        </Reveal>
      </Section>

      <CTASection />
    </>);

}