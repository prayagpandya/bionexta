import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { DivisionCard } from '../components/DivisionCard';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

export function Wellness() {
  return (
    <>
      <Seo
        title="Wellness | Farm Wellness Retreats & Agricultural Tourism — Bionextaa"
        description="Bionextaa's wellness division brings people into agriculture through farm wellness retreats, nature experiences, farm-to-table meals, mindfulness and agricultural tourism." />
      
      <PageHero
        eyebrow="Wellness & Experience"
        title="Where People Meet the Land."
        intro="The last part of the ecosystem is the most human one: bringing people back into contact with farming, food and nature."
        image={images.wellness}
        imageAlt="A simple wooden deck under old trees beside a herb garden in morning light"
        tint="earth"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Wellness' }]} />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Philosophy"
            title="Wellness Begins With Space to Reconnect."
            intro="Wellness begins when we create space to reconnect with ourselves, nature and simpler ways of living. A working farm is an unusually good place to do that." />
          
          <Reveal delay={0.05} className="border-l-2 border-earth pl-6 lg:pl-8">
            <p className="text-[15.5px] leading-relaxed text-graphite">
              Bionextaa's retreats and tourism programmes are built on the same
              land, crops and people as the rest of the company. Visitors are
              not shown a set: they are shown agriculture as it actually
              happens, with time and quiet built in.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading eyebrow="Two Programmes" title="Choose Your Experience." />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <DivisionCard
            meta="Retreats"
            title="Wellness Retreats"
            text="Farm stays combining nature, mindfulness, yoga, healthy nutrition and agricultural activity."
            to="/wellness/retreats"
            image={images.wellness} />
          
          <DivisionCard
            meta="Tourism"
            title="Agricultural Tourism"
            text="Farm tours, harvest experiences, school visits and corporate farm days rooted in real cultivation."
            to="/wellness/agricultural-tourism"
            image={images.tourism} />
          
        </div>
      </Section>

      <CTASection heading="Planning a Retreat, School Visit or Corporate Farm Day?" />
    </>);

}