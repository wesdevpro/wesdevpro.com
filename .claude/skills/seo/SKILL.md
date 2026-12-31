---
name: seo
description: SEO conventions for this Nuxt 4 site — per-page meta tags, sitemap/robots modules, and how @nuxt/content frontmatter feeds SEO. Use when adding a new page or content collection, editing titles/descriptions/og:image, or touching sitemap/robots behavior.
---

# SEO in this repo

Every route-level page sets its own meta explicitly with `useSeoMeta()` — there's no generic
fallback beyond the title template in `app.vue`. Follow the existing pattern rather than inventing
a new one.

## When to use

- Adding a new page under `app/pages/`
- Adding a new `@nuxt/content` collection or changing its frontmatter schema
- Anything touching `<meta>`/OG/Twitter tags, `@nuxtjs/sitemap`, or `@nuxtjs/robots`

## The per-page pattern

Every page in `app/pages/` calls `useSeoMeta()` in `<script setup>` with a title, description,
og title and description, and the image fields from `ogImageMeta()` (`app/utils/site.ts`), e.g.
[about.vue](../../../src/app/pages/about.vue):

```ts
useSeoMeta({
  title: 'Wesley Ford, Software Engineer in South Carolina',
  description: "I'm Wesley Ford, ...",
  ogTitle: 'Wesley Ford, Software Engineer · wesdevpro',
  ogDescription: '...',
  ...ogImageMeta('/images/og-about.png'),
})
```

`ogImageMeta(path?, alt?)` returns an **absolute** `ogImage` (social scrapers don't resolve
site-relative paths), `ogImageAlt`, `twitterCard: 'summary_large_image'`, and, for the 1200x630
share cards in `public/images/og-*.png`, `ogImageWidth`/`ogImageHeight`. With no argument it uses
`DEFAULT_OG_IMAGE` (`/images/og-default.png`).

