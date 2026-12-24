---
name: wesdevpro-design-deslop
description: Audit a wesdevpro.com page, component, or design diff for generic AI-template design and remove it without redesigning. Use when a surface looks templated or generic, when asked for a design critique, deslop, polish or visual audit, and after generating new UI.
---

# Design deslop

The house style is editorial and engineered: paper, ink, one teal accent, three type voices,
two signatures. Its rules live in the `wesdevpro-style` skill; this skill is the audit that
finds where a surface drifted from them toward a default template, and removes only that.

## Steps

1. Load `wesdevpro-style` and read its `references/checklist.md`. That checklist is the
   standard; nothing here overrides it.
2. Look at the rendered surface (`wesdevpro-visual-qa` setup), both themes, 390 and 1440 wide.
   Then read the template and styles.
3. Walk the tells below. For each hit, decide **slop** or **authored** using the test under
   the table. Record `file:line`, the tell, the verdict, and the smallest fix.
4. Fix slop with the existing tokens and components. A fix that needs new content (a thin
   section, a missing caption, a number with no source) is reported as `TODO(wesley)`, never
   filled with generated prose.
5. Re-run the checklist on what changed, then `wesdevpro-visual-qa` and the gates in
   `wesdevpro-production-readiness`.

Done when every tell has a verdict for the surface in scope and no finding was fixed by
adding decoration.

## Tells

| Tell | Here it usually means | Fix toward |
|---|---|---|
| Three equal cards in a row, each an icon, a heading and one line | A section with no content yet | `ProblemSolutionList`, prose at measure, or cut the section |
| Bento grid of mixed tiles | Layout standing in for hierarchy | The 12-column grid with a prose column and a margin column |
| Gradient, glow, blur, glass panel, radial wash | Decoration | Flat fill, 1px hairline, `--shadow-card` |
| Pills, badges, chips used as ornament; an icon on every heading | Filler | The mono `.label`; icons only where they act |
| Everything centered in one column | Template default | Asymmetric placement on the grid |
| Uniform section padding, top to bottom | No stated importance | Padding that varies by weight |
| A fourth typeface, or all-Inter with no mono voice | Lost type system | Space Grotesk, Inter, Inconsolata |
| Teal on many small elements | Diffuse accent | Fewer, larger placements |
| Rounded-everything, soft wide shadows, hover scale | SaaS kit defaults | 3/6/10px radii, -1px lift |
| Scroll reveals, looping or decorative motion | Motion as ornament | Motion only as the response to an action |
| A uniform three-up stat row; a stat with no date | Padding out proof | One large `ProofStat` with its measurement date |
| Stock imagery, AI illustration, dashboard mock shown as real work | Invented proof | Real screenshots in `MediaFrame`, or labelled concept |
| Hardcoded hex, radius, shadow, duration | Bypassed tokens | The token |
| Dark theme that is an inverted afterthought | One-theme design | Both theme blocks in `tokens.css` |

## Slop or authored

A pattern is **authored**, and stays, when any of these holds:

- `wesdevpro-style` or `docs/BRAND_GUIDELINES.md` names it. Named exceptions include the
  navbar and mobile-menu translucency with `backdrop-filter`, `--gradient-media` on cover
  placeholders, the single mono emphasis word per page, the pill on avatars and the theme
  toggle, the fixed brand hex in `NavBrand`, the denser mono-forward `/buefy` page, and the
  page crossfade and step transitions.
- It does a job a visitor would miss: it carries state, conveys order, groups related
  controls, or is the affordance for an action.
- A comment or a doc records an owner decision for it.

It is **slop** when it could be deleted and the page would say the same thing with less.
Resembling a common AI pattern is a reason to look, never a reason to remove.

## Out of scope

Redesigns, new sections, new components, new dependencies, and copy rewrites (copy goes to
`wesdevpro-content-deslop`). Propose those; do not do them inside a deslop pass.
