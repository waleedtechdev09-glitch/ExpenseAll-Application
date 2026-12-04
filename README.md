## Admin panel (`/admin`)

Manage blog posts, page content and images without touching code.

### One-time setup
1. In Supabase → **SQL Editor**, run [`supabase/schema.sql`](supabase/schema.sql). It creates the
   `blog_posts`, `site_content` and `admins` tables, row-level security, and a public `media` storage bucket.
2. Supabase → **Authentication → Users → Add user**: create your admin email + password.
3. Run this in the SQL Editor (with your email):
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
4. Open `/admin` and sign in.

### What you can manage
- **Blog Posts**: create, edit, publish/unpublish, feature and delete articles (Markdown, cover image,
  inline images, tags, SEO fields). Published posts appear on `/blog` and at `/blog/<slug>`.
- **Site Content**: edit every text, list, FAQ, link and image on the site: header & menu, footer,
  every Home section, Features, Solutions, Download, Blog, Contact, Privacy Policy, Terms, and SEO titles.
  Only content changes; layout and styling stay fixed. In text fields, `*word*` uses the highlight colour
  and `**word**` is bold. Unsaved sections use the defaults in `/config`; "Reset to default" restores them.
- **Media Library**: upload, copy links to, and delete images in the Supabase `media` bucket.

Saving in the admin refreshes the public pages immediately (`/api/revalidate`).
To make more text editable, add a section to `lib/contentRegistry.ts` and read it with
`useContent("<key>")` in the component.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
