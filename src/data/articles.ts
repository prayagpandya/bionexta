export type ArticleCategory =
'Agriculture' |
'Biotechnology' |
'Nutraceuticals' |
'Sustainability' |
'Wellness';

export type Article = {
  title: string;
  category: ArticleCategory;
  summary: string;
  readTime: string;
};

export const articleCategories: ArticleCategory[] = [
'Agriculture',
'Biotechnology',
'Nutraceuticals',
'Sustainability',
'Wellness'];


export const articles: Article[] = [
{
  title: 'What Is Contract Farming?',
  category: 'Agriculture',
  summary:
  'An introduction to structured agreements between farmers and buyers covering crop, quality and coordination.',
  readTime: '5 min read'
},
{
  title: 'Benefits and Challenges of Contract Farming',
  category: 'Agriculture',
  summary:
  'What structured production can offer both sides, and the practical issues that need careful handling.',
  readTime: '6 min read'
},
{
  title: 'How Farmers Can Participate in Contract Farming',
  category: 'Agriculture',
  summary:
  'A plain-language walkthrough of onboarding, crop planning, monitoring and aggregation.',
  readTime: '4 min read'
},
{
  title: 'Sustainable Agriculture Practices',
  category: 'Agriculture',
  summary:
  'Soil health, water efficiency, crop diversity and responsible input management in everyday farming.',
  readTime: '7 min read'
},
{
  title: 'Precision Agriculture Explained',
  category: 'Agriculture',
  summary:
  'How field-level measurement supports better use of water, land, inputs, labour and time.',
  readTime: '5 min read'
},
{
  title: 'Role of AI in Modern Agriculture',
  category: 'Agriculture',
  summary:
  'Where data and models can support agronomic decisions — and where human judgement still leads.',
  readTime: '6 min read'
},
{
  title: 'How AI Can Help Farmers',
  category: 'Agriculture',
  summary:
  'Practical applications, from crop monitoring and irrigation timing to yield estimation.',
  readTime: '5 min read'
},
{
  title: 'Soil Health and Sustainable Farming',
  category: 'Agriculture',
  summary:
  'Why soil biology, organic matter and structure sit at the centre of long-term productivity.',
  readTime: '6 min read'
},
{
  title: 'Farm-to-Market Supply Chains',
  category: 'Agriculture',
  summary:
  'Aggregation, traceability and coordination between production and demand.',
  readTime: '5 min read'
},
{
  title: 'Agricultural Production Planning',
  category: 'Agriculture',
  summary:
  'Planning crop cycles, inputs and harvest windows before the season begins.',
  readTime: '4 min read'
},
{
  title: 'What Is Agricultural Biotechnology?',
  category: 'Biotechnology',
  summary:
  'An overview of how biological science is applied to crops, soil and plant health.',
  readTime: '5 min read'
},
{
  title: 'Biotechnology in Modern Agriculture',
  category: 'Biotechnology',
  summary:
  'From laboratory research to field application in sustainable crop management.',
  readTime: '6 min read'
},
{
  title: 'Role of Microorganisms in Agriculture',
  category: 'Biotechnology',
  summary:
  'Soil microbial communities, nutrient cycling and biological approaches to plant health.',
  readTime: '6 min read'
},
{
  title: 'Biological Solutions in Farming',
  category: 'Biotechnology',
  summary:
  'Where bio-inputs fit within an integrated crop management approach.',
  readTime: '5 min read'
},
{
  title: 'Future of Agricultural Biotechnology',
  category: 'Biotechnology',
  summary:
  'Emerging directions in plant science, bio-based products and sustainable production.',
  readTime: '7 min read'
},
{
  title: 'What Are Nutraceuticals?',
  category: 'Nutraceuticals',
  summary:
  'Defining the space between food and formulation, and the science behind it.',
  readTime: '4 min read'
},
{
  title: 'Nutraceuticals vs Supplements',
  category: 'Nutraceuticals',
  summary:
  'How the categories differ in intent, formulation and regulatory framing.',
  readTime: '5 min read'
},
{
  title: 'Plant-Based Nutrition and Wellness',
  category: 'Nutraceuticals',
  summary:
  'Botanical ingredients and their place in everyday nutrition choices.',
  readTime: '5 min read'
},
{
  title: 'Understanding Functional Nutrition',
  category: 'Nutraceuticals',
  summary:
  'A look at nutrition designed around specific functional outcomes.',
  readTime: '6 min read'
},
{
  title: 'Science Behind Botanical Ingredients',
  category: 'Nutraceuticals',
  summary:
  'Natural bioactive compounds, extraction and the importance of characterisation.',
  readTime: '7 min read'
},
{
  title: 'Carbon and Environmental Credits Explained',
  category: 'Sustainability',
  summary:
  'How recognised methodologies, measurement, reporting and verification work together.',
  readTime: '7 min read'
},
{
  title: 'Agroforestry and Environmental Sustainability',
  category: 'Sustainability',
  summary:
  'Integrating trees with cropping systems for ecological and farm-level benefits.',
  readTime: '6 min read'
},
{
  title: 'Regenerative Agriculture',
  category: 'Sustainability',
  summary:
  'Practices oriented around rebuilding soil function and farm resilience.',
  readTime: '6 min read'
},
{
  title: 'Soil Carbon and Agriculture',
  category: 'Sustainability',
  summary:
  'What soil carbon is, why it matters and how it is measured responsibly.',
  readTime: '6 min read'
},
{
  title: 'Biodiversity and Farming',
  category: 'Sustainability',
  summary:
  'Habitat, hedgerows and crop diversity as part of a working landscape.',
  readTime: '5 min read'
},
{
  title: 'Benefits of Spending Time in Nature',
  category: 'Wellness',
  summary:
  'Why time outdoors is increasingly part of how people think about wellbeing.',
  readTime: '4 min read'
},
{
  title: 'What Is a Farm Wellness Retreat?',
  category: 'Wellness',
  summary:
  'Combining rural stays, mindfulness, nutrition and agricultural activity.',
  readTime: '5 min read'
},
{
  title: 'Agricultural Tourism for Families',
  category: 'Wellness',
  summary:
  'How farm visits help children and families understand where food comes from.',
  readTime: '4 min read'
},
{
  title: 'Farm-to-Table Experiences',
  category: 'Wellness',
  summary:
  'Shortening the distance between harvest, kitchen and table.',
  readTime: '4 min read'
},
{
  title: 'Digital Detox and Nature Retreats',
  category: 'Wellness',
  summary:
  'Creating deliberate space away from screens, noise and constant input.',
  readTime: '5 min read'
}];