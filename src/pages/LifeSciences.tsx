import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { DivisionCard } from '../components/DivisionCard';
import { ProcessSteps } from '../components/ProcessSteps';
import { Callout } from '../components/ListBlock';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

export function LifeSciences() {
  return (
    <>
      <Seo
        title="Science & Innovation | Biotechnology, Pharmaceutical & Nutraceutical — Bionexta"
        description="Bionexta's scientific work spans agricultural biotechnology, quality-focused pharmaceutical collaboration and nutraceutical formulation built on plant-based and botanical ingredients." />
      
      <PageHero
        eyebrow="Science & Innovation"
        title="The Science Beneath Everything We Do."
        intro="Biotechnology, pharmaceutical and nutraceutical work form the scientific foundation of the Bionexta ecosystem — and the reason our agriculture, technology and wellness divisions can work together."
        image={images.lab}
        imageAlt="Plant tissue-culture vessels with green seedlings on laboratory shelving"
        tint="teal"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Science & Innovation' }]} />
      

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="Three Connected Divisions"
          title="Biology, Formulation and Nutrition."
          intro="Each division applies scientific method to a different part of the chain, from what happens in the soil to what reaches a person's health and nutrition." />
        
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <DivisionCard
            meta="Plant & Microbial Science"
            title="Biotechnology"
            text="Agricultural biotechnology, bio-input development and plant health solutions for biological agriculture."
            to="/science-innovation/biotechnology"
            image={images.lab} />
          
          <DivisionCard
            meta="Healthcare"
            title="Pharmaceutical"
            text="Quality-focused pharmaceutical solutions, formulation development and research collaboration within applicable regulatory requirements."
            to="/science-innovation/pharmaceutical"
            image={images.pharma} />
          
          <DivisionCard
            meta="Functional Nutrition"
            title="Nutraceuticals"
            text="Plant-based ingredients, botanical actives and nutrition-focused product development."
            to="/science-innovation/nutraceuticals"
            image={images.botanicals} />
          
        </div>
      </Section>

      <Section className="bg-offwhite">
        <SectionHeading
          eyebrow="How Science Moves"
          title="Research → Validate → Develop → Scale → Implement"
          titleClassName="text-[clamp(1.25rem,2.6vw,2.125rem)] sm:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:text-[clamp(1.25rem,2.6vw,2.125rem)] lg:whitespace-nowrap"
          intro="A consistent scientific pathway is applied across divisions, so that work does not stop at the laboratory bench." />
        
        <ProcessSteps
          className="mt-12 lg:grid-cols-5"
          steps={[
          { title: 'Research', text: 'Define the question and study the biology behind it.' },
          { title: 'Validate', text: 'Test findings under controlled and then real conditions.' },
          { title: 'Develop', text: 'Translate results into a usable product or protocol.' },
          { title: 'Scale', text: 'Assess repeatability, quality and production feasibility.' },
          { title: 'Implement', text: 'Apply in the field, the formulation or the value chain.' }]
          } />
        
      </Section>

      <Section className="bg-mist">
        <Callout tone="compliance">
          All scientific activities described on this website operate within
          applicable regulatory, manufacturing, quality and safety requirements.
          No certifications, approvals, clinical claims, product names or
          manufacturing facilities are asserted here.
        </Callout>
      </Section>

      <CTASection />
    </>);

}