import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

// Pixel size of an image in /public, so pages can reserve its space before it loads.
// Returns null for remote or missing files.
export function publicImageSize(src: string) {
  if (!src.startsWith("/")) return null;

  try {
    const file = fs.readFileSync(path.join(process.cwd(), "public", src));
    const { width, height } = imageSize(file);
    return width && height ? { width, height } : null;
  } catch {
    return null;
  }
}
