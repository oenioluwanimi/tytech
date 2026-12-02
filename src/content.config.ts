import { defineCollection, reference, z } from 'astro:content';
import { file } from 'astro/loaders';

const image = z.object({
  /** Unsplash photo id, or an absolute/root-relative URL for local assets. */
  src: z.string(),
  alt: z.string(),
});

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
    kind: z.string(),
    category: reference('categories'),
    sku: z.string(),
    tagline: z.string(),
    summary: z.string(),
    description: z.string(),
    price: z.number().positive(),
    compareAtPrice: z.number().positive().optional(),
    badge: z.enum(['New', 'Bestseller', 'Limited']).optional(),
    featured: z.boolean().default(false),
    inStock: z.boolean().default(true),
    image,
    gallery: z.array(image).default([]),
    colors: z.array(z.object({ name: z.string(), hex: z.string() })).min(1),
    stats: z
      .array(z.object({ value: z.string(), unit: z.string().optional(), label: z.string() }))
      .max(4)
      .default([]),
    highlights: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
    specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  }),
});

export const collections = { categories, products };
