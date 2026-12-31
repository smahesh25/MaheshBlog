# maheshsamudrala.blog

Writing site for Mahesh Babu Samudrala — notes on agentic AI systems, the AI-infused SDLC, platform engineering and engineering leadership.

Separate from the portfolio repo (`maheshsamudrala.com`) by design: different domain, different Vercel project, different content model.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4** and **MDX**.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

> **Corporate network note** — if `npm install` fails with `ENOTFOUND registry.npmjs.org`, you're on a network that blocks the public npm registry. Install from a personal network.

## Writing a post

Create a `.mdx` file in `content/posts/`. The filename becomes the URL slug — `content/posts/my-post.mdx` → `/my-post`.

````mdx
---
title: Your post title
description: One or two sentences used on the index page and in search results.
date: 2026-12-31
tags:
  - Agentic AI
  - Architecture
draft: false
---

Opening paragraph.

## A section heading

Body text with **bold**, `inline code` and [links](https://example.com).

```ts
const typed = "fenced code blocks are syntax highlighted";
```
````

### Frontmatter fields

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Build fails without it |
| `date` | yes | `YYYY-MM-DD`. Drives ordering and display |
| `description` | no | Shown on the index and in meta tags |
| `tags` | no | Generates `/tags/<slug>` pages automatically |
| `draft` | no | `true` hides it in production, still visible in `npm run dev` |
| `canonicalUrl` | no | Set if the post was published elsewhere first — see below |

Everything else is automatic: reading time, table of contents (on posts with 3+ headings), sitemap entry, RSS item, and the static route.

## Avoiding duplicate content with the portfolio

The three posts here were **moved** from `maheshsamudrala.com/blog`. This is now the single home for writing, so there is no duplication today.

If you ever republish a post that already lives elsewhere, set `canonicalUrl` in its frontmatter:

```yaml
canonicalUrl: https://maheshsamudrala.com/blog/some-post
```

That points search engines at the original, excludes the post from this site's sitemap, and renders an "Originally published at…" note at the bottom of the page.

## Project structure

```
content/posts/            your .mdx posts — this is where you write
src/
  app/
    page.tsx              post index
    [slug]/page.tsx       individual post (static)
    tags/                 topic index + per-tag pages
    about/page.tsx
    rss.xml/route.ts      RSS feed
    sitemap.ts, robots.ts
    globals.css           design tokens + article typography
  components/             header, footer, post card, TOC, theme toggle
  content/site.ts         site name, URLs, nav — edit here
  lib/
    posts.ts              reads and parses content/posts
    mdx.ts                MDX plugin config (highlighting, heading anchors)
```

## Deploying to Vercel

1. Push this directory to its **own** GitHub repository (not the portfolio repo).
2. In Vercel, **Add New → Project** and import it. Next.js is auto-detected.
3. **Settings → Domains** → add `maheshsamudrala.blog` and `www.maheshsamudrala.blog`.
4. At your registrar, set the DNS records Vercel displays (typically an `A` record for `@` and a `CNAME` for `www`).

Do **not** add `maheshsamudrala.blog` to the portfolio project — two projects, two domains, no overlap.

## Design notes

- Theme tokens are CSS custom properties on `:root` / `.dark`; dark mode is class-based, follows the OS by default, persists to `localStorage`.
- Code blocks use `rehype-pretty-code` with a dual Shiki theme that swaps with the site theme.
- Accessibility: skip link, visible focus rings, semantic landmarks, heading anchors.
- Fully static — the theme toggle is the only client component.
