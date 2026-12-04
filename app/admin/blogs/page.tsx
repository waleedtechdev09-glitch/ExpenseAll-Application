"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { errorMessage, revalidateSite, supabase } from "@/lib/adminClient";
import { formatPostDate, type BlogPost } from "@/lib/blogTypes";
import { Button, PageHeader, Spinner, cardClass } from "@/components/admin/ui";

type Row = Pick<BlogPost, "id" | "slug" | "title" | "published" | "featured" | "published_at" | "updated_at" | "cover_image">;

export default function AdminBlogList() {
  const [posts, setPosts] = useState<Row[] | null>(null);
  const [filter, setFilter] = useState<"all" | "published" | "drafts">("all");
  const [query, setQuery] = useState("");

  const [version, setVersion] = useState(0);
  const load = () => setVersion((v) => v + 1);

  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("id, slug, title, published, featured, published_at, updated_at, cover_image")
      .order("updated_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) toast.error(error.message);
        setPosts((data as Row[]) ?? []);
      });
  }, [version]);

  const togglePublished = async (post: Row) => {
    const published = !post.published;
    const { error } = await supabase
      .from("blog_posts")
      .update({ published, published_at: published ? post.published_at ?? new Date().toISOString() : post.published_at })
      .eq("id", post.id);
    if (error) return toast.error(error.message);
    toast.success(published ? "Published" : "Moved to drafts");
    await revalidateSite();
    load();
  };

  const remove = async (post: Row) => {
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    try {
      const { error } = await supabase.from("blog_posts").delete().eq("id", post.id);
      if (error) throw error;
      toast.success("Post deleted");
      await revalidateSite();
      load();
    } catch (err) {
      toast.error(errorMessage(err));
    }
  };

  const visible = (posts ?? []).filter(
    (p) =>
      (filter === "all" || (filter === "published" ? p.published : !p.published)) &&
      p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-6xl">
      <PageHeader
        title="Blog Posts"
        subtitle="Create, edit, publish or remove articles shown on /blog."
        actions={
          <Link href="/admin/blogs/new">
            <Button>+ New post</Button>
          </Link>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex gap-1 rounded-lg border border-white/10 p-1">
          {(["all", "published", "drafts"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1.5 text-sm capitalize ${filter === f ? "bg-cyan-500/20 text-cyan-300" : "text-slate-400 hover:text-white"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <input
          placeholder="Search by title…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg border border-white/15 bg-[#0B1F40] px-3 py-2 text-sm text-white sm:max-w-xs"
        />
      </div>

      {posts === null ? (
        <Spinner />
      ) : visible.length === 0 ? (
        <div className={`${cardClass} text-center text-slate-400`}>
          {posts.length === 0 ? "No posts yet. Write your first one!" : "No posts match this filter."}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map((post) => (
            <div key={post.id} className={`${cardClass} flex flex-col gap-4 !p-4 md:flex-row md:items-center`}>
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-[#081B3A]">
                {post.cover_image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.cover_image} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/admin/blogs/${post.id}`} className="truncate font-semibold text-white hover:text-cyan-300">
                    {post.title}
                  </Link>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${post.published ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
                    {post.published ? "Published" : "Draft"}
                  </span>
                  {post.featured && <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[11px] font-semibold text-cyan-300">Featured</span>}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  /blog/{post.slug} · {post.published ? `Published ${formatPostDate(post.published_at)}` : `Updated ${formatPostDate(post.updated_at)}`}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/admin/blogs/${post.id}`}><Button variant="secondary">Edit</Button></Link>
                {post.published && (
                  <a href={`/blog/${post.slug}`} target="_blank"><Button variant="ghost">View ↗</Button></a>
                )}
                <Button variant="secondary" onClick={() => togglePublished(post)}>
                  {post.published ? "Unpublish" : "Publish"}
                </Button>
                <Button variant="danger" onClick={() => remove(post)}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
