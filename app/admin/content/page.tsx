"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/adminClient";
import { getContentPages } from "@/lib/contentRegistry";
import { formatPostDate } from "@/lib/blogTypes";
import { PageHeader, cardClass } from "@/components/admin/ui";

const PAGES = getContentPages();

export default function AdminContentList() {
  const [updated, setUpdated] = useState<Record<string, string>>({});

  useEffect(() => {
    supabase
      .from("site_content")
      .select("key, updated_at")
      .then(({ data }) => setUpdated(Object.fromEntries((data ?? []).map((r) => [r.key, r.updated_at]))));
  }, []);

  return (
    <div className="max-w-5xl">
      <PageHeader
        title="Site Content"
        subtitle="Edit the text, links and images on every page. The design stays the same; only the content changes."
      />
      <p className="mb-8 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-sm text-slate-300">
        Formatting tip: wrap words in <code className="text-cyan-300">*asterisks*</code> to show them in the
        site&apos;s highlight colour, and <code className="text-cyan-300">**double asterisks**</code> for bold white text.
      </p>

      {PAGES.map((page) => (
        <div key={page.id} className="mb-10">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">{page.title}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {page.sections.map(({ key, label, description }) => (
              <Link key={key} href={`/admin/content/${encodeURIComponent(key)}`} className={`${cardClass} transition hover:border-cyan-400/40`}>
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold text-white">{label}</p>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${updated[key] ? "bg-cyan-500/15 text-cyan-300" : "bg-white/5 text-slate-400"}`}>
                    {updated[key] ? "Customised" : "Default"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{description}</p>
                {updated[key] && <p className="mt-3 text-xs text-slate-500">Last saved {formatPostDate(updated[key])}</p>}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
