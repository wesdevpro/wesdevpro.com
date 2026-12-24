# Handoff: Site Redesign

## Summary

Every route moved from a 960px centered column onto the 1280px, 12-column grid that `tokens.css` already defined. The brand system is unchanged: same logo, palette, three typefaces, eyebrow and keyline signatures, and both themes. The direction is in [DESIGN_STRATEGY.md](DESIGN_STRATEGY.md), and route status is in [PLAN.md](PLAN.md).

- **Homepage:** eleven sections down to seven. Offer, verifiable proof, the workflow bench, services, work, how an engagement runs, contact.
- **Workflow bench** (`WorkflowBench.vue`, data in `utils/workflows.ts`): pick one of five jobs done by hand and step through what automation changes. Then enter your own volume and minutes to see the weekly and yearly time, with the assumptions and the arithmetic visible. It handles invalid input and reset, and says plainly when automating would not save time. Everything is labelled illustrative. The hero diagram's nodes still open the matching workflow. Custom Software and Systems Integration show the same bench filtered to their own workflows; Web Development has none and shows none.
- **Case studies:** title and facts across the top, cover image, prose with dated figures beside it on desktop. The Buefy case study and the migration post embed `MigrationChanges`, a tabbed comparison of three documented Vue 3 breaking changes linked to the official migration guide.
- **Services:** `ServiceRows` (numbered, ruled) replaces three identical `ServiceCard`s on home and `/services`. Service pages are recomposed: offer beside "who it's for", split sections, a full-width deliverables band.
- **Contact:** two columns with next steps beside the form; optional fields grouped. Fields, validation and the mailto hand-off are unchanged.
- **Header and footer:** share the content edge, so the logo, page text and footer line up at every width.
- **Phones:** a 24px page gutter instead of 56px, which had left a 263px text column at 375px. The hero diagram has a top-to-bottom drawing on phones, because the wide one shrank its labels to about 8px. The header fits at 320px.
- **Review pass** (after the main build, against the style, content, visual QA and code checklists):
  - Blog posts, the privacy notice and `/about` now sit on the grid; all three had been inset from the content edge.
  - Article headings are ink, not link colour. Nuxt Content wraps each heading in its anchor, so they had looked like links.
  - Section padding varies by weight.
  - Full-width bands use the raised surface. The sunken one is lighter than the page in dark mode, which inverted the depth.
  - Every link and button arrow is drawn the same way, as Inter's arrow.
  - A case card without an image keeps its own height instead of stretching into an empty block.
  - The footer email link has a 24px target.
  - The contact band heading no longer touches its paragraph. Bulma pulls a subtitle up under a title, which left no gap.
  - Card titles sit 16px above their summary, as the card CSS intended; Bulma's title margin had been winning and left 40px.
  - The "Next Step" panel on case studies and posts spaces its text, related service and button 16px apart; they had touched.
  - On phones and tablets the optional contact fields are evenly spaced; stacked pairs had sat twice as far apart as the rest.
  - Tablets (769 to 1023px): the hero diagram sat beside the headline, entirely off the right edge, because the hero row could not wrap. This was in the starting commit and slipped past every sweep, which tested 768 and 1024 but nothing between; the sweep now covers 800, 900 and 1023 too. The footer also wraps there, so its link labels no longer break onto two lines.
  - Every heading renders at the display weight. Bulma's reset loads after `tokens.css` and had set every heading without its own weight rule to 400, including the case study and post titles.
- **Added on your request after the run (2026-12-10):**
  - A Home link at the start of the nav. Every path starts with `/`, so it uses an exact match and is marked only on the homepage. Five links no longer fit at 1024px, so link padding narrows between 1024 and 1215px.
  - The hero's highlighted word cycles every 3.2s through repetitive, copy-paste, data-entry, reporting, spreadsheet and follow-up. Each word names work the bench shows. It alternates the two theme colours readable in both modes, teal and link blue. Each new word fades in and rises about a third of a line into place over 400ms (700ms at first; shortened on request) while the old one fades upward; transforms do not move the layout. The slot eases over the same 400ms to the width of the word showing, so the rest of the headline closes up with no gap, and a clip hides a longer outgoing word while it narrows. The heading's minimum height is measured with the widest word and re-measured on resize and font load, so a rewrap can never move the content below. "manual" was dropped for "reporting": it was short enough to pull the headline up a line and moved the whole page twice per cycle (CLS about 0.25). Measured at 320 to 1920px, a full cycle now scores CLS 0.000 to 0.009, from the trailing words sliding sideways. A small Pause control under the headline meets WCAG 2.2.2. Screen readers hear "repetitive" only, and with reduced motion the word stays "repetitive" and the control is hidden. This is the site's only repeating motion, an owner exception to the no-loops rule.
