export const images = {
  hero: "/fbea2dba-3908-447d-838c-ebaf9867cdb7.jpg",
  lab: "/dbc0f233-4a59-4db0-a774-281f79d2667e.jpg",
  farmer: "/7cc42746-93d2-47a5-9a55-35bbe15ef16c.jpg",

  agritech: "/213f1de0-ddfa-40de-805f-88a49351f44a.jpg",

  wellness: "/bcb4f9ba-6e92-468f-b2df-85bf804e2848.jpg",

  tourism: "/b93e8b6c-d67d-4256-8649-1d37e7b1144b.jpg",

  sustainability: "/4fe3d400-cf44-47d9-90ec-6448c58806c2.jpg",

  botanicals: "/1a236cac-2256-4eee-a864-123178077d50.jpg",

  pharma: "/bd4a0020-5ab1-4288-9a0b-1af45576f9ca.jpg",

  school: "/14069584-fa2c-44f3-b780-5e776dab63e9.jpg"

};

export const taglines = {
  primary: 'Science Meets Agriculture. Innovation Meets Life.',
  supporting: 'From Lab to Land. From Farm to Wellness.',
  landscapes: 'From Life Sciences to Living Landscapes.',
  innovating:
  'Innovating Life. Growing Sustainably. Creating Better Futures.'
};

export type EcosystemGroup = {
  id: string;
  category: string;
  accent: 'forest' | 'olive' | 'teal' | 'gold' | 'terracotta';
  intro: string;
  items: {label: string;to: string;}[];
};

export const ecosystem: EcosystemGroup[] = [
{
  id: 'life-science',
  category: 'Life Science',
  accent: 'forest',
  intro: 'Scientific foundation — biology, formulation and research.',
  items: [
  { label: 'Biotechnology', to: '/life-sciences/biotechnology' },
  { label: 'Pharmaceutical', to: '/life-sciences/pharmaceutical' },
  { label: 'Nutraceutical', to: '/life-sciences/nutraceuticals' }]

},
{
  id: 'agriculture',
  category: 'Agriculture',
  accent: 'olive',
  intro: 'Where science reaches the field, the farmer and the crop.',
  items: [
  { label: 'Contract Farming', to: '/agriculture/contract-farming' },
  { label: 'Agri Production', to: '/agriculture/agri-production' },
  { label: 'Agri Solutions', to: '/agriculture/agri-solutions' }]

},
{
  id: 'technology',
  category: 'Technology',
  accent: 'teal',
  intro: 'Data and decisions that make every acre better understood.',
  items: [
  { label: 'Agri-AI', to: '/agriculture/agri-ai' },
  { label: 'Precision Agriculture', to: '/agriculture/agri-ai' },
  { label: 'Farm Data & Analytics', to: '/agriculture/agri-ai' }]

},
{
  id: 'sustainability',
  category: 'Sustainability',
  accent: 'gold',
  intro: 'Environmental value that can be measured and reported.',
  items: [
  {
    label: 'Environmental Credits',
    to: '/sustainability/environmental-credits'
  },
  {
    label: 'O₂ / Oxygen Initiatives',
    to: '/sustainability/environmental-credits'
  },
  {
    label: 'Climate-Smart Agriculture',
    to: '/sustainability/sustainable-agriculture'
  }]

},
{
  id: 'experience',
  category: 'Experience',
  accent: 'terracotta',
  intro: 'Where people meet agriculture, nature and wellbeing.',
  items: [
  { label: 'Wellness Retreats', to: '/wellness/retreats' },
  {
    label: 'Agricultural Tourism',
    to: '/wellness/agricultural-tourism'
  },
  { label: 'Farm Experiences', to: '/wellness/agricultural-tourism' }]

}];


