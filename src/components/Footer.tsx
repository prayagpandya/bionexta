import React from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, PhoneIcon } from 'lucide-react';
import {
  contactData,
  telLink,
  whatsappLink } from
'../data/contactData';
import { footerDivisions, footerLinks } from '../data/navigation';
import { Logo } from './Logo';
import { WhatsAppGlyph } from './WhatsAppButton';

export function Footer() {
  return (
    <footer className="bg-forest-900 text-sage-100">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-xs font-display text-[12px] font-semibold uppercase tracking-overline text-sage">
              {contactData.descriptor}
            </p>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-sage-100/85">
              An integrated ecosystem connecting life sciences, agriculture,
              technology, health, sustainability and rural experiences.
            </p>
          </div>

          <nav aria-labelledby="footer-divisions">
            <h2
              id="footer-divisions"
              className="font-display text-[11px] font-bold uppercase tracking-overline text-sage">
              
              Divisions
            </h2>
            <ul className="mt-5 space-y-2.5">
              {footerDivisions.map((item) =>
              <li key={item.label}>
                  <Link
                  to={item.to}
                  className="text-[14px] text-sage-100/85 transition-colors duration-200 ease-premium hover:text-ivory">
                  
                    {item.label}
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <h2
              id="footer-company"
              className="font-display text-[11px] font-bold uppercase tracking-overline text-sage">
              
              Company
            </h2>
            <ul className="mt-5 space-y-2.5">
              {footerLinks.map((item) =>
              <li key={item.label}>
                  <Link
                  to={item.to}
                  className="text-[14px] text-sage-100/85 transition-colors duration-200 ease-premium hover:text-ivory">
                  
                    {item.label}
                  </Link>
                </li>
              )}
              <li>
                <span className="text-[14px] text-sage-100/50">
                  Careers — coming soon
                </span>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-[11px] font-bold uppercase tracking-overline text-sage">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-[14px]">
              <li className="flex gap-3">
                <MapPinIcon
                  className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                  aria-hidden="true" />
                
                <address className="not-italic leading-relaxed text-sage-100/85">
                  {contactData.companyName}
                  <br />
                  <span className="font-semibold text-sage">Registered Office:</span>{' '}
                  {contactData.registeredOffice.addressLines.join(', ')}
                  <br />
                  <span className="font-semibold text-sage">Regional Office:</span>{' '}
                  {contactData.regionalOffice.addressLines.join(', ')}
                </address>
              </li>
              {contactData.phones.map((phone) => (
                <li key={phone} className="flex gap-3">
                <PhoneIcon
                  className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                  aria-hidden="true" />
                
                <a
                  href={telLink(phone)}
                  className="transition-colors duration-200 ease-premium hover:text-ivory">
                  
                  {phone}
                </a>
                </li>
              ))}
              <li className="flex gap-3">
                <WhatsAppGlyph className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 ease-premium hover:text-ivory">
                  
                  Chat With Us on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/10 pt-7 text-[12.5px] text-sage-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Bionexta Life Sciences LLP. All Rights Reserved.</p>
          <p className="font-display uppercase tracking-overline">
            From Lab to Land. From Farm to Wellness.
          </p>
        </div>
      </div>
    </footer>);

}