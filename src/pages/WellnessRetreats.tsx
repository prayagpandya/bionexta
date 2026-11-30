import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ListBlock, Callout } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { Action } from '../components/Action';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';
import { whatsappLink } from '../data/contactData';

const packages = [
{
  name: '2-Day Nature Reset',
  duration: '2 days / 1 night',
  includes: [
  'Farm stay / accommodation',
  'Guided nature experience',
  'Mindfulness session',
  'Farm-to-table meal experience',
  'Wellness activity']

},
{
  name: '3-Day Farm Wellness Retreat',
  duration: '3 days / 2 nights',
  featured: true,
  includes: [
  'Accommodation',
  'Farm experience',
  'Yoga / meditation',
  'Nature walk',
  'Healthy meals',
  'Agricultural activity',
  'Wellness session']

},
{
  name: '7-Day Wellness & Nature Retreat',
  duration: '7 days / 6 nights',
  includes: [
  'A deeper experience combining nature',
  'Agriculture and farm participation',
  'Wellness practices',
  'Mindful living']

}];


export function WellnessRetreats() {
  return (
    <>
      <Seo
        title="Wellness Retreats | Farm Stays, Nature & Mindfulness — Bionexta"
        description="Bionexta wellness retreats combine nature walks, farm-to-table experiences, mindfulness, yoga, meditation, Ayurvedic wellness experiences, healthy nutrition, gardening and digital detox." />
      
      <PageHero
        eyebrow="Wellness — Retreats"
        title="Step Away From the Noise. Return to Nature."
        intro="Rural stays built around nature, agriculture, healthy living and time without a screen in your hand."
        image={images.wellness}
        imageAlt="A wooden deck under large trees beside a herb garden, dappled with morning light"
        tint="earth"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Wellness', to: '/wellness' },
        { label: 'Retreats' }]
        } />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="The Experience"
              title="Nature, Agriculture and Healthy Living."
              intro="Each retreat is shaped around the working rhythm of the farm rather than a fixed resort timetable." />
            
            <Reveal delay={0.05} className="mt-9 border-l-2 border-earth pl-6">
              <p className="text-[16.5px] font-medium leading-relaxed text-forest-800">
                Wellness begins when we create space to reconnect with
                ourselves, nature and simpler ways of living.
              </p>
            </Reveal>
          </div>
          <ListBlock
            title="Experiences Available"
            columns={2}
            items={[
            'Nature walks',
            'Farm-to-table experiences',
            'Mindfulness',
            'Yoga',
            'Meditation',
            'Ayurvedic wellness experiences',
            'Healthy nutrition',
            'Gardening',
            'Agricultural activities',
            'Digital detox',
            'Nature-based relaxation']
            } />
          
        </div>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="Retreat Packages"
          title="Three Ways to Stay."
          intro="Packages are indicative programmes. Final inclusions and pricing depend on actual accommodation and services selected." />
        
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((pack, index) =>
          <Reveal key={pack.name} delay={Math.min(index * 0.05, 0.15)}>
              <div
              className={
              pack.featured ?
              'flex h-full flex-col border border-forest-800 bg-forest-800 p-7 text-ivory' :
              'flex h-full flex-col border border-forest-900/12 bg-ivory p-7'
              }>
              
                <span
                className={
                pack.featured ?
                'font-display text-[10.5px] font-bold uppercase tracking-overline text-sage' :
                'font-display text-[10.5px] font-bold uppercase tracking-overline text-olive'
                }>
                
                  {pack.duration}
                </span>
                <h3
                className={
                pack.featured ?
                'mt-5 font-display text-[22px] font-extrabold leading-snug text-ivory' :
                'mt-5 font-display text-[22px] font-extrabold leading-snug text-forest-900'
                }>
                
                  {pack.name}
                </h3>
                <div
                className={
                pack.featured ?
                'mt-6 border-t border-ivory/20 pt-6' :
                'mt-6 border-t border-forest-900/12 pt-6'
                }>
                
                  <p
                  className={
                  pack.featured ?
                  'font-display text-[11px] font-bold uppercase tracking-overline text-sage' :
                  'font-display text-[11px] font-bold uppercase tracking-overline text-warmgrey'
                  }>
                  
                    Starting from
                  </p>
                  <p
                  className={
                  pack.featured ?
                  'mt-2 font-display text-[28px] font-extrabold text-ivory' :
                  'mt-2 font-display text-[28px] font-extrabold text-forest-900'
                  }>
                  
                    ₹ ____
                  </p>
                  <p
                  className={
                  pack.featured ?
                  'mt-1 text-[12.5px] text-sage-100/80' :
                  'mt-1 text-[12.5px] text-warmgrey'
                  }>
                  
                    Subject to actual accommodation and services.
                  </p>
                </div>
                <ul
                className={
                pack.featured ?
                'mt-6 space-y-2.5 text-[14px] text-sage-100/90' :
                'mt-6 space-y-2.5 text-[14px] text-graphite'
                }>
                
                  {pack.includes.map((item) =>
                <li key={item} className="flex gap-2.5">
                      <span
                    aria-hidden="true"
                    className={
                    pack.featured ?
                    'mt-[9px] h-1.5 w-1.5 shrink-0 bg-sage' :
                    'mt-[9px] h-1.5 w-1.5 shrink-0 bg-botanical'
                    } />
                  
                      {item}
                    </li>
                )}
                </ul>
                <div className="mt-auto pt-8">
                  <Action
                  href={whatsappLink(
                    `Hello Bionexta, I would like details on the ${pack.name}.`
                  )}
                  variant={pack.featured ? 'onDark' : 'secondary'}>
                  
                    Enquire About This Retreat
                  </Action>
                </div>
              </div>
            </Reveal>
          )}
        </div>
        <Callout className="mt-14">
          Retreat pricing is intentionally left open. Final rates are confirmed
          against actual accommodation, services and group size — no indicative
          prices are published here.
        </Callout>
      </Section>

      <CTASection heading="Planning a Retreat or Group Stay?" />
    </>);

}