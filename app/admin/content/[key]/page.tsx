"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "react-toastify";
import { errorMessage, revalidateSite, supabase } from "@/lib/adminClient";
import { CONTENT_SECTIONS, type ContentKey } from "@/lib/contentRegistry";
import { deepMerge, toJsonSafe } from "@/lib/deepMerge";
import ContentForm, { type Json } from "@/components/admin/ContentForm";
import { Button, PageHeader, Spinner } from "@/components/admin/ui";

export default function AdminContentEditor() {
  const params = useParams<{ key: string }>();
  const key = decodeURIComponent(params.key) as ContentKey;
  const section = CONTENT_SECTIONS[key];
  const defaults = useMemo(() => (section ? (toJsonSafe(section.defaults) as Json) : null), [section]);

  const [value, setValue] = useState<Json | null>(null);
  const [isCustom, setIsCustom] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!defaults) return;
    supabase
      .from("site_content")
      .select("data")
      .eq("key", key)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) toast.error(error.message);
        setIsCustom(Boolean(data));
        setValue(toJsonSafe(deepMerge(defaults, data?.data)) as Json);
      });
  }, [key, defaults]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (!section || !defaults) {
    return (
      <div>
        <p className="text-slate-300">Unknown section.</p>
        <Link href="/admin/content" className="text-cyan-400">← Back</Link>
      </div>
    );
  }

  const save = async () => {
    setSaving(true);
    try {
      const { error } = await supabase.from("site_content").upsert({ key, data: value });
      if (error) throw error;
      await revalidateSite();
      setIsCustom(true);
      setDirty(false);
      toast.success("Saved. The website is updated.");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    if (!confirm("Reset this section to the original website content? Your saved changes will be removed.")) return;
    const { error } = await supabase.from("site_content").delete().eq("key", key);
    if (error) return toast.error(error.message);
    await revalidateSite();
    setValue(defaults);
    setIsCustom(false);
    setDirty(false);
    toast.success("Reset to default content");
  };

  return (
    <div className="max-w-4xl pb-24">
      <PageHeader
        title={section.label}
        subtitle={section.description}
        actions={<Link href="/admin/content"><Button variant="ghost">← All sections</Button></Link>}
      />

      {value === null ? (
        <Spinner />
      ) : (
        <ContentForm
          value={value}
          defaults={defaults}
          onChange={(v) => {
            setValue(v);
            setDirty(true);
          }}
        />
      )}

      {/* Sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#061530]/95 px-4 py-3 backdrop-blur lg:left-64">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
          <span className="text-sm text-slate-400">
            {dirty ? "You have unsaved changes" : isCustom ? "Showing your saved content" : "Showing default content"}
          </span>
          <div className="flex gap-2">
            {isCustom && <Button variant="danger" onClick={reset}>Reset to default</Button>}
            <Button disabled={saving || !dirty} onClick={save}>{saving ? "Saving…" : "Save changes"}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
