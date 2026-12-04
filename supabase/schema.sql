-- =====================================================================
-- ExpenseAll admin panel: run this once in Supabase -> SQL Editor.
-- Safe to re-run (uses IF NOT EXISTS / OR REPLACE / DROP POLICY IF EXISTS).
-- =====================================================================

-- ---------- Admins ---------------------------------------------------
create table if not exists public.admins (
user_id uuid primary key references auth.users (id) on delete cascade,
created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- Returns true when the signed-in user is listed in public.admins.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
select exists (select 1 from public.admins where user_id = auth.uid());
$$;

grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists admins_read_own_row on public.admins;
create policy admins_read_own_row on public.admins
for select to authenticated using (user_id = auth.uid());

-- ---------- Blog posts -----------------------------------------------
create table if not exists public.blog_posts (
id uuid primary key default gen_random_uuid(),
slug text not null unique,
title text not null,
excerpt text not null default '',
content text not null default '', -- Markdown
cover_image text, -- public URL
author text not null default 'ExpenseAll Team',
tags text[] not null default '{}',
featured boolean not null default false,
published boolean not null default false,
published_at timestamptz,
seo_title text,
seo_description text,
created_at timestamptz not null default now(),
updated_at timestamptz not null default now()
);

create index if not exists blog_posts_published_idx
on public.blog_posts (published, published_at desc);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
new.updated_at = now();
return new;
end $$;

drop trigger if exists blog_posts_touch on public.blog_posts;
create trigger blog_posts_touch before update on public.blog_posts
for each row execute function public.touch_updated_at();

alter table public.blog_posts enable row level security;

drop policy if exists public_reads_published_posts on public.blog_posts;
create policy public_reads_published_posts on public.blog_posts
for select using (published = true or public.is_admin());

drop policy if exists admins_insert_posts on public.blog_posts;
create policy admins_insert_posts on public.blog_posts
for insert to authenticated with check (public.is_admin());

drop policy if exists admins_update_posts on public.blog_posts;
create policy admins_update_posts on public.blog_posts
for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists admins_delete_posts on public.blog_posts;
create policy admins_delete_posts on public.blog_posts
for delete to authenticated using (public.is_admin());

-- ---------- Site content (editable page sections) --------------------
create table if not exists public.site_content (
key text primary key, -- e.g. 'hero', 'home.faqs', 'features'
data jsonb not null,
updated_at timestamptz not null default now()
);

drop trigger if exists site_content_touch on public.site_content;
create trigger site_content_touch before update on public.site_content
for each row execute function public.touch_updated_at();

alter table public.site_content enable row level security;

drop policy if exists public_reads_content on public.site_content;
create policy public_reads_content on public.site_content
for select using (true);

drop policy if exists admins_write_content on public.site_content;
create policy admins_write_content on public.site_content
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- Storage bucket for images --------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists public_reads_media on storage.objects;
create policy public_reads_media on storage.objects
for select using (bucket_id = 'media');

drop policy if exists admins_upload_media on storage.objects;
create policy admins_upload_media on storage.objects
for insert to authenticated with check (bucket_id = 'media' and public.is_admin());

drop policy if exists admins_update_media on storage.objects;
create policy admins_update_media on storage.objects
for update to authenticated using (bucket_id = 'media' and public.is_admin());

drop policy if exists admins_delete_media on storage.objects;
create policy admins_delete_media on storage.objects
for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- ---------- Make yourself an admin -----------------------------------
-- 1. Supabase -> Authentication -> Users -> "Add user" (email + password).
-- 2. Then run (replace the email):
--
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'you@example.com'
-- on conflict do nothing;
