// DEMO PLACEHOLDER DATA — replace with verified company details before production.
// NOTE FOR DEVELOPERS: every component imports contact details from this single file.
// Replace all dummy contact details with verified company information before production launch.

export const contactData = {
  companyName: 'Bionextaa Life Science Pvt. Ltd.',
  descriptor: 'Science • Agriculture • Health • Sustainability • Innovation',
  phone: '+91 98765 43210',
  whatsapp: '+919876543210',
  email: 'info@bionextaa.com',
  addressLines: [
  '12, Innovation Business Park, Ring Road',
  'Rajkot, Gujarat 360005, India'],

  address:
  '12, Innovation Business Park, Ring Road, Rajkot, Gujarat 360005, India',
  isPlaceholder: true
} as const;

export const CONTACT_PHONE = contactData.whatsapp;

export const whatsappLink = (
message = 'Hello Bionextaa, I would like to know more about your work.') =>
`https://wa.me/${CONTACT_PHONE.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:${contactData.phone.replace(/[^+0-9]/g, '')}`;
export const mailLink = `mailto:${contactData.email}`;