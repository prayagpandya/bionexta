import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { PartnershipCard } from '../components/PartnershipCard';
import { ListBlock, Callout } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { Action } from '../components/Action';
import { CTASection } from '../components/CTASection';
import { images, opportunities, partnerCategories } from '../data/siteData';

export function FarmersPartners() {
  return (
    <>
      <Seo
        title="Farmers & Partners | Partnership and Collaboration Opportunities — Bionextaa"
        description="Partner with Bionextaa across farming, research, universities, pharmaceutical and nutraceutical companies, agri-tech, investment, wellness and hospitality, and sustainability organisations." />
      
      <PageHero
        eyebrow="Farmers & Partners"
        title="Let's Build the Next Generation of Life Science & Agriculture Together."
        intro="Farmers are not just suppliers. They are partners — and the same principle applies to every organisation we work with."
        image={images.farmer}
        imageAlt="A farmer's hands holding dark soil with a young seedling"
        tint="olive"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Farmers & Partners' }]} />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Farmer First"
              title="Empowering Farmers Through Knowledge, Technology & Market Linkages."
              intro="A farm network only works if the farm benefits first. That means access to knowledge and markets, not just a purchase order." />
            
            <div className="mt-9 flex flex-wrap gap-3">
              <Action to="/agriculture/contract-farming">
                Join the Bionextaa Farm Network
              </Action>
              <Action to="/contact" variant="secondary">
                Talk to Our Team
              </Action>
            </div>
          </div>
          <ListBlock
            title="What Farm Partners Can Access"
            columns={2}
            items={[
            'Agricultural knowledge',
            'Crop planning',
            'Technology',
            'Data',
            'Market information',
            'Production opportunities',
            'Training',
            'Quality systems']
            } />
          
        </div>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="Partnership Categories"
          title="Eight Ways to Work With Bionextaa." />
        
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partnerCategories.map((partner, index) =>
          <Reveal key={partner.title} delay={Math.min(index * 0.04, 0.24)}>
              <PartnershipCard title={partner.title} text={partner.text} />
            </Reveal>
          )}
        </div>
        <Reveal delay={0.1} className="mt-12">
          <Action to="/contact" size="lg">
            Partner With Bionextaa
          </Action>
        </Reveal>
      </Section>

      <Section className="bg-mist">
        <SectionHeading
          eyebrow="Business & Investor Opportunities"
          title="Multiple Sectors. One Integrated Ecosystem."
          intro="A long-term concept: an interconnected value chain where agricultural production, biotechnology, technology, health and sustainability reinforce one another." />
        
        <Reveal delay={0.06} className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse border border-forest-900/12 bg-ivory text-left">
            <caption className="sr-only">
              Bionextaa divisions and the opportunity each represents
            </caption>
            <thead>
              <tr className="bg-forest-800 text-ivory">
                <th
                  scope="col"
                  className="px-6 py-4 font-display text-[11px] font-bold uppercase tracking-overline">
                  
                  Division
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 font-display text-[11px] font-bold uppercase tracking-overline">
                  
                  Opportunity
                </th>
              </tr>
            </thead>
            <tbody>
              {opportunities.map((row) =>
              <tr
                key={row.division}
                className="border-t border-forest-900/10">
                
                  <th
                  scope="row"
                  className="px-6 py-4 font-display text-[15px] font-bold text-forest-900">
                  
                    {row.division}
                  </th>
                  <td className="px-6 py-4 text-[14.5px] text-graphite">
                    {row.opportunity}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Reveal>
        <Callout className="mt-12">
          No revenue figures, ROI, financial projections or investment returns
          are presented. The table above describes the nature of each division's
          opportunity only.
        </Callout>
      </Section>

      <CTASection />
    </>);

}