- `title` is plain (no site name) — [app.vue](../../../src/app/app.vue) sets
  `useHead({ titleTemplate: '%s · wesdevpro' })` globally, so every page's `<title>` gets the
  suffix automatically. Never hardcode "· wesdevpro" into a page's `title`; always write it into
  `ogTitle` (OG doesn't use the title template), including on content-backed pages.
- Keep `title` a **literal string** on static pages: `server/utils/mcp.ts` scans page files for
  `useSeoMeta({ title: '...' })` to build the agent manifest and site search index.
- Write descriptions in first person ("I build..."), 120 to 160 characters.
- On dynamic/content-backed pages ([blog/[slug].vue](../../../src/app/pages/blog/[slug].vue),
  `work/[slug].vue`, `services/[slug].vue`), every field is a getter
  (`title: () => post.value?.title || 'Blog Post'`) with a static fallback string, so meta updates
  reactively once `useAsyncData` resolves. A missing entry throws
  `createError({ statusCode: 404 })` so it renders `error.vue` with a real 404, never a "not found"
  message served with a 200.
- Blog posts also set `articleModifiedTime` from `updated` (falling back to `date`); the sitemap
  reads it for `<lastmod>`.

Share cards are rendered from HTML with headless Chrome by
`docs/brand/render-share-cards.py` (stdlib Python). From the repo root, run
`CHROME=/usr/bin/google-chrome-stable python -I docs/brand/render-share-cards.py src`; without
`CHROME` the script looks for Chrome at a Windows path. It rewrites every card and icon.
Change a card's text there and re-render rather than editing the PNGs by hand. A new card also
needs an entry in `OG_CARDS` in `app/utils/site.ts` so it gets its size and alt text.

## Content frontmatter → SEO

[content.config.ts](../../../src/content.config.ts) defines the schema per collection with Zod.
SEO-relevant fields:

- `blog`: `title` (required), `description` (optional — pages fall back to a canned description
  when absent, don't rely on it being there), `coverImage` (optional, falls back to
  `og-default.png`), `tags` (feed the `/blog?tag=` filter, `article:tag`, and RSS categories),
  `updated` (shown on the page as "Updated", and the sitemap lastmod),
  `author` (required, must match a `github` key in the `authors` collection — see
  `blog/[slug].vue`'s `queryCollection('authors').where('github', '=', post.value?.author)`).
- `work`: `name` (not `title`), `description` (optional), `coverImage` (optional), `tags` (feed
  the `/work?tag=` filter).
- `services`: `title`, `seoTitle` (the page `<title>`), `summary` (the meta description).

When adding a new markdown file under `content/blog/` or `content/work/`, fill in
`description` and `coverImage` even though the schema allows omitting them — omitting them is
what triggers the generic fallback copy/image, which is worse for SEO/social sharing than a
specific one.

## Sitemap & robots

`@nuxtjs/sitemap` and `@nuxtjs/robots` are registered in
[nuxt.config.ts](../../../src/nuxt.config.ts) with **no explicit options** — both modules run on
their auto-detected defaults (page routes + content collections for the sitemap; permissive robots
via `public/_robots.txt`, which is served as `/robots.txt` — the leading underscore is a Nuxt
public-asset convention, not a typo).

`site.url` (`https://wesdevpro.com`), `site.name`, and `site.description` are set in
`nuxt.config.ts`. Canonical and `og:url` tags are emitted once, globally, in `app.vue`, along with
the icon links, web manifest, `theme-color`, and the RSS `<link rel="alternate">`.

The blog's RSS feed is `server/routes/feed.xml.ts`, prerendered to `/feed.xml` (listed in
`nitro.prerender.routes` because only the head link points at it).

## Structured data

- `app.vue` emits a global `@graph` with `WebSite` (`/#website`),
  `Organization` + `ProfessionalService` (`/#organization`) and `Person`
  (`/about#person`). Page-level schema references these by `@id` instead of
  repeating them. Fintech appears in the Person node as a credential only; the
  site targets small businesses (owner decision, 2026-12-07).
- `about.vue`: `ProfilePage` whose `mainEntity` is the Person.
- `services/index.vue`: `CollectionPage` + `ItemList`, `FAQPage`.
- `services/[slug].vue`: `Service`, `BreadcrumbList`, `FAQPage`.
- `work/index.vue`: `CollectionPage` + `ItemList`. `blog/index.vue`: `CollectionPage` + `Blog`.
- `blog/[slug].vue`: `BlogPosting` (absolute image, `dateModified` from the
  optional `updated` frontmatter, `wordCount`, publisher by `@id`) plus `BreadcrumbList`.
- `work/[slug].vue`: `Article` about the work (`SoftwareSourceCode` with
  `codeRepository` when there's a repo, else `WebSite` for a live site) plus
  `BreadcrumbList` from `SiteBreadcrumbs.vue`.

Only facts the site states elsewhere go into schema: no street address, no
invented service area, no ratings.

## Common pitfalls

| Pitfall | Fix |
|---|---|
| New page has no `useSeoMeta()` call | Every page needs one — copy the shape from an existing page, with `...ogImageMeta()` |
| `title` includes "· wesdevpro" | Don't — `app.vue`'s `titleTemplate` already appends it; only `ogTitle` needs it written out |
| Content-backed page's SEO tags are empty on first render | Use getter functions (`() => post.value?.x || fallback`), not plain values, so meta reacts to `useAsyncData` resolving |
| New content markdown file omits `description`/`coverImage` | Fill them in — omission silently falls back to generic site-wide copy/image |
| Sitemap/canonical URLs look wrong | Check `site.url` in `nuxt.config.ts` |
| `ogImage` is a relative path | Use `ogImageMeta()`, which makes it absolute |
| New page breaks `npm run check` | Every page needs a title, a description of 170 characters or fewer, one `<h1>`, and alt text on every image |
