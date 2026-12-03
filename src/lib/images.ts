/**
 * Image URL helpers.
 * Product data stores one of:
 *  - a local render base path ("/images/products/iphone-18-pro"), pre-built by
 *    the image pipeline as <base>-{400,800,1200,1600}.webp plus <base>-og.jpg
 *  - a local category tile base path ("/images/categories/phones"), built as
 *    <base>-{420,840,1200}.webp plus <base>-og.jpg
 *  - a local photo base path ("/images/photos/digital-piano-88"), built as
 *    <base>-{640,1280,1920}.webp plus <base>-og.jpg
 *  - an Unsplash photo id (instrument photography), resized by Unsplash's CDN
 *  - any other URL or path, used as-is
 * Everything that renders an image goes through `imageUrl` / `imageSrcset`.
 */

export interface ImageOptions {
  width: number;
  /** Width / height. Unsplash crops to it; ~1.9 on a local image returns the social card. */
  ratio?: number;
  quality?: number;
}

const UNSPLASH_ID = /^\d{10,}-[0-9a-f]{6,}$/i;
const LOCAL_SETS: Record<string, readonly number[]> = {
  '/images/products/': [400, 800, 1200, 1600],
  '/images/categories/': [420, 840, 1200],
  '/images/photos/': [640, 1280, 1920],
};
const OG_RATIO = 1200 / 630;

export const isUnsplashId = (src: string) => UNSPLASH_ID.test(src);

const localWidths = (src: string) =>
  Object.entries(LOCAL_SETS).find(([prefix]) => src.startsWith(prefix))?.[1];

/** Transparent product cut-outs: shown whole (contain) on a neutral surface, never cropped. */
export const isProductRender = (src: string) => src.startsWith('/images/products/');

export function imageUrl(src: string, { width, ratio, quality = 72 }: ImageOptions): string {
  const local = localWidths(src);
  if (local) {
    if (ratio && Math.abs(ratio - OG_RATIO) < 0.05) return `${src}-og.jpg`;
    const best = local.find((w) => w >= width) ?? local[local.length - 1];
    return `${src}-${best}.webp`;
  }

  if (!isUnsplashId(src)) return src;

  const params = new URLSearchParams({
    w: String(Math.round(width)),
    q: String(quality),
    auto: 'format',
    fit: 'crop',
  });
  if (ratio) params.set('h', String(Math.round(width / ratio)));

  return `https://images.unsplash.com/photo-${src}?${params.toString()}`;
}

export const DEFAULT_WIDTHS = [480, 768, 1080, 1440, 1920] as const;

export function imageSrcset(
  src: string,
  widths: readonly number[] = DEFAULT_WIDTHS,
  options: Omit<ImageOptions, 'width'> = {},
): string | undefined {
  const local = localWidths(src);
  if (local) return local.map((w) => `${src}-${w}.webp ${w}w`).join(', ');
  if (!isUnsplashId(src)) return undefined;
  return widths.map((w) => `${imageUrl(src, { ...options, width: w })} ${w}w`).join(', ');
}
