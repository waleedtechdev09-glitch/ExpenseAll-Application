"use client";

import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import { errorMessage, uploadMedia, type MediaFolder, type MediaKind } from "@/lib/adminClient";
import { Button, inputClass } from "@/components/admin/ui";

/** URL input + upload button. Uploaded files go to Supabase Storage (bucket "media"). */
export default function ImageField({
  value,
  onChange,
  folder = "content",
  kind = "image",
}: {
  value: string;
  onChange: (url: string) => void;
  folder?: MediaFolder;
  kind?: MediaKind;
}) {
  const isVideo = kind === "video";
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      onChange(await uploadMedia(file, folder, kind));
      toast.success(isVideo ? "Video uploaded" : "Image uploaded");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className={`flex ${isVideo ? "h-28 w-44" : "h-20 w-28"} shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#081B3A]`}>
        {value && isVideo ? (
          <video src={value} controls preload="metadata" className="h-full w-full object-contain" />
        ) : value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-full w-full object-contain" />
        ) : (
          <span className="text-[11px] text-slate-500">{isVideo ? "No video" : "No image"}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <input
          className={inputClass}
          value={value}
          placeholder="https://… or /assets/…"
          onChange={(e) => onChange(e.target.value)}
        />
        <div className="flex gap-2">
          <Button variant="secondary" disabled={uploading} onClick={() => fileRef.current?.click()}>
            {uploading ? "Uploading…" : isVideo ? "Upload video" : "Upload image"}
          </Button>
          {value && (
            <Button variant="ghost" onClick={() => onChange("")}>
              Clear
            </Button>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept={isVideo ? "video/*" : "image/*"}
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
    </div>
  );
}
