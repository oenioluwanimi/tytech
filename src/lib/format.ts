/** Join class names, skipping falsy values. */
export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

/** "1 year", "2 years". Keeps generated copy grammatical when policy numbers change. */
export const plural = (count: number, singular: string, pluralForm = `${singular}s`) =>
  `${count} ${count === 1 ? singular : pluralForm}`;

/** "Apple · iPhone" style label, skipping a missing brand. */
export const productLabel = (kind: string, brand?: string) => (brand ? `${brand} · ${kind}` : kind);
