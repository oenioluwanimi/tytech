/**
 * JSON-LD builders (schema.org). Pages compose these and hand them to <Seo />.
 * Only facts we actually hold are emitted; there are no invented ratings or reviews.
 */
import { site } from '@/config/site';
import { imageUrl } from './images';
import type { Product } from './catalog';
import { productHref } from './catalog';

type Thing = Record<string, unknown>;

const abs = (path: string, origin: URL) => new URL(path, origin).toString();

export function organizationSchema(origin: URL): Thing {
  return {
    '@type': 'Organization',
    '@id': abs('/#organization', origin),
    name: site.name,
    legalName: site.legalName,
    url: origin.toString(),
    logo: abs(site.logo, origin),
    email: site.contact.email,
    sameAs: Object.values(site.social),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: site.contact.email,
      telephone: site.contact.phone,
    },
  };
}

export function websiteSchema(origin: URL): Thing {
  return {
    '@type': 'WebSite',
    '@id': abs('/#website', origin),
    url: origin.toString(),
    name: site.name,
    description: site.description,
    inLanguage: site.lang,
    publisher: { '@id': abs('/#organization', origin) },
  };
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbSchema(crumbs: Crumb[], origin: URL): Thing {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.href, origin),
    })),
  };
}

export function productSchema(product: Product, origin: URL): Thing {
  const { data } = product;
  const url = abs(productHref(product.id), origin);
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: data.name,
    description: data.description,
    sku: data.sku,
    category: data.kind,
    brand: { '@type': 'Brand', name: site.name },
    image: [data.image, ...data.gallery].map((img) => imageUrl(img.src, { width: 1200 })),
    color: data.colors.map((c) => c.name).join(', '),
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: site.currency,
      price: data.price.toFixed(2),
      availability: data.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': abs('/#organization', origin) },
    },
  };
}

export function itemListSchema(products: Product[], origin: URL, name: string): Thing {
  return {
    '@type': 'ItemList',
    name,
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: abs(productHref(p.id), origin),
      name: p.data.name,
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]): Thing {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** Wrap one or more nodes in a single @graph document. */
export const graph = (...nodes: Thing[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
