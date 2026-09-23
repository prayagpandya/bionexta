import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { Callout, ListBlock } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const dataCategories = [
'Weather',
'Soil',
'Water',
'Crop',
'Images',
'Yield',
'Market',
'Farm Operations'];


const applications = [
{ title: 'Crop Monitoring', text: 'Tracking crop condition across a season and across plots.' },
{ title: 'Disease & Stress Detection', text: 'Earlier identification of stress signals in the field.' },
{ title: 'Irrigation Intelligence', text: 'Water decisions informed by soil, weather and crop stage.' },
{ title: 'Yield Estimation', text: 'Indicative production estimates to support planning.' },
{ title: 'Weather Intelligence', text: 'Localised weather context applied to field operations.' },
{ title: 'Farm Analytics', text: 'Season-over-season analysis of what worked and what did not.' },
{ title: 'Supply Forecasting', text: 'Aligning expected production with downstream demand.' }];


const precisionResources = [
'Water',
'Land',
'Inputs',
'Labour',
'Time',
'Data'];


export function AgriAI() {
  return (
    <>
      <Seo
        title="Agri-AI & Precision Agriculture | Data-Driven Farming — Bionextaa"
        description="Bionextaa explores Agri-AI and precision agriculture applications including crop monitoring, disease and stress detection, irrigation intelligence, yield estimation, weather intelligence, farm analytics and supply forecasting." />
      
      <PageHero
        eyebrow="Agriculture — Agri-AI"
        title="Intelligence for Every Acre."
        intro="Every farm generates data. Our goal is to turn that data into useful decisions."
        image={images.agritech}
        imageAlt="A rugged tablet held above a green crop canopy showing agronomy data in a field"
        tint="teal"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Agriculture', to: '/agriculture' },
        { label: 'Agri-AI' }]
        } />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Data Categories"
              title="What a Farm Already Tells Us."
              intro="Most farms produce far more signal than they capture. The first task is collecting it in a form that can actually be used." />
            
            <Reveal delay={0.05} className="mt-10 flex flex-wrap gap-2">
              {dataCategories.map((item) =>
              <span
                key={item}
                className="border border-teal/40 bg-teal/5 px-4 py-2.5 font-display text-[13.5px] font-bold text-teal">
                
                  {item}
                </span>
              )}
            </Reveal>
          </div>
          <Reveal delay={0.08} className="border-l-2 border-teal pl-6 lg:pl-8">
            <p className="font-display text-[24px] font-extrabold leading-snug text-forest-900 sm:text-[30px]">
              Every farm generates data. Our goal is to turn that data into
              useful decisions.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-forest-900">
        <SectionHeading
          eyebrow="Potential Applications"
          title="Where Agri-AI Can Be Useful."
          intro="These are applications, capabilities and areas of development — presented as intent and vision rather than deployed commercial systems."
          tone="light" />
        
        <div className="mt-12 grid gap-px border border-ivory/15 bg-ivory/15 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((item, index) =>
          <Reveal
            key={item.title}
            delay={Math.min(index * 0.04, 0.24)}
            className="flex h-full flex-col bg-forest-700 p-7">
            
              <h3 className="font-display text-[17px] font-bold text-ivory">
                {item.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-sage-100/85">
                {item.text}
              </p>
            </Reveal>
          )}
        </div>
      </Section>

      <Section id="precision-agriculture" className="bg-offwhite">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Precision Agriculture"
              title="Precision Farming for a Changing Climate."
              intro="Precision agriculture is less about sophisticated equipment and more about applying the right quantity, in the right place, at the right moment." />
            
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-graphite">
              When field variability is measured rather than assumed, decisions
              become specific: which block needs water this week, which needs
              nutrition, and which needs nothing at all. That specificity is
              what improves resource efficiency at farm level — and it matters
              more as weather becomes less predictable.
            </p>
          </div>
          <ListBlock
            title="Better Use Of"
            columns={2}
            items={precisionResources} />
          
        </div>
        <Callout className="mt-14">
          Agri-AI and precision agriculture capabilities are described as
          applications and development areas. This website does not claim
          commercially deployed AI systems, model performance results or
          installed technology at scale.
        </Callout>
      </Section>

      <CTASection heading="Building Agri-Tech, Data or Sensing Capability?" />
    </>);

}