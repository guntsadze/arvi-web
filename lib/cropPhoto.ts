const UPLOADED = /^(https?:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)/;

/** The widest file `next/image` asks for: `deviceSizes` in next.config.ts. */
const MAX_WIDTH = 2000;

/**
 * The address of the same photo with its middle cut out in this shape, like
 * `object-cover` does. Without it a photo taken upright is loaded whole, and
 * most of it is hidden. The shape must be at least as tall as the frame.
 */
export function cropPhoto(url: string, shape: `${number}:${number}`): string {
  return url.replace(UPLOADED, `$1c_lfill,ar_${shape},w_${MAX_WIDTH}/`);
}