- **Smaller fixes:** the space before arrows in buttons and links, paragraph spacing on `/about`, no empty placeholder on case cards without an image, a rebuilt 404 page, more space under the hero headline, plain link-style controls on the hero diagram, dead CSS removed, and one shared arrow-key helper (`utils/tabs.ts`) for the bench and the Vue 3 comparison tabs.

## Run it

```bash
cd src
npm ci
npm run dev          # or: npm run generate && npm run preview
```

Look at, in this order: `/` (try the workflow bench, including a bad number and Reset), `/work/buefy` (the Vue 3 tabs), `/services/systems-integration`, `/contact?service=custom-software`, `/services`, then any URL that 404s.

## Dependencies

Buefy **3.1.0 to 3.1.1** (patch release, fixes only, same `vue ^3` peer range). It is in its own commit. The lockfile diff is 8 lines; it was written with npm 12 so the existing `libc` fields were kept. `buefy.css` was regenerated with `npm run build:bulma`; the diff is formatting from the upstream SCSS. Nothing else changed.

## Tests run

| Check | Result |
|---|---|
| `npm run lint` | Pass: 0 errors, 11 warnings (baseline: 15 warnings) |
| `npm run build` | Pass |
| `npm run generate` | Pass |
| `npm run check` | Pass: 13 pages, 0 problems |
| Type check: `vue-tsc` 3.4 (borrowed read-only from a sibling checkout; this repo does not install it) against `.nuxt/tsconfig.app.json`, after `nuxt prepare` | Nothing this branch added or changed has a type error. 35 errors remain, all in code the branch did not touch: 34 in `server/routes/feed.xml.ts` and `server/utils/mcp.ts`, where the app config does not see the server's Node and content types, and 1 in the Service JSON-LD `useHead` call in `services/[slug].vue` (dated 2026-12-05). Plain `tsc` on the node config adds 6 in `nuxt.config.ts`, also untouched |
| `npm run check:preview` | Deploy preview for PR 40: 41 checks, 0 failed (headers, enforced CSP, redirects, 200s and 404s, sitemap, robots, fonts, immutable caching). Production: also 41 checks, 0 failed |
| Element-level render sweep, final build: 14 routes × 320/375/390/768/800/900/1023/1024/1440/1920 light, plus 390, 900 and 1440 dark | 182 renders, no element past the viewport, 0 console errors other than the Cloudflare beacon (headless Chromium) |
| Workflow bench, scripted | Arrow, Home and End keys between tabs; invalid input (`abc`, `-3`, `9999`) flagged with `aria-invalid` and a message; `1,000` accepted; the "no saving" case; values kept per tab; Reset; step-through to the result; hero diagram selects a workflow. All passed |
| Service-page bench, scripted | Systems Integration shows inquiry, CRM and report; Custom Software shows invoice and knowledge; Web Development shows no bench; End key and invalid input behave as on the homepage; homepage bench unaffected |
| Header | Mobile menu opens, closes, and closes on navigation, at 320 and 375; the 1024px nav fits on one row |
| Contact form, scripted | Preselected service from `?service=`; an empty submit shows three errors and focuses the alert; a bad email is rejected; a valid submit shows the success state with the composed message; Edit returns with values kept. The `mailto:` hand-off is inert in headless Chromium, so nothing was sent |
| Focus and headings (home, contact, Buefy case, a service page, 375px, reduced motion) | Every focusable element shows a visible focus style; one `h1` per page; no looping animations (run before the hero word was added; it stops under reduced motion and was re-tested: it cycles through all six words, pauses and resumes, shifts nothing, and axe stays clean on every route at 1440 and 390 in both themes) |
| axe-core 4 (WCAG 2.2 AA and best-practice rules), 14 routes, light and dark, at 1440 and 390 | No violations |
| Content edge, every route at 375, 768, 769, 1023 and 1440 | The `h1` and the logo start at the same x on every route: 24px on phones, 56px on tablets, 80px on desktop |
| Firefox (Playwright), 6 key routes at 390 and 1440, light and dark | Found horizontal overflow at 390 on `/` and `/about` that Chromium had not reported (stacked Bulma columns reaching past the phone gutter); fixed, then 10 routes at 390 clean. All three typefaces load; no console errors |
| WebKit | **Not run.** The cached WebKit build needs system libraries that are not installed here; installing them was out of scope |
| 320px, 14 routes, light and dark | No overflow after fixing the header: at 320 the menu button sat 13px past the edge (the starting commit overflowed further) |
| Interactions, Chromium | An explicit theme choice beats the OS setting and is applied before first paint after a reload; search opens with `/`, finds Buefy content and closes with Escape; the fit guide reaches `/contact` with the need and service prefilled; `/work?tag=website` filters; FAQ opens; client-side navigation from a post to a case study to a service page updates the title, `h1` and breadcrumbs. Only console errors: the Cloudflare beacon refusing `localhost` |
| Lab LCP / CLS, homepage at 375px, local static server | About 110ms, CLS 0.000. A local server without throttling: not comparable to Lighthouse or field data |
| Homepage JavaScript (decoded) | 1,168 KB on this branch, 1,131 KB in production (+3%) |
| Lighthouse 12.8 (mobile, simulated throttling), branch against the starting commit, both built and served the same way locally | Homepage, median of 3 on the final build: performance 73 against 72, LCP 4.9s on both, CLS 0, TBT 50ms against 70ms (the branch ranged 50 to 90ms). Systems Integration 72 against 72; Buefy case 72 against 74 (LCP 5.0s against 4.7s); contact 76 on both. Accessibility 100 and SEO 100 on every page in both builds. Best practices is 96 in both only because the Cloudflare beacon refuses `localhost`. Absolute scores are lower than production (85 on the homepage) because the local server has no CDN or HTTP/2 |
| Lighthouse 12.8 (mobile, simulated throttling), PR 40 deploy preview against production, run back to back | Homepage: 79 and 81 on two runs against 83, LCP 4.0s and 3.9s against 3.7s, TBT 100 and 70ms against 110ms. Contact: 86 against 85. Systems Integration 96; Buefy case 81; homepage on desktop 97 (LCP 1.1s). Accessibility 100 on every page. The preview scores 93 for best practices and 69 for SEO only because Netlify sends previews with `x-robots-tag: noindex` and the CSP blocks Netlify's review-drawer frame; production scores 100 on both. The homepage links 7 stylesheets on the preview against 9 in production. In both, Lighthouse charges the render-blocking estimate to the entry stylesheet plus whichever small sheet finishes last (`pages.css` in production, `WorkflowBench.css` on one preview run), so neither build has a structural regression |

