import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ListBlock, Callout } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const philosophy = [
{ word: 'Quality', text: 'Specification-led thinking at every stage of the chain.' },
{ word: 'Compliance', text: 'Activity defined by applicable regulatory requirements.' },
{ word: 'Science', text: 'Formulation and development grounded in evidence.' },
{ word: 'Responsibility', text: 'Care in what is claimed and how it is communicated.' }];


export function Pharmaceutical() {
  return (
    <>
      <Seo
        title="Pharmaceutical | Quality-Focused Healthcare Solutions — Bionexta"
        description="Bionexta's pharmaceutical focus covers development, sourcing, distribution and collaboration of quality-focused pharmaceutical solutions, subject to applicable regulatory requirements." />
      
      <PageHero
        eyebrow="Science & Innovation — Pharmaceutical"
        title="Pharmaceutical Innovation With a Scientific Foundation."
        intro="Development, sourcing, distribution or collaboration of quality-focused pharmaceutical solutions, subject to applicable regulatory requirements."
        image={images.pharma}
        imageAlt="Laboratory glassware including volumetric flasks and pipettes on a clean white bench"
        tint="teal"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Science & Innovation', to: '/science-innovation' },
        { label: 'Pharmaceutical' }]
        } />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Areas of Focus"
              title="Where Healthcare Meets the Wider Ecosystem."
              intro="The pharmaceutical division connects Bionexta's scientific and agricultural capability with healthcare value chains, through collaboration rather than overstated claims." />
            
            <ListBlock
              className="mt-10"
              columns={1}
              items={[
              'Pharmaceutical products',
              'Healthcare solutions',
              'Formulation development',
              'Research collaborations',
              'Quality-focused sourcing',
              'Healthcare innovation',
              'Scientific partnerships']
              } />
            
          </div>
          <Reveal delay={0.05}>
            <div className="border border-forest-900/12 bg-offwhite p-7 sm:p-9">
              <h2 className="font-display text-[11px] font-bold uppercase tracking-overline text-teal">
                Our Philosophy
              </h2>
              <ul className="mt-7 space-y-7">
                {philosophy.map((item) =>
                <li key={item.word}>
                    <h3 className="font-display text-[22px] font-extrabold text-forest-900">
                      {item.word}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-graphite">
                      {item.text}
                    </p>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-mist">
        <SectionHeading
          eyebrow="Regulatory Position"
          title="What This Page Does and Does Not Say." />
        
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Callout tone="compliance" className="text-[16px]">
            All pharmaceutical-related activity operates within applicable
            regulatory, manufacturing, quality and safety requirements. Any
            product, formulation or distribution activity is undertaken only in
            accordance with those requirements.
          </Callout>
          <Callout className="text-[16px]">
            This website does not name medicines or products, and does not
            assert certifications, approvals, licences, manufacturing
            facilities, clinical trials or clinical outcomes. Verified
            regulatory information will be published only when formally
            established.
          </Callout>
        </div>
      </Section>

      <CTASection heading="Exploring a Pharmaceutical or Research Collaboration?" />
    </>);

}