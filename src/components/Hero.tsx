import React from 'react';
import { motion } from 'framer-motion';
import { Action } from './Action';
import { images, taglines } from '../data/siteData';

const pillars = [
'Biotechnology',
'Agriculture',
'Pharma',
'Nutraceuticals',
'Agri-AI',
'Sustainability',
'Wellness'];


export function Hero() {
  return (
    <header className="relative isolate overflow-hidden bg-forest-900">
      <img
        src={images.hero}
        alt="Crop rows in a research field at sunrise with morning mist and a treeline beyond"
        className="absolute inset-0 h-full w-full object-cover" />
      
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-forest-900/60 lg:bg-gradient-to-r lg:from-forest-900/80 lg:via-forest-900/60 lg:to-forest-900/20" />
      
      <div className="relative mx-auto max-w-content px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-52">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          className="font-display text-[11px] font-bold uppercase tracking-overline text-sage">
          
          {taglines.landscapes}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05, ease: [0.23, 1, 0.32, 1] }}
          className="mt-6 max-w-4xl font-display text-[36px] font-extrabold leading-[1.03] text-ivory sm:text-[56px] lg:text-[70px]">
          
          Science Meets Agriculture.
          <span className="block text-sage">Innovation Shapes the Future.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          className="mt-8 max-w-2xl">
          
          <p className="text-[16px] leading-relaxed text-sage-100 sm:text-[18px]">
            Bionexta | GROVA VENTURES LLP is building an integrated ecosystem
            connecting science, agriculture, technology, health,
            sustainability and rural experiences.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-sage-100/80 sm:text-[16px]">
            Our goal is to create solutions that connect people, plants,
            technology and the planet.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
          className="mt-10 flex flex-col gap-3 sm:flex-row">
          
          <Action href="#ecosystem" variant="onDark" size="lg">
            Explore Our Divisions
          </Action>
          <Action to="/farmers-partners" variant="quiet" size="lg">
            Partner With Bionexta
          </Action>
        </motion.div>
      </div>

      <div className="relative border-t border-ivory/15 bg-forest-900/70 backdrop-blur-sm">
        <ul className="mx-auto flex max-w-content flex-wrap items-center gap-x-6 gap-y-2 px-5 py-5 sm:px-8">
          {pillars.map((pillar) =>
          <li
            key={pillar}
            className="font-display text-[11px] font-bold uppercase tracking-overline text-sage">
            
              {pillar}
            </li>
          )}
        </ul>
      </div>
    </header>);

}