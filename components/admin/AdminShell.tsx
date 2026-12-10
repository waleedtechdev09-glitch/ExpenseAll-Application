"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/adminClient";
import { getContentPages } from "@/lib/contentRegistry";
import { Button, Spinner } from "@/components/admin/ui";

type Status = "loading" | "signed-out" | "not-admin" | "ready";

const NAV_TOP = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/blogs", label: "Blog Posts" },
];

const NAV_BOTTOM = [{ href: "/admin/media", label: "Media Library" }];

const navItemClass = (active: boolean) =>
  `cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition ${
    active ? "bg-cyan-500/15 text-cyan-300" : "text-slate-300 hover:bg-white/5 hover:text-white"
  }`;

/**
 * Site Content in the sidebar: each page of the website is a collapsible group,
 * and its sections are listed underneath so one can be opened directly.
 */
function SiteContentNav({ pathname, onNavigate }: { pathname: string | null; onNavigate: () => void }) {
  const pages = useMemo(() => getContentPages(), []);
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  const prefix = "/admin/content/";
  const currentKey = pathname?.startsWith(prefix) ? decodeURIComponent(pathname.slice(prefix.length)) : null;

  return (
    <div className="flex flex-col gap-0.5">
      <Link
        href="/admin/content"
        onClick={onNavigate}
        className={navItemClass(pathname === "/admin/content")}
      >
        Site Content
      </Link>
      <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-white/10 pl-2">
        {pages.map((page) => {
          const containsCurrent = page.sections.some((s) => s.key === currentKey);
          const open = toggled[page.id] ?? containsCurrent;
          return (
            <div key={page.id}>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setToggled((t) => ({ ...t, [page.id]: !open }))}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-left text-sm font-semibold transition ${
                  containsCurrent ? "text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="truncate">{page.title}</span>
                <span className="flex shrink-0 items-center gap-2 text-[11px] font-normal text-slate-500">
                  {page.sections.length}
                  <span aria-hidden className="text-sm leading-none">{open ? "−" : "+"}</span>
                </span>
              </button>
              {open && (
                <div className="ml-2 mt-0.5 flex flex-col gap-0.5 border-l border-white/10 pl-2">
                  {page.sections.map((section) => {
                    const active = currentKey === section.key;
                    return (
                      <Link
                        key={section.key}
                        href={`/admin/content/${encodeURIComponent(section.key)}`}
                        onClick={onNavigate}
                        title={section.description}
                        className={`cursor-pointer truncate rounded-md px-3 py-1.5 text-[13px] transition ${
                          active ? "bg-cyan-500/15 font-semibold text-cyan-300" : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {section.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLogin = pathname === "/admin/login";
  const [status, setStatus] = useState<Status>("loading");
  const [email, setEmail] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const check = async (session: Session | null) => {
      if (!session) {
        if (!cancelled) setStatus("signed-out");
        return;
      }
      const { data } = await supabase.rpc("is_admin");
      if (cancelled) return;
      setEmail(session.user.email ?? "");
      setStatus(data === true ? "ready" : "not-admin");
    };

    supabase.auth.getSession().then(({ data }) => check(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      check(session);
    });
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (status === "signed-out" && !isLogin) router.replace("/admin/login");
    if (status === "ready" && isLogin) router.replace("/admin");
  }, [status, isLogin, router]);

  const signOut = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  };

  const shellBg = "min-h-screen bg-[#081B3A] text-slate-100";

  if (isLogin) return <div className={shellBg}>{children}</div>;

  if (status !== "ready") {
    return (
      <div className={`${shellBg} flex items-center justify-center p-6`}>
        {status === "not-admin" ? (
          <div className="max-w-md rounded-2xl border border-white/10 bg-[#0E2347] p-8 text-center">
            <h1 className="text-xl font-bold text-white">No admin access</h1>
            <p className="mt-2 text-sm text-slate-400">
              {email} is signed in but is not listed in the <code>admins</code> table.
              Ask the site owner to add you (see <code>supabase/schema.sql</code>).
            </p>
            <Button className="mt-6" variant="secondary" onClick={signOut}>
              Sign out
            </Button>
          </div>
        ) : (
          <Spinner label="Checking your session…" />
        )}
      </div>
    );
  }

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname?.startsWith(href);

  return (
    <div className={shellBg}>
      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 lg:hidden">
        <span className="font-bold text-white">ExpenseAll Admin</span>
        <Button variant="secondary" onClick={() => setMenuOpen((o) => !o)}>
          {menuOpen ? "Close" : "Menu"}
        </Button>
      </div>

      <aside
        className={`${menuOpen ? "block" : "hidden"} border-b border-white/10 bg-[#061530] lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:overflow-hidden lg:border-b-0 lg:border-r`}
      >
        <Link href="/admin" className="hidden shrink-0 px-7 pb-2 pt-6 text-lg font-bold text-white lg:block">
          ExpenseAll <span className="text-cyan-400">Admin</span>
        </Link>
        {/* Scrolls on desktop; the scrollbar is hidden but the wheel and touch scrolling still work. */}
        <div className="flex min-h-full flex-col p-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pb-6 lg:pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_TOP.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={navItemClass(Boolean(isActive(item.href)))}
              >
                {item.label}
              </Link>
            ))}
            <div className="my-2 border-t border-white/5" />
            <SiteContentNav pathname={pathname} onNavigate={() => setMenuOpen(false)} />
            <div className="my-2 border-t border-white/5" />
            {NAV_BOTTOM.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={navItemClass(Boolean(isActive(item.href)))}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-4 lg:mt-auto">
            <a href="/" target="_blank" className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white">
              View website ↗
            </a>
            <p className="truncate px-3 text-xs text-slate-500" title={email}>{email}</p>
            <Button variant="ghost" className="justify-start" onClick={signOut}>
              Sign out
            </Button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 p-4 sm:p-6 lg:ml-64 lg:p-10">{children}</main>
    </div>
  );
}
