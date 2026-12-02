/**
 * Image URL helpers.
 * Product data stores an Unsplash photo id (e.g. "1546435770-a3e426bf472b") or a
 * normal URL/path. Everything that renders an image goes through `imageUrl` /
 * `imageSrcset`, so moving to local assets or another CDN is a one-file change.
 */

export interface ImageOptions {
  width: number;
  /** Width / height. When set, the CDN crops to this aspect ratio. */
  ratio?: number;
  quality?: number;
}

const UNSPLASH_ID = /^\d{10,}-[0-9a-f]{6,}$/i;

export const isUnsplashId = (src: string) => UNSPLASH_ID.test(src);

export function imageUrl(src: string, { width, ratio, quality = 72 }: ImageOptions): string {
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
  if (!isUnsplashId(src)) return undefined;
  return widths.map((w) => `${imageUrl(src, { ...options, width: w })} ${w}w`).join(', ');
}
