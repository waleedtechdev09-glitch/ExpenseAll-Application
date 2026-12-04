"use client";

import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { MEDIA_BUCKET, MEDIA_FOLDERS, errorMessage, isVideoUrl, publicUrlFor, supabase, uploadMedia, type MediaFolder } from "@/lib/adminClient";
import { Button, PageHeader, Spinner, cardClass } from "@/components/admin/ui";

type FileRow = { name: string; path: string; url: string; size: number; created_at: string };

export default function AdminMedia() {
  const [folder, setFolder] = useState<MediaFolder>("uploads");
  const [files, setFiles] = useState<FileRow[] | null>(null);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const [version, setVersion] = useState(0);
  const load = () => setVersion((v) => v + 1);

  useEffect(() => {
    let cancelled = false;
    supabase.storage
      .from(MEDIA_BUCKET)
      .list(folder, { limit: 500, sortBy: { column: "created_at", order: "desc" } })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          toast.error(error.message);
          setFiles([]);
          return;
        }
        setFiles(
          (data ?? [])
            .filter((f) => f.id && f.name !== ".emptyFolderPlaceholder")
            .map((f) => {
              const path = `${folder}/${f.name}`;
              return { name: f.name, path, url: publicUrlFor(path), size: (f.metadata?.size as number) ?? 0, created_at: f.created_at ?? "" };
            })
        );
      });
    return () => {
      cancelled = true;
    };
  }, [folder, version]);

  const switchFolder = (f: MediaFolder) => {
    setFiles(null);
    setFolder(f);
  };

  const upload = async (list: FileList | null) => {
    if (!list?.length) return;
    setUploading(true);
    let ok = 0;
    for (const file of Array.from(list)) {
      try {
        await uploadMedia(file, folder, file.type.startsWith("video/") ? "video" : "image");
        ok++;
      } catch (err) {
        toast.error(`${file.name}: ${errorMessage(err)}`);
      }
    }
    if (ok) toast.success(`Uploaded ${ok} file${ok > 1 ? "s" : ""}`);
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
    load();
  };

  const remove = async (file: FileRow) => {
    if (!confirm(`Delete ${file.name}? Any page or post using this file will show it as broken.`)) return;
    const { error } = await supabase.storage.from(MEDIA_BUCKET).remove([file.path]);
    if (error) return toast.error(error.message);
    toast.success("Image deleted");
    load();
  };

  const copy = async (url: string) => {
    await navigator.clipboard.writeText(url);
    toast.success("Link copied");
  };

  return (
    <div className="max-w-6xl">
      <PageHeader
        title="Media Library"
        subtitle="Images and videos stored in Supabase Storage (bucket: media). Max 5 MB per image, 50 MB per video."
        actions={
          <>
            <Button disabled={uploading} onClick={() => inputRef.current?.click()}>
              {uploading ? "Uploading…" : "+ Upload files"}
            </Button>
            <input ref={inputRef} type="file" accept="image/*,video/*" multiple className="hidden" onChange={(e) => upload(e.target.files)} />
          </>
        }
      />

      <div className="mb-5 flex w-fit gap-1 rounded-lg border border-white/10 p-1">
        {MEDIA_FOLDERS.map((f) => (
          <button
            key={f}
            onClick={() => switchFolder(f)}
            className={`rounded-md px-3 py-1.5 text-sm capitalize ${folder === f ? "bg-cyan-500/20 text-cyan-300" : "text-slate-400 hover:text-white"}`}
          >
            {f}
          </button>
        ))}
      </div>

      {files === null ? (
        <Spinner />
      ) : files.length === 0 ? (
        <div className={`${cardClass} text-center text-slate-400`}>No files in this folder yet.</div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {files.map((file) => (
            <div key={file.path} className="overflow-hidden rounded-xl border border-white/10 bg-[#0E2347]">
              <div className="flex aspect-[4/3] items-center justify-center bg-[#081B3A]">
                {isVideoUrl(file.url) ? (
                  <video src={file.url} controls preload="metadata" className="h-full w-full object-contain" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={file.url} alt={file.name} loading="lazy" className="h-full w-full object-contain" />
                )}
              </div>
              <div className="p-3">
                <p className="truncate text-xs text-slate-300" title={file.name}>{file.name}</p>
                <p className="text-[11px] text-slate-500">{(file.size / 1024).toFixed(0)} KB</p>
                <div className="mt-2 flex gap-2">
                  <Button variant="secondary" className="flex-1 !px-2 !py-1 text-xs" onClick={() => copy(file.url)}>Copy link</Button>
                  <Button variant="danger" className="!px-2 !py-1 text-xs" onClick={() => remove(file)}>Delete</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
