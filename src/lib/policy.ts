/**
 * Customer-facing policy wording, derived from site.commerce. Every page uses
 * these, so warranty, returns and delivery copy can never disagree.
 */
import { site } from '@/config/site';
import { plural } from './format';

const { warrantyYears, returnDays, delivery } = site.commerce;

export const policy = {
  delivery,
  /** "1-Year Warranty": headline form. */
  warrantyTitle: `${warrantyYears}-Year Warranty`,
  /** "1-year warranty": in-sentence form. */
  warrantyPhrase: `${warrantyYears}-year warranty`,
  /** "1 year": short value form. */
  warrantyShort: plural(warrantyYears, 'year'),
  returnsTitle: `${returnDays}-Day Returns`,
  returnsPhrase: `${returnDays}-day returns`,
  returnsShort: plural(returnDays, 'day'),
} as const;
