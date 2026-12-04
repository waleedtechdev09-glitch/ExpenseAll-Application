"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/adminClient";
import { CONTENT_SECTIONS } from "@/lib/contentRegistry";
import { PageHeader, cardClass } from "@/components/admin/ui";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ published: 0, drafts: 0, sections: 0 });

  useEffect(() => {
    (async () => {
      const [pub, drafts, content] = await Promise.all([
        supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("published", true),
        supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("published", false),
        supabase.from("site_content").select("key", { count: "exact", head: true }),
      ]);
      setStats({ published: pub.count ?? 0, drafts: drafts.count ?? 0, sections: content.count ?? 0 });
    })();
  }, []);

  const tiles = [
    { label: "Published posts", value: stats.published, href: "/admin/blogs" },
    { label: "Draft posts", value: stats.drafts, href: "/admin/blogs" },
    {
      label: "Customised sections",
      value: `${stats.sections} / ${Object.keys(CONTENT_SECTIONS).length}`,
      href: "/admin/content",
    },
  ];

  const actions = [
    { title: "Write a blog post", text: "Create an article with a cover image and Markdown content.", href: "/admin/blogs/new" },
    { title: "Edit site content", text: "Change headlines, FAQs, feature cards, store links and images.", href: "/admin/content" },
    { title: "Manage images", text: "Upload, copy links to or delete images in Supabase Storage.", href: "/admin/media" },
  ];

  return (
    <div className="max-w-5xl">
      <PageHeader title="Dashboard" subtitle="Manage your blog, website content and images." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className={`${cardClass} transition hover:border-cyan-400/40`}>
            <p className="text-sm text-slate-400">{t.label}</p>
            <p className="mt-2 text-3xl font-bold text-white">{t.value}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-white">Quick actions</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {actions.map((a) => (
          <Link key={a.href} href={a.href} className={`${cardClass} transition hover:border-cyan-400/40`}>
            <p className="font-semibold text-cyan-300">{a.title} →</p>
            <p className="mt-2 text-sm text-slate-400">{a.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
