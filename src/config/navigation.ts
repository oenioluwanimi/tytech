import { site } from './site';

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
  { label: 'Computing', href: '/shop/computing' },
  { label: 'Audio', href: '/shop/audio' },
  { label: 'Wearables', href: '/shop/wearables' },
  { label: 'Imaging', href: '/shop/imaging' },
  { label: 'Instruments', href: '/shop/instruments' },
  { label: 'About', href: '/about' },
  { label: 'Support', href: '/support' },
];

export const footerNav: NavGroup[] = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', href: '/shop' },
      { label: 'Computing', href: '/shop/computing' },
      { label: 'Audio', href: '/shop/audio' },
      { label: 'Wearables', href: '/shop/wearables' },
      { label: 'Imaging', href: '/shop/imaging' },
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
      { label: 'YouTube', href: site.social.youtube, external: true },
    ],
  },
];
