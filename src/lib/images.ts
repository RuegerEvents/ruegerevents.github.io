import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

type Src = ImageMetadata | undefined;

/** Cropped to exactly width × height, like Hugo's `Fill`. */
export async function fill(src: Src, width: number, height: number, quality = 80) {
  if (!src) return undefined;
  return getImage({ src, width, height, fit: 'cover', position: 'center', format: 'webp', quality });
}

/** Scaled down to fit inside width × height, like Hugo's `Fit`. */
export async function fitInside(src: Src, width: number, height: number, quality = 85) {
  if (!src) return undefined;
  const scale = Math.min(1, width / src.width, height / src.height);
  return getImage({ src, width: Math.round(src.width * scale), format: 'webp', quality });
}

/** Hero background (1920 × 800). */
export async function heroUrl(src: Src) {
  return (await fill(src, 1920, 800, 75))?.src;
}

/** A large background or photo, downscaled but not cropped. SVGs pass through. */
export async function backgroundUrl(src: Src, maxWidth = 1920) {
  if (!src) return undefined;
  if (src.format === 'svg') return src.src;
  return (await getImage({ src, width: Math.min(maxWidth, src.width), format: 'webp', quality: 80 })).src;
}
