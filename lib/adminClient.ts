"use client";

import { supabase } from "@/lib/supabase";

export { supabase };

export const MEDIA_BUCKET = "media";
export const MEDIA_FOLDERS = ["blog", "content", "videos", "uploads"] as const;
export type MediaFolder = (typeof MEDIA_FOLDERS)[number];

export type MediaKind = "image" | "video";

const MAX_BYTES: Record<MediaKind, number> = {
  image: 5 * 1024 * 1024,
  // Supabase's default per-file limit on the free plan is 50 MB.
  video: 50 * 1024 * 1024,
};

export const isVideoUrl = (url: string) => /\.(mp4|webm|mov|m4v|ogg)(\?|#|$)/i.test(url);

/** Upload an image to Supabase Storage and return its public URL. */
export function uploadImage(file: File, folder: MediaFolder = "uploads"): Promise<string> {
  return uploadMedia(file, folder, "image");
}

/** Upload an image or video to Supabase Storage and return its public URL. */
export async function uploadMedia(file: File, folder: MediaFolder = "uploads", kind: MediaKind = "image"): Promise<string> {
  if (!file.type.startsWith(`${kind}/`)) throw new Error(`Please choose ${kind === "image" ? "an image" : "a video"} file.`);
  const max = MAX_BYTES[kind];
  if (file.size > max) throw new Error(`${kind === "image" ? "Image" : "Video"} must be ${max / 1024 / 1024} MB or smaller.`);

  const ext = file.name.includes(".") ? file.name.split(".").pop()!.toLowerCase() : kind === "image" ? "png" : "mp4";
  const base = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50) || kind;
  const path = `${folder}/${Date.now()}-${base}.${ext}`;

  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, file, { cacheControl: "31536000", upsert: false, contentType: file.type });
  if (error) throw new Error(error.message);

  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

export function publicUrlFor(path: string) {
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Ask the server to refresh cached public pages after a change. */
export async function revalidateSite() {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) return;
  await fetch("/api/revalidate", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => undefined);
}

export const errorMessage = (err: unknown) =>
  err instanceof Error ? err.message : typeof err === "object" && err && "message" in err
    ? String((err as { message: unknown }).message)
    : "Something went wrong.";
