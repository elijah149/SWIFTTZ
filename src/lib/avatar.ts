import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { validateImageFile, type ImageValidationError } from "@/lib/image-upload";

/** Profile pictures live in the public hub-images bucket under avatars/<user id>/. */
const BUCKET = "hub-images";
const SIZE = 400;
const EVENT = "swift-avatar-updated";

/** Centre-crop to a square and re-encode as a small WebP. */
async function squareWebp(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const sx = (bitmap.width - side) / 2;
  const sy = (bitmap.height - side) / 2;
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("read");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, sx, sy, side, side, 0, 0, SIZE, SIZE);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", 0.86),
  );
  if (!blob) throw new Error("read");
  return blob;
}

function pathFromUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const marker = `/object/public/${BUCKET}/`;
  const i = url.indexOf(marker);
  return i >= 0 ? decodeURIComponent(url.slice(i + marker.length)) : null;
}

export class AvatarError extends Error {
  constructor(public reason: ImageValidationError | "upload") {
    super(reason);
  }
}

/** Upload a new profile picture, save it on the profile and remove the old one. */
export async function uploadAvatar(
  userId: string,
  file: File,
  previousUrl: string | null,
): Promise<string> {
  const invalid = validateImageFile(file);
  if (invalid) throw new AvatarError(invalid);
  let blob: Blob;
  try {
    blob = await squareWebp(file);
  } catch {
    throw new AvatarError("read");
  }
  const path = `avatars/${userId}/${Date.now()}.webp`;
  const up = await db.storage.from(BUCKET).upload(path, blob, {
    contentType: "image/webp",
    upsert: false,
    cacheControl: "31536000",
  });
  if (up.error) throw new AvatarError("upload");
  const url = db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  const { error } = await db.from("profiles").update({ avatar_url: url }).eq("id", userId);
  if (error) {
    await db.storage.from(BUCKET).remove([path]);
    throw new AvatarError("upload");
  }
  const old = pathFromUrl(previousUrl);
  if (old && old.startsWith(`avatars/${userId}/`)) void db.storage.from(BUCKET).remove([old]);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: url }));
  return url;
}

/** Remove the profile picture. */
export async function removeAvatar(userId: string, previousUrl: string | null): Promise<void> {
  const { error } = await db.from("profiles").update({ avatar_url: null }).eq("id", userId);
  if (error) throw new AvatarError("upload");
  const old = pathFromUrl(previousUrl);
  if (old && old.startsWith(`avatars/${userId}/`)) void db.storage.from(BUCKET).remove([old]);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: null }));
}

/** The signed-in user's picture; updates as soon as it changes anywhere on the page. */
export function useMyAvatar(userId: string | undefined) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!userId) {
      setUrl(null);
      return;
    }
    let cancelled = false;
    void db
      .from("profiles")
      .select("avatar_url")
      .eq("id", userId)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) setUrl((data as { avatar_url: string | null } | null)?.avatar_url ?? null);
      });
    const onChange = (e: Event) => setUrl((e as CustomEvent<string | null>).detail);
    window.addEventListener(EVENT, onChange);
    return () => {
      cancelled = true;
      window.removeEventListener(EVENT, onChange);
    };
  }, [userId]);
  return url;
}
