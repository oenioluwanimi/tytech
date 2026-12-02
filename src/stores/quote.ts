/**
 * Quote list: the products a visitor wants priced, shared across React
 * islands and persisted to localStorage. Islands are isolated React roots;
 * nanostores is the bridge between them.
 */
import { atom, computed } from 'nanostores';
import { persistentAtom } from '@nanostores/persistent';

export interface QuoteItem {
  /** `${productId}:${color}`: one line per product/colour combination. */
  key: string;
  productId: string;
  name: string;
  color?: string;
  image: string;
  href: string;
  qty: number;
}

const MAX_QTY = 10;

export const $quote = persistentAtom<QuoteItem[]>('tytech:quote', [], {
  encode: JSON.stringify,
  decode: (raw) => {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },
});

export const $quoteOpen = atom(false);

export const $quoteCount = computed($quote, (items) => items.reduce((n, item) => n + item.qty, 0));

const clamp = (qty: number) => Math.max(1, Math.min(MAX_QTY, Math.round(qty)));

export function addToQuote(item: Omit<QuoteItem, 'key' | 'qty'>, qty = 1) {
  const key = `${item.productId}:${item.color ?? ''}`;
  const items = $quote.get();
  const existing = items.find((i) => i.key === key);

  $quote.set(
    existing
      ? items.map((i) => (i.key === key ? { ...i, qty: clamp(i.qty + qty) } : i))
      : [...items, { ...item, key, qty: clamp(qty) }],
  );
}

export function setQuantity(key: string, qty: number) {
  $quote.set($quote.get().map((i) => (i.key === key ? { ...i, qty: clamp(qty) } : i)));
}

export function removeFromQuote(key: string) {
  $quote.set($quote.get().filter((i) => i.key !== key));
}

export const clearQuote = () => $quote.set([]);
export const openQuote = () => $quoteOpen.set(true);
export const closeQuote = () => $quoteOpen.set(false);