export const storyFlow = [
{
  stage: 'Science',
  text: 'Biotechnology and plant science create the knowledge base.'
},
{
  stage: 'Plants',
  text: 'Biological inputs and plant health solutions support crops.'
},
{
  stage: 'Farms',
  text: 'Farmers apply science through planned, structured cultivation.'
},
{
  stage: 'Technology',
  text: 'Farm data and Agri-AI turn observation into decisions.'
},
{
  stage: 'Food & Health',
  text: 'Crops move into nutrition, nutraceutical and pharma value chains.'
},
{
  stage: 'Sustainability',
  text: 'Soil, water, trees and biodiversity are managed and measured.'
},
{
  stage: 'Wellness',
  text: 'People reconnect with land through retreats and farm experiences.'
},
{
  stage: 'Better Future',
  text: 'One ecosystem where each part strengthens the others.'
}];


export const coreValues = [
{
  title: 'Science',
  text: 'Evidence-driven thinking and scientific exploration.'
},
{
  title: 'Sustainability',
  text: 'Long-term value for people, agriculture and the environment.'
},
{
  title: 'Innovation',
  text: 'Turning ideas into useful real-world solutions.'
},
{ title: 'Integrity', text: 'Responsible and transparent practices.' },
{
  title: 'Collaboration',
  text: 'Connecting farmers, researchers, businesses and communities.'
},
{
  title: 'Farmer Value',
  text: 'Creating meaningful opportunities and practical value for farmers.'
},
{
  title: 'Human Wellbeing',
  text: 'Connecting health, nature and better living.'
}];


export const whyBionextaa = [
{
  title: 'Scientific Foundation',
  text: 'Biotechnology, plant science and formulation research underpin every division.'
},
{
  title: 'Agricultural Ecosystem',
  text: 'Contract farming, production and agri solutions connected to real farms.'
},
{
  title: 'Technology Integration',
  text: 'Farm data, analytics and Agri-AI applications built around agronomy.'
},
{
  title: 'Sustainability',
  text: 'Soil, water, trees and biodiversity treated as measurable outcomes.'
},
{
  title: 'Wellness',
  text: 'Nutrition, nature experiences and healthy living as part of the chain.'
},
{
  title: 'Integrated Thinking',
  text: 'Divisions designed to reinforce one another, not operate in isolation.'
}];


export const partnerCategories = [
{
  title: 'Farmers',
  text: 'Structured production opportunities, technical guidance and market linkage.'
},
{
  title: 'Researchers',
  text: 'Collaborative work in plant science, biotechnology and nutrition.'
},
{
  title: 'Universities',
  text: 'Joint studies, field validation and student engagement in applied agriculture.'
},
{
  title: 'Pharmaceutical & Nutraceutical Companies',
  text: 'Ingredient sourcing, formulation and quality-focused collaboration.'
},
{
  title: 'Agri-Tech Companies',
  text: 'Data, sensing and analytics integration for farm-level decisions.'
},
{
  title: 'Investors',
  text: 'Engagement across an integrated life-science and agriculture ecosystem.'
},
{
  title: 'Wellness & Hospitality Partners',
  text: 'Retreat, stay and experience programmes rooted in agriculture.'
},
{
  title: 'Sustainability Organisations',
  text: 'Agroforestry, restoration and environmental measurement initiatives.'
}];


export const opportunities = [
{ division: 'Biotechnology', opportunity: 'Scientific innovation' },
{ division: 'Agriculture', opportunity: 'Food & crop production' },
{ division: 'Contract Farming', opportunity: 'Farmer–market integration' },
{
  division: 'Agri Solutions',
  opportunity: 'Farm productivity & sustainability'
},
{ division: 'Agri-AI', opportunity: 'Data-driven agriculture' },
{ division: 'Pharma', opportunity: 'Healthcare solutions' },
{ division: 'Nutraceuticals', opportunity: 'Nutrition & wellness' },
{ division: 'Environmental Credits', opportunity: 'Sustainability economy' },
{ division: 'Wellness Retreats', opportunity: 'Health & nature experiences' },
{
  division: 'Agricultural Tourism',
  opportunity: 'Rural experiential economy'
}];


export const interestOptions = [
'Biotechnology',
'Agriculture',
'Contract Farming',
'Agri Solutions',
'Agri Production',
'Agri-AI',
'Pharma',
'Nutraceuticals',
'Environmental Credits',
'Wellness Retreat',
'Agricultural Tourism',
'Partnership',
'Investment',
'Research Collaboration'];