## Accessibility and performance notes

- The bench and comparison follow the WAI-ARIA tabs pattern. Calculator errors use `aria-invalid` with `aria-describedby`, and the result sentence is a polite live region.
- Reduced motion removes the tab fade, step reveals and bar transitions.
- No new fonts, images, third-party requests or CSP changes.

## Known issues and next steps

- Imagine Land Works has no cover image or screenshots yet (`TODO(wesley)` in its content file). Its card and case page now render cleanly without them.
- Screen-reader testing with NVDA or VoiceOver was not done; only the semantics were checked.
- The type errors that remain all predate this branch (see Tests run). Making type checking a gate would mean adding `vue-tsc` as a dev dependency, a `typecheck` script and fixing those 35 errors first; that is your call.
- WebKit was not run (see Tests run).

## Proposals, not done

- **Dead CSS from before this branch:** every `.listing-header*` selector in `styles.css` matches nothing, and `.section-header__title { margin-bottom: 0.72rem }` has never applied, because Bulma's `.title:not(:last-child)` (24px) is more specific. The 24px is what every page shows and was reviewed as such, so the safe cleanup is to delete the dead lines, not to apply them.
- **Contact on phones:** the form sits below the "What Happens Next" list, about one screen down. Putting the form first on phones may help, or may lose the reassurance the list gives. Judge it by inquiries over a few weeks, not by guesswork.
- **Wells in dark mode:** `--surface-sunken` is lighter than the page in dark mode (#46484B on #26282A), so code blocks and the bench's sample message read as raised there, while form inputs use a darker well. Bands already moved to `--surface-raised` for the same reason. Choosing one dark-mode well colour is a token decision for `tokens.css`, so it is left as it is.
- **Type scale:** the style checklist allows five type sizes per page. The homepage renders 16 at 1440px, Systems Integration 11 and the Buefy case 10; contact (5) and `/about` (6) are close. Most of the spread is near-duplicates from mixing Bulma's size classes with the tokens: `.title.is-2` at 40px beside the 42px section titles, `.is-3` at 32 beside 33, `.subtitle.is-4` at 24 beside the 25px bench titles, 17px beside 16px body, and labels at 12, 13, 14 and 15. Collapsing them touches nearly every component, so it is a deliberate type pass of its own, not part of this branch.

## Skills used

The main build followed `AGENTS.md`, `docs/BRAND_GUIDELINES.md` and the tokens in `tokens.css` without opening the skill files. The review pass then loaded `wesdevpro-design-deslop` (with the `wesdevpro-style` checklist), `wesdevpro-content-deslop`, `wesdevpro-visual-qa`, `wesdevpro-code-deslop` and `wesdevpro-conversion-optimization`, and each finding above that starts "Review pass" came from them. Verification used the gates `wesdevpro-production-readiness` names.
