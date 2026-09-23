import React from 'react';
import { Action } from './Action';
import { Reveal } from './Reveal';
import { whatsappLink } from '../data/contactData';

type CTASectionProps = {
  heading?: string;
  subheading?: string;
};

export function CTASection({
  heading = 'Have an Idea, Farm, Product or Partnership Opportunity?',
  subheading = "Let's explore what we can build together."
}: CTASectionProps) {
  return (
    <section className="bg-forest-800 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-content">
        <Reveal className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 className="max-w-xl font-display text-[28px] font-extrabold leading-[1.1] text-ivory sm:text-[38px]">
              {heading}
            </h2>
            <p className="mt-4 text-[17px] text-sage-100">{subheading}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Action to="/contact" variant="onDark">
              Talk to Bionextaa
            </Action>
            <Action href={whatsappLink()} variant="quiet">
              WhatsApp Us
            </Action>
            <Action to="/contact" variant="quiet">
              Send Enquiry
            </Action>
            <Action to="/agriculture/contract-farming" variant="quiet">
              Become a Farm Partner
            </Action>
          </div>
        </Reveal>
      </div>
    </section>);

}