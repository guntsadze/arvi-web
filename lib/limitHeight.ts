const UPLOADED = /^(https?:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)/;

/**
 * The address of the same photo, at most `height` pixels high. `sizes` only
 * tells how wide a photo is shown, so one taken upright came many times larger
 * than its frame. For photos shown whole; one that fills its frame needs its
 * width.
 */
export function limitHeight(url: string, height: number): string {
  return url.replace(UPLOADED, `$1c_limit,h_${height}/`);
}
