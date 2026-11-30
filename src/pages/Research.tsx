import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ProcessSteps } from '../components/ProcessSteps';
import { Callout } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const researchAreas = [
{ title: 'Biotechnology', text: 'Biological systems applied to crops, soil and plant health.' },
{ title: 'Plant Science', text: 'How plants grow, respond to stress and use resources.' },
{ title: 'Agricultural Technology', text: 'Tools and methods that change what a farm can do.' },
{ title: 'Agri-AI', text: 'Turning field data into decisions that hold up in practice.' },
{ title: 'Nutraceutical Science', text: 'Botanical actives, formulation and functional nutrition.' },
{ title: 'Sustainable Agriculture', text: 'Practices that sustain both yield and ecology.' },
{ title: 'Environmental Innovation', text: 'Measurement, restoration and ecosystem outcomes.' },
{ title: 'Wellness Science', text: 'The relationship between nature, nutrition and wellbeing.' }];


export function Research() {
  return (
    <>
      <Seo
        title="Research & Innovation | Biotechnology, Plant Science & Agri-AI — Bionexta"
        description="Bionexta's research and innovation spans biotechnology, plant science, agricultural technology, agri-AI, nutraceutical science, sustainable agriculture, environmental innovation and wellness science." />
      
      <PageHero
        eyebrow="Research & Innovation"
        title="Research That Reaches the Real World."
        intro="Research only matters to a farmer when it changes what happens in the field. Every stage of our research pathway is judged against that test."
        image={images.lab}
        imageAlt="Seedlings in glass tissue-culture vessels on laboratory shelves"
        tint="teal"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Research & Innovation' }]} />
      

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="Research Areas"
          title="Eight Fields, One Question: Does It Work in Practice?" />
        
        <div className="mt-12 grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2 lg:grid-cols-4">
          {researchAreas.map((area, index) =>
          <Reveal
            key={area.title}
            delay={Math.min(index * 0.04, 0.24)}
            className="flex h-full flex-col bg-offwhite p-7">
            
              <span aria-hidden="true" className="h-1 w-10 bg-teal" />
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

      <Section className="bg-forest-900">
        <SectionHeading
          eyebrow="Research Journey"
          title="Idea → Research → Validation → Pilot → Field Application → Scaling"
          titleClassName="text-[clamp(1.25rem,2.6vw,2.125rem)] sm:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:whitespace-nowrap"
          intro="Each stage is a filter. Work that cannot survive validation does not reach a farm."
          tone="light" />
        
        <ProcessSteps
          tone="dark"
          variant="timeline"
          className="mt-12"
          steps={[
          { title: 'Idea', text: 'A specific, observed problem worth solving.' },
          { title: 'Research', text: 'Study the science and the existing evidence.' },
          { title: 'Validation', text: 'Test under controlled and then realistic conditions.' },
          { title: 'Pilot', text: 'Small-scale trial with partner farms or laboratories.' },
          { title: 'Field Application', text: 'Deploy with agronomic support and monitoring.' },
          { title: 'Scaling', text: 'Extend only where results are consistent and repeatable.' }]
          } />
        
      </Section>

      <Section className="bg-mist">
        <Callout tone="compliance">
          Research areas describe fields of work and intent. No scientific
          results, trial outcomes, publications, institutional partnerships or
          approvals are claimed on this website.
        </Callout>
      </Section>

      <CTASection heading="Interested in a Research Collaboration?" />
    </>);

}