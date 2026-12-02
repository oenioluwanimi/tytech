/**
 * Business facts in one place. SEO metadata, JSON-LD, the footer, the
 * promises strip and the support page all read from here. Change a value once
 * and it updates everywhere.
 */
export const site = {
  name: 'TY Tech',
  legalName: 'TY Tech Ltd.',
  tagline: 'Modern gadgets. Musical instruments.',
  description:
    'TY Tech is a premium Nigerian retailer of the latest Apple, Samsung and Google devices (iPhone, MacBook, iPad, AirPods, Apple Watch, Galaxy and Pixel) plus keyboards, professional microphones and drum sets.',
  locale: 'en_NG',
  lang: 'en',
  themeColor: '#17141d',
  ogImage: '/og/default.png',
  logo: '/brand/tytech-logo.jpg',
  brands: ['Apple', 'Samsung', 'Google'],
  contact: {
    email: 'hello@tytech.store',
    phone: '+1 (555) 010-2040',
    /** WhatsApp number in international format, digits only (e.g. 2348012345678). Enquiries go here when set, otherwise by email. */
    whatsapp: '',
    hours: 'Mon–Sat, 9:00–18:00',
  },
  social: {
    instagram: 'https://instagram.com/tytech',
    x: 'https://x.com/tytech',
    youtube: 'https://youtube.com/@tytech',
  },
  commerce: {
    delivery: { title: 'Delivery', body: 'Tracked to your doorstep.' },
    returnDays: 30,
    warrantyYears: 1,
  },
  forms: {
    /** POST endpoint for the newsletter form (Formspree, Buttondown, ConvertKit…). */
    newsletter: '',
  },
} as const;

export type Site = typeof site;
