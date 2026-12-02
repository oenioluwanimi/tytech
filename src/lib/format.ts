import { site } from '@/config/site';

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: site.currency,
  maximumFractionDigits: 0,
});

export const formatPrice = (amount: number) => currencyFormatter.format(amount);

/** Join class names, skipping falsy values. */
export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');
