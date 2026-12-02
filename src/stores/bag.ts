/**
 * Shopping bag state, shared across React islands and persisted to localStorage.
 * Islands are isolated React roots; nanostores is the bridge between them.
 */
import { atom, computed } from 'nanostores';
import { persistentAtom } from '@nanostores/persistent';

export interface BagItem {
  /** `${productId}:${color}`: one line per product/colour combination. */
  key: string;
  productId: string;
  name: string;
  color: string;
  price: number;
  image: string;
  href: string;
  qty: number;
}

const MAX_QTY = 10;

export const $bag = persistentAtom<BagItem[]>('tytech:bag', [], {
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

export const $bagOpen = atom(false);

export const $bagCount = computed($bag, (items) => items.reduce((n, item) => n + item.qty, 0));

export const $bagSubtotal = computed($bag, (items) =>
  items.reduce((sum, item) => sum + item.qty * item.price, 0),
);

const clamp = (qty: number) => Math.max(1, Math.min(MAX_QTY, Math.round(qty)));

export function addToBag(item: Omit<BagItem, 'key' | 'qty'>, qty = 1) {
  const key = `${item.productId}:${item.color}`;
  const items = $bag.get();
  const existing = items.find((i) => i.key === key);

  $bag.set(
    existing
      ? items.map((i) => (i.key === key ? { ...i, qty: clamp(i.qty + qty) } : i))
      : [...items, { ...item, key, qty: clamp(qty) }],
  );
}

export function setQuantity(key: string, qty: number) {
  $bag.set($bag.get().map((i) => (i.key === key ? { ...i, qty: clamp(qty) } : i)));
}

export function removeFromBag(key: string) {
  $bag.set($bag.get().filter((i) => i.key !== key));
}

export const openBag = () => $bagOpen.set(true);
export const closeBag = () => $bagOpen.set(false);
