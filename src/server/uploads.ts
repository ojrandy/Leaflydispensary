import { randomBytes } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { imageExtension, MAX_IMAGE_BYTES, uploadName } from "@/lib/admin";

export class UploadError extends Error {}

const directory = () => path.resolve(/* turbopackIgnore: true */ process.env.UPLOAD_DIR || "./uploads");

/** Saves an uploaded image under a random name and returns that name. */
export async function saveImage(file: File, folder = "") {
  if (file.size > MAX_IMAGE_BYTES) throw new UploadError("Image must be 4 MB or smaller.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const extension = imageExtension(bytes);
  if (!extension) throw new UploadError("Upload a JPG, PNG or WebP image.");

  const name = `${randomBytes(16).toString("hex")}.${extension}`;
  const target = path.join(/* turbopackIgnore: true */ directory(), folder);
  await mkdir(target, { recursive: true });
  await writeFile(path.join(/* turbopackIgnore: true */ target, name), bytes);
  return name;
}

export async function readImage(name: string, folder = "") {
  if (!uploadName.test(name)) return null;
  return readFile(path.join(/* turbopackIgnore: true */ directory(), folder, name)).catch(() => null);
}

export async function removeImage(name: string, folder = "") {
  if (!uploadName.test(name)) return;
  await unlink(path.join(/* turbopackIgnore: true */ directory(), folder, name)).catch(() => {});
}
