---
name: wesdevpro-visual-qa
description: Browser verification of wesdevpro.com pages — the viewport, theme, interaction and layout-stability matrix a UI change is checked against, with screenshots as evidence. Use after any template, style, token or copy change, when asked to test, screenshot, or visually check a page, and before a visual change is called done.
---

# Visual QA

Reading the CSS does not show the page. This pass looks at the rendered result in a real
browser, on the pages the change touched plus `/`, in both themes.

## Setup

1. Serve the site from `src/`: `npm run dev` for iteration, or `npm run test:build` then
   `node scripts/serve-dist.mjs` for the final pass. That serves the generated output with
   the CSP from `netlify.toml`, and its contact form can't send a real message. Avoid `npm run preview`,
   which downloads a server through `npx`. Run `npm run generate` again before `npm run check`.
2. Drive it with whatever browser tool the session has: a script using the installed
   `@playwright/test`, a Chrome DevTools or Playwright MCP server, or an in-app browser.
   With no browser tool, hand the owner the matrix below as a checklist and report the pass as
   **not run**.
3. Save screenshots outside the repo (the session scratch directory). Nothing from this pass is
   committed.

## Matrix

For each page in scope, capture full-page screenshots at every cell, then read them.

| Width | Why this one |
|---|---|
| 320 | Narrowest supported; 400% zoom equivalent |
| 390 | Common phone |
| 768 | The `max-width: 768px` breakpoint edge |
| 1024 | Just above the `max-width: 1023px` breakpoint, where the navbar switches |
| 1440 | Desktop, wider than `--grid-max` |

Each width in **light** and **dark**. Set the theme with the site's toggle once, and with an
emulated `prefers-color-scheme` once, since an explicit choice must beat the OS setting.
Browsers: Chromium for the matrix; one Firefox and one WebKit pass at 390 and 1440 when layout
CSS changed (grid, `color-mix()`, `text-wrap`). WebKit can't start on Wesley's desktop, so report
that pass as not run; CI's browser tests are the WebKit evidence.

## What to look for

**Layout**
- No horizontal scroll at any width; nothing clipped or overlapping.
- Prose stays within `--measure-prose`; the margin column drops below its paragraph on mobile
  and its content is still there.
- Section rhythm is intact: no section that is suddenly empty, doubled, or a different width
  from its neighbours.

**Theme**
- Every surface, border, icon, diagram and focus ring changes with the theme; no light island
  in dark or the reverse.
- Text on the teal band is readable in both themes.
- No flash of the wrong theme on first paint (reload with the non-default theme stored).

**Type**
- Headings are Space Grotesk, body Inter, labels Inconsolata; no fallback face visible after
  load, no faux bold.

**Interaction**, on the pages that have each:
- Navbar: mobile menu opens, closes, and closes on navigation. Search opens, returns results,
  closes with Escape.
- Theme toggle, FAQ disclosures, tag filter (`?tag=`), Project Fit Guide steps, automation demo
  "Next Step".
- Contact form: submit empty and see each error next to its field; fill it and reach the
  success state; arrive via a `?need=` link and see the field prefilled.
- Client-side navigation between a blog post, a case study and a service page: the title,
  breadcrumbs and content all change.

**Stability and noise**
- No element moves after first paint (fonts swapping, images without dimensions, filter chips
  mounting).
- Console: 0 errors, 0 CSP violations, 0 hydration mismatch warnings.
- With `prefers-reduced-motion: reduce` emulated, nothing animates.

## Regression comparison

There is no committed screenshot baseline. For a refactor that should change nothing, capture
the matrix on `main` first, then on the branch, and compare cell by cell; state any difference
and whether it was intended.

## Acceptance

- Every cell for every page in scope was captured and read, or listed as not run.
- Zero unintended differences, zero console errors, zero horizontal overflow.
- The report names pages, widths, themes and browsers covered, and attaches or points to the
  screenshots for anything that changed on purpose.
