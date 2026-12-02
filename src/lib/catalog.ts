import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Product = CollectionEntry<'products'>;
export type Category = CollectionEntry<'categories'>;

/** URL builders live with the data so routes never drift. */
export const productHref = (id: string) => `/products/${id}`;
export const categoryHref = (id: string) => `/shop/${id}`;

export async function getCategories(): Promise<Category[]> {
  const categories = await getCollection('categories');
  return categories.sort((a, b) => a.data.order - b.data.order);
}

export async function getProducts(filter?: (p: Product) => boolean): Promise<Product[]> {
  const [products, categories] = await Promise.all([getCollection('products'), getCategories()]);
  const order = new Map(categories.map((c, i) => [c.id, i]));
  return products
    .filter((p) => (filter ? filter(p) : true))
    .sort((a, b) => (order.get(a.data.category.id) ?? 0) - (order.get(b.data.category.id) ?? 0));
}

export const getProductsByCategory = (categoryId: string) =>
  getProducts((p) => p.data.category.id === categoryId);

export const getFeaturedProducts = () => getProducts((p) => p.data.featured);

export async function getProduct(id: string) {
  const product = await getEntry('products', id);
  if (!product) throw new Error(`Unknown product "${id}"`);
  return product;
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const all = await getProducts((p) => p.id !== product.id);
  const sameCategory = all.filter((p) => p.data.category.id === product.data.category.id);
  const others = all.filter((p) => p.data.category.id !== product.data.category.id);
  return [...sameCategory, ...others].slice(0, limit);
}
