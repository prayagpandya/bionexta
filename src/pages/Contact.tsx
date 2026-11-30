import React from 'react';
import { MapPinIcon, PhoneIcon } from 'lucide-react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';
import { Action } from '../components/Action';
import { CTASection } from '../components/CTASection';
import {
  contactData,
  telLink,
  whatsappLink } from
'../data/contactData';
import { images } from '../data/siteData';

export function Contact() {
  return (
    <>
      <Seo
        title="Contact Bionexta | GROVA VENTURES LLP | Partnerships, Farming & Enquiries"
        description="Contact Bionexta | GROVA VENTURES LLP to explore collaboration across biotechnology, agriculture, contract farming, agri solutions, agri-AI, pharma, nutraceuticals, environmental initiatives, wellness retreats and agricultural tourism." />
      
      <PageHero
        eyebrow="Contact"
        title="Let's Create Something Better Together."
        intro="Whether you are a farmer, researcher, business, investor, institution, technology partner, wellness traveller or agricultural tourism partner, let's explore opportunities to collaborate."
        image={images.hero}
        imageAlt="Crop rows in a field at sunrise with mist over the land"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
      

      <Section className="bg-ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
              <SectionHeading
                eyebrow="Contact Information"
                title="Reach the Bionexta Team."
                level="h2" />

            <Reveal delay={0.05} className="mt-10">
              <ul className="border-t border-forest-900/12">
                  {[contactData.registeredOffice, contactData.regionalOffice].map((office) => {
                    const address = office.addressLines.join(', ');
                    return (
                      <li key={office.name} className="flex gap-4 border-b border-forest-900/12 py-6">
                        <MapPinIcon
                          className="mt-1 h-5 w-5 shrink-0 text-botanical"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-display text-[11px] font-bold uppercase tracking-overline text-warmgrey">
                            {office.name}
                          </h3>
                          <address className="mt-2 not-italic leading-relaxed text-graphite">
                            <strong className="font-semibold">{contactData.companyName}</strong>
                            <br />
                            {office.addressLines.map((line) => <React.Fragment key={line}>{line}<br /></React.Fragment>)}
                          </address>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-block text-sm font-semibold text-forest-800 underline underline-offset-4 hover:text-botanical"
                          >
                            Open in Maps
                          </a>
                        </div>
                      </li>
                    );
                  })}
                <li className="flex gap-4 border-b border-forest-900/12 py-6">
                  <PhoneIcon
                    className="mt-1 h-5 w-5 shrink-0 text-botanical"
                    aria-hidden="true" />
                  
                  <div>
                    <h3 className="font-display text-[11px] font-bold uppercase tracking-overline text-warmgrey">
                      Contact Numbers
                    </h3>
                    {contactData.phones.map((phone) => (
                      <a
                        key={phone}
                        href={telLink(phone)}
                        className="mt-2 block text-[17px] font-medium text-forest-900 transition-colors duration-200 ease-premium hover:text-botanical"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
              <Action href={whatsappLink()}>Chat With Us on WhatsApp</Action>
              <Action to="/agriculture/contract-farming" variant="secondary">
                Become a Farm Partner
              </Action>
            </Reveal>

          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </Section>

      <CTASection />
    </>);

}