import { site } from './site';
import { whatsappHref } from '@/lib/enquiry';

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavGroup {
  title: string;
  links: NavLink[];
}

export const primaryNav: NavLink[] = [
  { label: 'Shop', href: '/shop' },
  { label: 'Phones', href: '/shop/phones' },
  { label: 'Laptops', href: '/shop/laptops' },
  { label: 'Tablets', href: '/shop/tablets' },
  { label: 'Audio', href: '/shop/audio' },
  { label: 'Wearables', href: '/shop/wearables' },
  { label: 'Instruments', href: '/shop/instruments' },
  { label: 'Support', href: '/support' },
];

export const footerNav: NavGroup[] = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', href: '/shop' },
      { label: 'Phones', href: '/shop/phones' },
      { label: 'Laptops', href: '/shop/laptops' },
      { label: 'Tablets', href: '/shop/tablets' },
      { label: 'Audio', href: '/shop/audio' },
      { label: 'Wearables', href: '/shop/wearables' },
      { label: 'Instruments', href: '/shop/instruments' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help centre', href: '/support' },
      { label: 'Orders & delivery', href: '/support#orders' },
      { label: 'Returns', href: '/support#returns' },
      { label: 'Warranty', href: '/support#warranty' },
    ],
  },
  {
    title: 'TY Tech',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Contact', href: '/support#contact' },
      { label: 'Instagram', href: site.social.instagram, external: true },
      { label: 'WhatsApp', href: whatsappHref, external: true },
    ],
  },
];
