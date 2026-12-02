/**
 * Business facts in one place. SEO metadata, JSON-LD, the footer and the
 * support page all read from here. Change a value once and it updates everywhere.
 */
export const site = {
  name: 'TY Tech',
  legalName: 'TY Tech Ltd.',
  tagline: 'Modern gadgets. Precision instruments.',
  description:
    'TY Tech curates modern gadgets and precision instruments: laptops, audio, wearables, cameras and creative tools, chosen for design, durability and everyday delight.',
  locale: 'en_NG',
  lang: 'en',
  currency: 'NGN',
  /** Intl locale for number and currency formatting (₦1,699,000). */
  numberLocale: 'en-NG',
  themeColor: '#17141d',
  ogImage: '/og/default.png',
  logo: '/brand/tytech-logo.jpg',
  contact: {
    email: 'hello@tytech.store',
    phone: '+1 (555) 010-2040',
    hours: 'Mon–Sat, 9:00–18:00',
  },
  social: {
    instagram: 'https://instagram.com/tytech',
    x: 'https://x.com/tytech',
    youtube: 'https://youtube.com/@tytech',
  },
  commerce: {
    freeShippingThreshold: 150000,
    returnDays: 30,
    warrantyYears: 2,
    /** Swap for your checkout provider (Shopify, Paystack, Stripe Checkout…). */
    checkoutUrl: '/support#orders',
  },
  forms: {
    /** POST endpoint for the newsletter form (Formspree, Buttondown, ConvertKit…). */
    newsletter: '',
  },
} as const;

export type Site = typeof site;
