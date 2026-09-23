import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { DivisionCard } from '../components/DivisionCard';
import { Reveal } from '../components/Reveal';
import { Callout } from '../components/ListBlock';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const focusAreas = [
{ title: 'Agroforestry', text: 'Integrating trees into working agricultural land.' },
{ title: 'Tree plantation', text: 'Planting programmes planned for survival, not just numbers.' },
{ title: 'Soil carbon', text: 'Practices that build and retain carbon in the soil profile.' },
{ title: 'Regenerative agriculture', text: 'Rebuilding soil function as a production strategy.' },
{ title: 'Biodiversity initiatives', text: 'Habitat, hedgerows and diversity within the farm system.' },
{ title: 'Ecological restoration', text: 'Recovering degraded land towards functioning ecosystems.' },
{ title: 'Environmental monitoring', text: 'Measuring change rather than assuming it.' },
{ title: 'Carbon-related projects', text: 'Projects developed against recognised methodologies.' },
{ title: 'Sustainability reporting', text: 'Transparent reporting of method, data and limitations.' }];


export function Sustainability() {
  return (
    <>
      <Seo
        title="Sustainability | Agroforestry, Soil Carbon & Environmental Initiatives — Bionextaa"
        description="Bionextaa's sustainability work spans agroforestry, tree plantation, soil carbon, regenerative agriculture, biodiversity, ecological restoration, environmental monitoring, carbon-related projects and sustainability reporting." />
      
      <PageHero
        eyebrow="Sustainability"
        title="Creating Measurable Environmental Value."
        intro="Environmental claims are only as good as their measurement. Our sustainability work begins with what can be observed, recorded and verified."
        image={images.sustainability}
        imageAlt="Aerial view of an agroforestry landscape with tree rows, fields and a pond"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Sustainability' }]} />
      

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="Focus Areas"
          title="Work on the Land, Measured on the Land." />
        
        <div className="mt-12 grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, index) =>
          <Reveal
            key={area.title}
            delay={Math.min(index * 0.035, 0.24)}
            className="flex h-full flex-col bg-offwhite p-7">
            
              <span aria-hidden="true" className="h-1 w-10 bg-gold" />
              <h3 className="mt-6 font-display text-[16.5px] font-bold text-forest-900">
                {area.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-graphite">
                {area.text}
              </p>
            </Reveal>
          )}
        </div>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="Two Programmes"
          title="Where Sustainability Becomes Specific." />
        
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <DivisionCard
            meta="Environmental Innovation"
            title="O₂ / Environmental Credits"
            text="An emerging area exploring how oxygen-producing ecosystems and ecological restoration can be quantified and connected with sustainability initiatives."
            to="/sustainability/environmental-credits"
            image={images.sustainability} />
          
          <DivisionCard
            meta="Farming Practice"
            title="Sustainable & Climate-Smart Agriculture"
            text="Productivity balanced with soil health, water, biodiversity and farmer economics — the conditions for long-term resilience."
            to="/sustainability/sustainable-agriculture"
            image={images.hero} />
          
        </div>
        <Callout className="mt-14">
          Environmental and carbon-related activities are described as areas of
          work. Any commercial environmental-credit mechanism must be supported
          by an appropriate recognised methodology and verification framework
          before being presented as an actual product or service.
        </Callout>
      </Section>

      <CTASection heading="Working on Restoration, Agroforestry or Measurement?" />
    </>);

}