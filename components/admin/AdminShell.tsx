"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/adminClient";
import { Button, Spinner } from "@/components/admin/ui";

type Status = "loading" | "signed-out" | "not-admin" | "ready";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/blogs", label: "Blog Posts" },
  { href: "/admin/content", label: "Site Content" },
  { href: "/admin/media", label: "Media Library" },
];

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
        className={`${menuOpen ? "block" : "hidden"} border-b border-white/10 bg-[#061530] lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 lg:overflow-y-auto lg:border-b-0 lg:border-r`}
      >
        <div className="flex min-h-full flex-col p-4 lg:pb-6">
          <Link href="/admin" className="mb-6 hidden px-3 pt-2 text-lg font-bold text-white lg:block">
            ExpenseAll <span className="text-cyan-400">Admin</span>
          </Link>
          <nav className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive(item.href)
                    ? "bg-cyan-500/15 text-cyan-300"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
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
