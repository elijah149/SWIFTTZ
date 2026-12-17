import { db } from "@/lib/db";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/lib/db";

export type ImageValidationError = "type" | "size" | "read";

/** Validate an image before it is compressed and uploaded. */
export function validateImageFile(file: File): ImageValidationError | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number])) {
    return "type";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "size";
  }
  return null;
}

const MAX_DIMENSION = 1600;
const QUALITY = 0.82;

function loadBitmap(file: File): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === "function") {
    return createImageBitmap(file);
  }
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("read"));
    };
    image.src = url;
  });
}

/**
 * Resize + compress an image in the browser before upload.
 * Always re-encodes to WebP so stored files stay small and consistent.
 */
export async function compressImage(file: File): Promise<Blob> {
  const source = await loadBitmap(file);
  const width = "width" in source ? source.width : 0;
  const height = "height" in source ? source.height : 0;
  if (!width || !height) throw new Error("read");

  const scale = Math.min(1, MAX_DIMENSION / Math.max(width, height));
  const targetWidth = Math.max(1, Math.round(width * scale));
  const targetHeight = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("read");
  context.imageSmoothingQuality = "high";
  context.drawImage(source as CanvasImageSource, 0, 0, targetWidth, targetHeight);
  if ("close" in source && typeof source.close === "function") source.close();

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((result) => resolve(result), "image/webp", QUALITY);
  });
  if (!blob) throw new Error("read");
  return blob;
}

/** Public URL for an object path inside one of the content buckets. */
export function publicImageUrl(bucket: string, path: string): string {
  return db.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

function randomSuffix(): string {
  return Math.random().toString(36).slice(2, 8);
}

/**
 * Compress an image and upload it to a public content bucket.
 * Returns the object path (stored in Postgres) — never a signed URL.
 */
export async function uploadImage(bucket: string, file: File, ownerId: string): Promise<string> {
  const blob = await compressImage(file);
  const path = `${ownerId}/${Date.now()}-${randomSuffix()}.webp`;
  const { error } = await db.storage.from(bucket).upload(path, blob, {
    contentType: "image/webp",
    upsert: false,
    cacheControl: "31536000",
  });
  if (error) throw error;
  return path;
}

/** Remove one uploaded image. Missing objects are treated as already deleted. */
export async function deleteUploadedImage(bucket: string, path: string): Promise<void> {
  const { error } = await db.storage.from(bucket).remove([path]);
  if (error && !/not found/i.test(error.message)) throw error;
}

/** Best-effort cleanup of images that are no longer referenced by a row. */
export async function deleteUploadedImages(bucket: string, paths: string[]): Promise<void> {
  const unique = Array.from(new Set(paths.filter(Boolean)));
  if (unique.length === 0) return;
  const { error } = await db.storage.from(bucket).remove(unique);
  if (error && !/not found/i.test(error.message)) throw error;
}
