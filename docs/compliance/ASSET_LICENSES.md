# Asset and License Inventory

**Date:** 2026-12-07. "Shipped" means the asset is in the built site (`src/dist/`). "Repo only" means it isn't served, but it is published in the **public** GitHub repository.

## Images and graphics

| Asset | Shipped? | Used by | Origin | Owner | License | Status |
|---|---|---|---|---|---|---|
| `public/images/wesdevpro-banner.jpg` | Yes | Default OG image | Owner's brand | OWNER CONFIRMATION REQUIRED | n/a | Confirm self-made |
| `public/images/logo.png` | Yes | JSON-LD logo | Owner's brand | Owner (presumed) | n/a | Confirm |
| `public/images/buefy-banner.png` | Yes | `/work/buefy` | Buefy project | Buefy project (MIT code; the brand mark isn't explicitly licensed) | Used to identify the project you maintain | Low risk |
| `public/images/work/imagine-land-works/*.webp` | Yes | Homepage | Screenshots of imaginelandworks.com, taken 2026-12-24 | Client (site content and logo); site built by the owner | Shown with the client's agreement | OK (confirmed by the owner 2026-12-24) |
| `public/favicon.ico`, `favicon.svg` | Yes | Site icon | Owner's brand | Owner (presumed) | n/a | Confirm |
| `public/NoAvatar.svg`, `app/assets/images/NoAvatar.svg` | Yes | Author fallback | UNKNOWN | UNKNOWN | UNKNOWN | Low (generic glyph); confirm or replace |
| `app/assets/images/wesdevpro-profile-logo.svg`, `wesdevpro-text.svg` | Yes | `NavBrand.vue` | Owner's brand | Owner (presumed) | n/a | Confirm |
| `public/images/author-wesdevpro.png` (copy of GitHub avatar `u/11604664`, the diamond mark) | Yes (self-hosted since 2026-12-08) | Blog author card | Owner's brand mark | Owner | n/a | OK |
| `app/assets/images/hero-image.jpg` (3.4 MB) | **Repo only** | Nothing | **UNKNOWN** | UNKNOWN | UNKNOWN | **Delete or document** (LC-06) |
| `app/assets/images/future.jpg` | **Repo only** | Nothing | **UNKNOWN** | UNKNOWN | UNKNOWN | **Delete or document** |
| `app/assets/images/tower.png` | **Repo only** | Nothing | **UNKNOWN** | UNKNOWN | UNKNOWN | **Delete or document** |
| `app/assets/images/background.svg`, `hero-desk.svg` | **Repo only** | Nothing | **UNKNOWN**: possibly an illustration library | UNKNOWN | UNKNOWN | **Delete or document** |
| `app/assets/images/LinkedIn-Banner.jpg` | **Repo only** | Nothing | Probably the owner's | Owner (presumed) | n/a | Delete if unused |
| `app/assets/images/brand-logo.png`, `full-logo.png`, `wesdevpro-full-logo*.svg` | **Repo only** | Nothing | Owner's brand | Owner (presumed) | n/a | Fine to keep |
| `app/assets/images/github_logo.png` | **Repo only** | Nothing | GitHub, Inc. | GitHub (trademark) | GitHub's logo usage terms | **Delete** |
| `.claude/skills/wesdevpro-style/assets/*.svg` | Repo only | Agent styling reference | Owner's brand | Owner | n/a | OK |

## Fonts

All are self-hosted in `src/public/fonts/`, with licenses in `src/public/fonts/licenses/`.

| Font | License | Commercial use | Attribution | Status |
|---|---|---|---|---|
| Inter (variable, Latin) | SIL OFL 1.1 | Yes | License file must accompany it | OK |
| Space Grotesk | SIL OFL 1.1 | Yes | Same | OK |
| Inconsolata | SIL OFL 1.1 | Yes | Same | OK |
| Font Awesome Free 7 webfonts (`fa-*.woff2`) | SIL OFL 1.1 (fonts); MIT (CSS) | Yes | Same | **Fixed 2026-12-07** (license file added) |

The CC BY 4.0 part of the Font Awesome Free license covers the SVG and JS icon packages, which the site doesn't use. If you ever switch to Font Awesome SVG icons, add a visible credit or link the license from a credits page.

## Code and dependencies

- **Direct dependencies:** all MIT (`nuxt`, `vue`, `vue-router`, `buefy`, `@nuxt/content`, `@nuxtjs/color-mode`, `@nuxtjs/robots`, `@nuxtjs/sitemap`).
- **Transitive dependencies:** 1,150 lockfile entries by license:
  - MIT: 1,013
  - Apache-2.0: 41
  - ISC: 33
  - BSD-2/3-Clause: 25
  - MPL-2.0: 12, all `lightningcss` build binaries
  - BlueOak-1.0.0: 11
  - CC0-1.0: 3
  - other: 12
- **Copyleft:** none that binds this site.
  - `lightningcss` (MPL-2.0) is file-level copyleft and build-time only. No files are modified or shipped.
  - `node-forge` is dual-licensed BSD-3-Clause or GPL-2.0. It's used under BSD, and it's a dev-server dependency anyway.
- **Content licenses:** `caniuse-lite` (CC-BY-4.0) and `spdx-exceptions` (CC-BY-3.0) are build-time data and aren't shipped.
- **Unknown:** `xmlhttprequest-ssl@2.1.2` has no license field in the lockfile. Upstream it's MIT (UNVERIFIED). It's a dev-tooling transitive dependency and isn't shipped.
- Shipped-code notices: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Content

| Content | Owner | Notes |
|---|---|---|
| Blog posts, case studies, service copy | Owner | Mention of a Buefy contributors team and third-party tools is factual reference |
| Code samples in blog posts | Owner | No license is stated, so readers have no explicit permission to reuse them. Consider stating one (the Terms draft suggests MIT for snippets). |
| Illustrative automation demos (`HomeAutomationDemos.vue`) | Owner | Clearly labelled as invented examples. Good. |
| Client names and descriptions (`content/work/`) | Facts about third parties | Needs client permission (LC-07) |
| `content/authors/sergix.json`, `kikuomax.json` | Public profile data of other people | Unused; delete (LC-17) |
| AI-assisted text or code, if any | Owner, subject to the AI provider's terms | US copyright doesn't protect purely AI-generated material (US Copyright Office, Copyright and Artificial Intelligence, Part 2, January 2025). Human-authored and human-edited work is protected. Not a risk to the site, but don't assume exclusivity in AI-generated deliverables you sell to clients. |

## Copyright notice

The footer reads "© {year} wesdevpro". Use the verified owner, which is Wesley Ford until an entity exists (LC-01). Don't use an agency name by default.
