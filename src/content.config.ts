import { defineCollection, reference, z } from 'astro:content';
import { file } from 'astro/loaders';

const image = z.object({
  /** Local image base path (see lib/images.ts), Unsplash photo id, or an absolute URL. */
  src: z.string(),
  alt: z.string(),
  /** Required by Creative Commons licences that ask for attribution. */
  credit: z
    .object({
      author: z.string(),
      license: z.string(),
      href: z.string().url(),
    })
    .optional(),
});

export const BRANDS = ['Apple', 'Samsung', 'Google'] as const;

const categories = defineCollection({
  loader: file('src/data/categories.json'),
  schema: z.object({
    name: z.string(),
    headline: z.string(),
    description: z.string(),
    order: z.number(),
    image,
  }),
});

const products = defineCollection({
  loader: file('src/data/products.json'),
  schema: z.object({
    name: z.string(),
    /** Manufacturer. Omitted for instruments until stocked brands are confirmed. */
    brand: z.enum(BRANDS).optional(),
    kind: z.string(),
    category: reference('categories'),
    tagline: z.string(),
    summary: z.string(),
    description: z.string(),
    badge: z.enum(['New', 'Popular', 'Limited']).optional(),
    featured: z.boolean().default(false),
    inStock: z.boolean().default(true),
    image,
    gallery: z.array(image).default([]),
    /** Only list finishes you can actually supply; the selector hides when empty. */
    colors: z.array(z.object({ name: z.string(), hex: z.string() })).default([]),
    stats: z
      .array(z.object({ value: z.string(), unit: z.string().optional(), label: z.string() }))
      .max(4)
      .default([]),
    highlights: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
    specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  }),
});

export const collections = { categories, products };
