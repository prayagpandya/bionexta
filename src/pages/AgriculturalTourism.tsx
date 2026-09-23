import React from 'react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ListBlock } from '../components/ListBlock';
import { ProcessSteps } from '../components/ProcessSteps';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { images } from '../data/siteData';

const audiences = [
'Families',
'Children',
'Schools',
'Corporate groups',
'Students',
'International visitors',
'Wellness travellers',
'Photography enthusiasts',
'Food enthusiasts',
'Agriculture enthusiasts'];


const learningTopics = [
'Seeds',
'Soil',
'Crops',
'Water',
'Farming',
'Biodiversity',
'Food systems',
'Sustainability',
'Technology in agriculture'];


const corporatePrograms = [
{
  title: 'Corporate Wellness Day',
  text: 'A single day of nature, movement, quiet and local food away from the office.'
},
{
  title: 'Farm Team Experience',
  text: 'Shared agricultural activity as the basis for genuine team interaction.'
},
{
  title: 'Sustainability Learning Day',
  text: 'Seeing soil, water and biodiversity practice on working farmland.'
},
{
  title: 'Nature & Mindfulness Retreat',
  text: 'A slower programme combining mindfulness with rural surroundings.'
}];


export function AgriculturalTourism() {
  return (
    <>
      <Seo
        title="Agricultural Tourism | Farm Tours, School Visits & Corporate Farm Days — Bionextaa"
        description="Bionextaa agricultural tourism offers farm tours, crop-to-table experiences, harvest activities, medicinal plant gardens, farmer interaction, nature walks, farming workshops, agricultural education, school tours and corporate farm experiences." />
      
      <PageHero
        eyebrow="Wellness — Agricultural Tourism"
        title="Experience Agriculture. Experience the Land."
        intro="Farm visits for families, schools, students, teams and travellers — built around real cultivation rather than a staged attraction."
        image={images.tourism}
        imageAlt="A rural farm path lined with banana and papaya plants with harvested vegetables in baskets"
        tint="earth"
        crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Wellness', to: '/wellness' },
        { label: 'Agricultural Tourism' }]
        } />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <ListBlock title="Who It's For" columns={2} items={audiences} />
          <ListBlock
            title="Experiences"
            columns={2}
            items={[
            'Farm tours',
            'Crop-to-table',
            'Harvest',
            'Rural lifestyle',
            'Medicinal plant gardens',
            'Farmer interaction',
            'Nature walks',
            'Farming workshops',
            'Farm-to-table meals',
            'Agricultural education']
            } />
          
        </div>
      </Section>

      <Section className="bg-offwhite">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="School Agricultural Tours"
              title="Let Children Learn Where Food Comes From."
              intro="The farm becomes a living classroom — one where the lesson can be touched, smelled and carried home." />
            
            <ListBlock
              className="mt-10"
              title="Learning Topics"
              columns={2}
              items={learningTopics} />
            
          </div>
          <Reveal delay={0.05}>
            <img
              src={images.school}
              alt="A shaded farm learning area with wooden seating beside raised vegetable beds"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover" />
            
            <div className="mt-10">
              <h3 className="font-display text-[11px] font-bold uppercase tracking-overline text-olive">
                Learning Journey
              </h3>
              <ProcessSteps
                className="mt-6 lg:grid-cols-2"
                steps={[
                { title: 'Observe' },
                { title: 'Explore' },
                { title: 'Learn' },
                { title: 'Participate' },
                { title: 'Understand' }]
                } />
              
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-earth/10">
        <SectionHeading
          eyebrow="Corporate Farm Experiences"
          title="Take Your Team Out of the Office and Into Nature."
          intro="Programmes combining nature, team activity, wellness, sustainable agriculture, mindfulness and local food." />
        
        <div className="mt-12 grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-2 lg:grid-cols-4">
          {corporatePrograms.map((program, index) =>
          <Reveal
            key={program.title}
            delay={Math.min(index * 0.04, 0.16)}
            className="flex h-full flex-col bg-ivory p-7">
            
              <h3 className="font-display text-[17px] font-bold leading-snug text-forest-900">
                {program.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-graphite">
                {program.text}
              </p>
            </Reveal>
          )}
        </div>
      </Section>

      <CTASection heading="Planning a School, Family or Corporate Farm Visit?" />
    </>);

}