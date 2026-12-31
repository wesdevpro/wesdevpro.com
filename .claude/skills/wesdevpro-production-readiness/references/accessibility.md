# Accessibility invariants

Target: WCAG 2.2 AA. Lighthouse Accessibility is 100 on all eight audited pages in light and
dark (2026-12-07), and that score covers only what a tool can see. The generic method is in the
`accessibility` skill; this file is the list of things already fixed here and how each can
quietly break.

| Invariant | Where | How it breaks |
|---|---|---|
| Muted text is 4.5:1 or better on every surface: light `--color-text-muted` on `surface-3`, dark likewise | `tokens.css` | Lightening the token, or putting muted text on a new, darker or lighter surface |
| Text on the navy band uses `--color-on-band` or `--color-on-band-muted` at full strength | `AccentBand.vue`, `tokens.css` | Dimming it with `opacity` |
| Link color comes from the `a` rule in `styles.css`, which loads after `buefy.css` | `styles.css` | Moving the rule into `tokens.css`, where Bulma's default blue overrides it |
| Links inside `p`, `li`, `td`, `dd`, `blockquote`, `figcaption` are underlined | `styles.css` | A scoped `text-decoration: none` on prose links |
| Every interactive element shows the 2px `--focus-ring` at 2px offset, including `.input`, `.textarea`, `.select select` | `styles.css`, `tokens.css` | Bulma's `outline: none` outranking the global rule on a new control |
| Pointer targets are at least 24x24 CSS px | every link and button | Small inline icon links |
| "Skip to content" link is the first focus stop and targets `#main-content` | `layouts/default.vue` | A new layout or wrapper without it |
| Form fields are native controls with `<label for>`, `aria-invalid`, `aria-describedby` to a visible message; status regions take focus | `pages/contact.vue` | Swapping in `b-field`/`b-input`, which render empty on the server |
| One `<h1>` per page, headings in order, sections labelled via `SectionHeader`'s `title-id` | every page | A decorative heading level chosen for size |
| Every `<img>` has `alt`; decorative ones `alt=""`; figures have a separate caption | `MediaFrame.vue`, `CaseFigure.vue` | Alt text copied from the caption |
| All motion is off under `prefers-reduced-motion`, including Bulma's own (`--bulma-duration`) | `styles.css` and each animated component | A new transition without the media query |
| Important touch targets are 44px (`--touch-target`): the phone menu always, everything else under `pointer: coarse`. Links in sentences, breadcrumbs and heading copy buttons are exempt | `styles.css`, `tests/touch.spec.ts` | A new control sized only for a mouse |
| Theme choice is user-controlled and both themes pass contrast | `ThemeToggle.vue`, `tokens.css` | A color added to one theme block only |

## Checks a tool cannot do

Run these on the touched pages, plus `/` and `/contact`:

1. Keyboard only: Tab through the whole page. Every stop is visible, order follows reading
   order, nothing traps focus, and the mobile menu, search, FAQ disclosures, tag filter, theme
   toggle and Project Fit Guide all operate with Enter, Space and Escape as expected.
2. 200% zoom and a 320px-wide viewport: no horizontal scroll, no clipped text.
3. Screen reader spot check (list it as not run if the machine has none): page title,
   landmarks, heading outline, form labels and error announcements on `/contact`.
4. Both themes: repeat the contrast-sensitive parts in dark.

A draft accessibility statement lives in `docs/compliance/drafts/`; a known failure belongs
there and in the report, not behind `aria-hidden`.
