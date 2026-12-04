"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { errorMessage, revalidateSite, supabase, uploadImage } from "@/lib/adminClient";
import { slugify, type BlogPost } from "@/lib/blogTypes";
import Markdown from "@/components/blog/Markdown";
import ImageField from "@/components/admin/ImageField";
import { Button, PageHeader, Spinner, cardClass, inputClass, labelClass } from "@/components/admin/ui";

type Draft = Omit<BlogPost, "id" | "created_at" | "updated_at">;

const EMPTY: Draft = {
  slug: "",
  title: "",
  excerpt: "",
  content: "",
  cover_image: "",
  author: "ExpenseAll Team",
  tags: [],
  featured: false,
  published: false,
  published_at: null,
  seo_title: "",
  seo_description: "",
};

/** yyyy-mm-dd for <input type="date"> */
const toDateInput = (iso: string | null) => (iso ? iso.slice(0, 10) : "");

export default function BlogEditor({ postId }: { postId?: string }) {
  const router = useRouter();
  const [post, setPost] = useState<Draft>(EMPTY);
  const [tagsText, setTagsText] = useState("");
  const [slugTouched, setSlugTouched] = useState(Boolean(postId));
  const [loading, setLoading] = useState(Boolean(postId));
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [uploadingInline, setUploadingInline] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inlineFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!postId) return;
    (async () => {
      const { data, error } = await supabase.from("blog_posts").select("*").eq("id", postId).maybeSingle();
      if (error || !data) {
        toast.error(error?.message ?? "Post not found");
        router.replace("/admin/blogs");
        return;
      }
      const row = data as BlogPost;
      setPost({
        ...EMPTY,
        ...row,
        cover_image: row.cover_image ?? "",
        seo_title: row.seo_title ?? "",
        seo_description: row.seo_description ?? "",
      });
      setTagsText(row.tags.join(", "));
      setLoading(false);
    })();
  }, [postId, router]);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setPost((p) => ({ ...p, [key]: value }));

  const onTitle = (title: string) =>
    setPost((p) => ({ ...p, title, slug: slugTouched ? p.slug : slugify(title) }));

  // ----- Markdown toolbar -----
  const insert = (before: string, after = "", placeholder = "") => {
    const el = textareaRef.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    const selected = value.slice(s, e) || placeholder;
    const next = value.slice(0, s) + before + selected + after + value.slice(e);
    set("content", next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s + before.length, s + before.length + selected.length);
    });
  };

  const insertImage = async (file?: File) => {
    if (!file) return;
    setUploadingInline(true);
    try {
      const url = await uploadImage(file, "blog");
      insert(`\n![${file.name.replace(/\.[^.]+$/, "")}](${url})\n`);
      toast.success("Image inserted");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setUploadingInline(false);
      if (inlineFileRef.current) inlineFileRef.current.value = "";
    }
  };

  // ----- Save / delete -----
  const save = async (publish?: boolean) => {
    const slug = slugify(post.slug || post.title);
    if (!post.title.trim()) return toast.error("Title is required");
    if (!slug) return toast.error("Slug is required");

    const published = publish ?? post.published;
    const payload = {
      ...post,
      slug,
      tags: tagsText.split(",").map((t) => t.trim()).filter(Boolean),
      cover_image: post.cover_image || null,
      seo_title: post.seo_title || null,
      seo_description: post.seo_description || null,
      published,
      published_at: published ? post.published_at ?? new Date().toISOString() : post.published_at,
    };

    setSaving(true);
    try {
      if (postId) {
        const { error } = await supabase.from("blog_posts").update(payload).eq("id", postId);
        if (error) throw error;
        setPost((p) => ({ ...p, slug, published, published_at: payload.published_at }));
      } else {
        const { data, error } = await supabase.from("blog_posts").insert(payload).select("id").single();
        if (error) throw error;
        router.replace(`/admin/blogs/${data.id}`);
      }
      await revalidateSite();
      toast.success(published ? "Post saved & published" : "Draft saved");
    } catch (err) {
      const msg = errorMessage(err);
      toast.error(msg.includes("duplicate key") ? "Another post already uses this slug." : msg);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!postId || !confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", postId);
    if (error) return toast.error(error.message);
    await revalidateSite();
    toast.success("Post deleted");
    router.replace("/admin/blogs");
  };

  if (loading) return <Spinner />;

  return (
    <div className="max-w-6xl">
      <PageHeader
        title={postId ? "Edit post" : "New post"}
        subtitle={post.published ? `Live at /blog/${post.slug}` : "Draft: not visible on the website"}
        actions={
          <>
            <Link href="/admin/blogs"><Button variant="ghost">← All posts</Button></Link>
            {postId && post.published && (
              <a href={`/blog/${post.slug}`} target="_blank"><Button variant="secondary">View ↗</Button></a>
            )}
            {post.published ? (
              <Button variant="secondary" disabled={saving} onClick={() => save(false)}>Unpublish</Button>
            ) : (
              <Button variant="secondary" disabled={saving} onClick={() => save(false)}>Save draft</Button>
            )}
            <Button disabled={saving} onClick={() => save(true)}>
              {saving ? "Saving…" : post.published ? "Update" : "Publish"}
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div className={cardClass}>
            <label className={labelClass}>Title</label>
            <input className={`${inputClass} !text-lg`} value={post.title} onChange={(e) => onTitle(e.target.value)} placeholder="How to create a monthly budget" />

            <label className={`${labelClass} mt-4`}>Slug (URL)</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">/blog/</span>
              <input
                className={inputClass}
                value={post.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value);
                }}
                onBlur={() => set("slug", slugify(post.slug))}
              />
            </div>

            <label className={`${labelClass} mt-4`}>Excerpt (shown on blog cards)</label>
            <textarea className={inputClass} rows={3} value={post.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
          </div>

          <div className={cardClass}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1 rounded-lg border border-white/10 p-1">
                {(["write", "preview"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`rounded-md px-3 py-1 text-sm capitalize ${tab === t ? "bg-cyan-500/20 text-cyan-300" : "text-slate-400 hover:text-white"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {tab === "write" && (
                <div className="flex flex-wrap gap-1">
                  <Button variant="ghost" className="!px-2 !py-1" onClick={() => insert("\n## ", "", "Heading")}>H2</Button>
                  <Button variant="ghost" className="!px-2 !py-1" onClick={() => insert("\n### ", "", "Heading")}>H3</Button>
                  <Button variant="ghost" className="!px-2 !py-1 font-bold" onClick={() => insert("**", "**", "bold")}>B</Button>
                  <Button variant="ghost" className="!px-2 !py-1 italic" onClick={() => insert("_", "_", "italic")}>I</Button>
                  <Button variant="ghost" className="!px-2 !py-1" onClick={() => insert("[", "](https://)", "link text")}>Link</Button>
                  <Button variant="ghost" className="!px-2 !py-1" onClick={() => insert("\n- ", "", "List item")}>List</Button>
                  <Button variant="ghost" className="!px-2 !py-1" onClick={() => insert("\n> ", "", "Quote")}>Quote</Button>
                  <Button variant="secondary" className="!px-2 !py-1" disabled={uploadingInline} onClick={() => inlineFileRef.current?.click()}>
                    {uploadingInline ? "Uploading…" : "Image"}
                  </Button>
                  <input ref={inlineFileRef} type="file" accept="image/*" className="hidden" onChange={(e) => insertImage(e.target.files?.[0])} />
                </div>
              )}
            </div>

            {tab === "write" ? (
              <>
                <textarea
                  ref={textareaRef}
                  className={`${inputClass} min-h-[480px] font-mono leading-relaxed`}
                  value={post.content}
                  onChange={(e) => set("content", e.target.value)}
                  placeholder={"Write your article in Markdown…\n\n## A heading\n\nSome **bold** text and a [link](https://example.com)."}
                />
                <p className="mt-2 text-xs text-slate-500">
                  Markdown supported: ## headings, **bold**, _italic_, lists, links, tables and images.
                </p>
              </>
            ) : (
              <div className="min-h-[480px] rounded-xl bg-[#081B3A] p-6">
                {post.content.trim() ? <Markdown>{post.content}</Markdown> : <p className="text-slate-500">Nothing to preview yet.</p>}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          <div className={cardClass}>
            <label className={labelClass}>Cover image</label>
            <ImageField folder="blog" value={post.cover_image ?? ""} onChange={(url) => set("cover_image", url)} />
          </div>

          <div className={`${cardClass} flex flex-col gap-4`}>
            <label className="flex items-center gap-3 text-sm text-white">
              <input type="checkbox" className="h-4 w-4 accent-cyan-400" checked={post.featured} onChange={(e) => set("featured", e.target.checked)} />
              Featured (shown at the top of /blog)
            </label>
            <div>
              <label className={labelClass}>Publish date</label>
              <input
                type="date"
                className={inputClass}
                value={toDateInput(post.published_at)}
                onChange={(e) => set("published_at", e.target.value ? new Date(e.target.value).toISOString() : null)}
              />
            </div>
            <div>
              <label className={labelClass}>Author</label>
              <input className={inputClass} value={post.author} onChange={(e) => set("author", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Tags (comma separated)</label>
              <input className={inputClass} value={tagsText} onChange={(e) => setTagsText(e.target.value)} placeholder="Budgeting, Saving" />
            </div>
          </div>

          <div className={`${cardClass} flex flex-col gap-4`}>
            <p className="text-sm font-semibold text-white">SEO (optional)</p>
            <div>
              <label className={labelClass}>SEO title</label>
              <input className={inputClass} value={post.seo_title ?? ""} onChange={(e) => set("seo_title", e.target.value)} placeholder={post.title} />
            </div>
            <div>
              <label className={labelClass}>Meta description</label>
              <textarea className={inputClass} rows={3} value={post.seo_description ?? ""} onChange={(e) => set("seo_description", e.target.value)} placeholder={post.excerpt} />
            </div>
          </div>

          {postId && (
            <Button variant="danger" onClick={remove}>Delete post</Button>
          )}
        </div>
      </div>
    </div>
  );
}
