import React from 'react';
import { MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { Callout } from '../components/ListBlock';
import { Reveal } from '../components/Reveal';
import { Action } from '../components/Action';
import { CTASection } from '../components/CTASection';
import {
  contactData,
  mailLink,
  telLink,
  whatsappLink } from
'../data/contactData';
import { images } from '../data/siteData';

export function Contact() {
  return (
    <>
      <Seo
        title="Contact Bionextaa Life Science Pvt. Ltd. | Partnerships, Farming & Enquiries"
        description="Contact Bionextaa Life Science Pvt. Ltd. to explore collaboration across biotechnology, agriculture, contract farming, agri solutions, agri-AI, pharma, nutraceuticals, environmental credits, wellness retreats and agricultural tourism." />
      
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
              title="Reach the Bionextaa Team."
              level="h2" />
            

            {/*
               DEVELOPER NOTE:
               All contact details below come from data/contactData.ts and are
               DEMO PLACEHOLDER DATA ONLY. Replace all dummy contact details with
               verified company information before production launch.
              */}
            <Reveal delay={0.05} className="mt-10">
              <ul className="border-t border-forest-900/12">
                <li className="flex gap-4 border-b border-forest-900/12 py-6">
                  <MapPinIcon
                    className="mt-1 h-5 w-5 shrink-0 text-botanical"
                    aria-hidden="true" />
                  
                  <div>
                    <h3 className="font-display text-[11px] font-bold uppercase tracking-overline text-warmgrey">
                      Location
                    </h3>
                    <address className="mt-2 not-italic leading-relaxed text-graphite">
                      {contactData.companyName}
                      <br />
                      {contactData.addressLines[0]}
                      <br />
                      {contactData.addressLines[1]}
                    </address>
                  </div>
                </li>
                <li className="flex gap-4 border-b border-forest-900/12 py-6">
                  <PhoneIcon
                    className="mt-1 h-5 w-5 shrink-0 text-botanical"
                    aria-hidden="true" />
                  
                  <div>
                    <h3 className="font-display text-[11px] font-bold uppercase tracking-overline text-warmgrey">
                      Phone
                    </h3>
                    <a
                      href={telLink}
                      className="mt-2 block text-[17px] font-medium text-forest-900 transition-colors duration-200 ease-premium hover:text-botanical">
                      
                      {contactData.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4 border-b border-forest-900/12 py-6">
                  <MailIcon
                    className="mt-1 h-5 w-5 shrink-0 text-botanical"
                    aria-hidden="true" />
                  
                  <div>
                    <h3 className="font-display text-[11px] font-bold uppercase tracking-overline text-warmgrey">
                      Email
                    </h3>
                    <a
                      href={mailLink}
                      className="mt-2 block text-[17px] font-medium text-forest-900 transition-colors duration-200 ease-premium hover:text-botanical">
                      
                      {contactData.email}
                    </a>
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

            <Callout className="mt-10">
              <strong className="font-display font-bold text-charcoal">
                Placeholder contact details.
              </strong>{' '}
              The location, phone number and email address above are dummy
              prototype data held in a single configuration file
              (<code className="font-mono text-[13px]">data/contactData.ts</code>).
              Replace all dummy contact details with verified company
              information before production launch. They are not verified
              real-world company details.
            </Callout>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </Section>

      <CTASection />
    </>);

}