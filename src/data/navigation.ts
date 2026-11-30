export type NavChild = {
  label: string;
  to: string;
  blurb?: string;
};

export type NavItem = {
  label: string;
  to: string;
  children?: NavChild[];
};

export const navigation: NavItem[] = [
{ label: 'About Bionexta', to: '/about' },
{
  label: 'Science & Innovation',
  to: '/science-innovation',
  children: [
  {
    label: 'Biotechnology',
    to: '/science-innovation/biotechnology',
    blurb: 'Plant science, microbial biotechnology and bio-inputs.'
  },
  {
    label: 'Pharmaceutical',
    to: '/science-innovation/pharmaceutical',
    blurb: 'Quality-focused healthcare solutions and collaborations.'
  },
  {
    label: 'Nutraceuticals',
    to: '/science-innovation/nutraceuticals',
    blurb: 'Functional nutrition and botanical ingredients.'
  }]

},
{
  label: 'Agriculture',
  to: '/agriculture',
  children: [
  {
    label: 'Contract Farming',
    to: '/agriculture/contract-farming',
    blurb: 'Structured farmer–market partnerships.'
  },
  {
    label: 'Agri Solutions',
    to: '/agriculture/agri-solutions',
    blurb: 'Practical answers to real farming challenges.'
  },
  {
    label: 'Agri Production',
    to: '/agriculture/agri-production',
    blurb: 'From seed to harvest, planned end to end.'
  },
  {
    label: 'Agri-AI & Precision Agriculture',
    to: '/agriculture/agri-ai',
    blurb: 'Turning farm data into useful decisions.'
  }]

},
{
  label: 'Sustainability',
  to: '/sustainability',
  children: [
  {
    label: 'O₂ / Environmental Credits',
    to: '/sustainability/environmental-credits',
    blurb: 'Measurement, reporting and verification first.'
  },
  {
    label: 'Sustainable Agriculture',
    to: '/sustainability/sustainable-agriculture',
    blurb: 'Agriculture that works with nature.'
  },
  {
    label: 'Climate-Smart Farming',
    to: '/sustainability/sustainable-agriculture',
    blurb: 'Resilience through soil, water and diversity.'
  }]

},
{
  label: 'Wellness',
  to: '/wellness',
  children: [
  {
    label: 'Wellness Retreats',
    to: '/wellness/retreats',
    blurb: 'Step away from the noise. Return to nature.'
  },
  {
    label: 'Agricultural Tourism',
    to: '/wellness/agricultural-tourism',
    blurb: 'Farm experiences for families, schools and teams.'
  }]

},
{ label: 'Research', to: '/research' },
{ label: 'Farmers & Partners', to: '/farmers-partners' },
{ label: 'Knowledge Centre', to: '/knowledge-centre' }];


export const footerDivisions: NavChild[] = [
{ label: 'Biotechnology', to: '/science-innovation/biotechnology' },
{ label: 'Agriculture', to: '/agriculture' },
{ label: 'Pharma', to: '/science-innovation/pharmaceutical' },
{ label: 'Nutraceuticals', to: '/science-innovation/nutraceuticals' },
{ label: 'Agri Solutions', to: '/agriculture/agri-solutions' },
{ label: 'Contract Farming', to: '/agriculture/contract-farming' },
{ label: 'Agri Production', to: '/agriculture/agri-production' },
{ label: 'Agri-AI', to: '/agriculture/agri-ai' },
{ label: 'Sustainability', to: '/sustainability' },
{ label: 'Wellness Retreats', to: '/wellness/retreats' },
{ label: 'Agricultural Tourism', to: '/wellness/agricultural-tourism' }];


export const footerLinks: NavChild[] = [
{ label: 'About', to: '/about' },
{ label: 'Research', to: '/research' },
{ label: 'Partnerships', to: '/farmers-partners' },
{ label: 'Farmers', to: '/farmers-partners' },
{ label: 'Knowledge Centre', to: '/knowledge-centre' },
{ label: 'Contact', to: '/contact' }];