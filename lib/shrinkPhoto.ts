/** Longer sides are made this long: enough for a photo over a whole screen. */
const MAX_SIDE = 2000;
const QUALITY = 0.9;

/** GIFs and WebPs may move, and a canvas would keep one frame of them. */
const STILL_PHOTOS = ["image/jpeg", "image/png", "image/heic", "image/heif"];

/**
 * Makes a large photo smaller before it is sent, so a phone's 5 MB photo goes
 * up in a moment. Any other file comes back as it was, and so does a photo the
 * browser can't read: the API limits the size of those itself.
 */
export async function shrinkPhoto(file: File): Promise<File> {
  if (!STILL_PHOTOS.includes(file.type)) return file;
  try {
    const photo = await createImageBitmap(file);
    const scale = MAX_SIDE / Math.max(photo.width, photo.height);
    const smaller = scale < 1 ? await draw(photo, scale, file) : file;
    photo.close();
    return smaller.size < file.size ? smaller : file;
  } catch {
    return file;
  }
}

async function draw(photo: ImageBitmap, scale: number, file: File) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(photo.width * scale);
  canvas.height = Math.round(photo.height * scale);
  const context = canvas.getContext("2d");
  if (!context) return file;
  context.imageSmoothingQuality = "high";
  context.drawImage(photo, 0, 0, canvas.width, canvas.height);

  // A PNG may be see-through, which a JPEG can't be.
  const type = file.type === "image/png" ? "image/webp" : "image/jpeg";
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, type, QUALITY),
  );
  if (!blob) return file;
  const name = file.name.replace(/\.[^.]+$/, "");
  return new File([blob], `${name}.${blob.type.split("/")[1]}`, {
    type: blob.type,
  });
}
