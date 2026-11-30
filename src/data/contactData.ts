export const contactData = {
  companyName: 'Bionexta | GROVA VENTURES LLP',
  descriptor: 'Science • Nature • Innovation • Wellness',
  phones: ['7558344453', '9725560006'],
  whatsapp: '7558344453',
  registeredOffice: {
    name: 'Registered Office',
    addressLines: [
      'A-101, Doctor House',
      'Ellis Bridge',
      'Ahmedabad - 380009',
      'Gujarat, India'
    ]
  },
  regionalOffice: {
    name: 'Regional Office',
    addressLines: [
      '7001, Roongta Shopping Hub',
      'Indira Nagar',
      'Nashik - 422009',
      'India'
    ]
  }
} as const;

export const whatsappLink = (
message = 'Hello Bionexta, I would like to know more about your work.') =>
`https://wa.me/91${contactData.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;

export const telLink = (phone: string) => `tel:+91${phone.replace(/[^0-9]/g, '')}`;