import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ProcessSteps } from '../components/ProcessSteps';
import { Callout, ListBlock } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

export function EnvironmentalCredits() {
  return (
    <>
      <Seo
        title="O₂ / Environmental Credits | Measurement, Reporting & Verification — Bionexta"
        description="Bionexta approaches environmental credits through recognised methodologies, measurement, reporting and verification, and describes oxygen-related work as an emerging environmental innovation concept." />
      
      <PageHero
        eyebrow="Sustainability — O₂ / Environmental Credits"
        title="An Emerging Environmental Innovation Concept."
        intro="Exploring how oxygen-producing ecosystems, vegetation and ecological restoration can be quantified and connected with sustainability initiatives."
        image={images.sustainability}
        imageAlt="Young trees intercropped between green fields in an agroforestry system"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Sustainability', to: '/sustainability' },
        { label: 'O₂ / Environmental Credits' }]
        } />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Position"
              title="What We Are Exploring — and What We Are Not Claiming."
              intro="Oxygen-related environmental credits are an emerging concept rather than an established market instrument. We treat them accordingly." />
            
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-graphite">
              Vegetation, agroforestry and restored ecosystems produce
              measurable environmental outcomes. The open question is how those
              outcomes can be quantified credibly and linked to sustainability
              programmes. That question is where our work sits — in
              methodology, measurement and reporting.
            </p>
            <Callout className="mt-9" tone="compliance">
              Bionexta does not sell oxygen credits and makes no commercial
              oxygen-credit claims. Any environmental-credit mechanism must be
              supported by an appropriate recognised methodology and
              verification framework before being presented as an actual
              product or service.
            </Callout>
          </div>
          <Reveal delay={0.05}>
            <ListBlock
              title="Concept Components"
              columns={1}
              items={[
              'Oxygen-producing ecosystems',
              'Vegetation and tree cover',
              'Ecological restoration',
              'Environmental measurement',
              'Sustainability initiatives']
              } />
            
          </Reveal>
        </div>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="How Credible Credits Work"
          title="Methodology → Measurement → Reporting → Verification"
          titleClassName="text-[clamp(1.25rem,2.6vw,2.125rem)] sm:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:whitespace-nowrap"
          intro="Environmental credit projects only mean something when each of these four stages can withstand external scrutiny." />
        
        <ProcessSteps
          className="mt-12"
          steps={[
          {
            title: 'Recognised Methodology',
            text: 'A published, accepted methodology defines what is counted and how.'
          },
          {
            title: 'Measurement',
            text: 'Field and remote data collected against that methodology.'
          },
          {
            title: 'Reporting',
            text: 'Transparent reporting of data, assumptions and limitations.'
          },
          {
            title: 'Verification',
            text: 'Independent verification before any credit is represented.'
          }]
          } />
        
      </Section>

      <CTASection heading="Interested in Environmental Measurement or Restoration Projects?" />
    </>);

}