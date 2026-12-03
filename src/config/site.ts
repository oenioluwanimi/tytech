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
    email: 'Tjcole.tj@gmail.com',
    /** Display format. The tel: link is derived from it, so keep the leading +. */
    phone: '+234 703 860 7482',
    /** International format, digits only. Every enquiry and quote opens a WhatsApp chat with this number. */
    whatsapp: '2347038607482',
  },
  social: {
    instagram: 'https://www.instagram.com/ty_tech_?fqnt=dDN1aDl6MDFndDJj&utm_source=qr',
  },
  /** Shown wherever the Instagram link is labelled. */
  instagramHandle: '@ty_tech_',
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
