# Components

The components in `src/app/components/` are the reference. Open the one you need and reuse it.
`docs/BRAND_GUIDELINES.md` (component inventory) says what each one is for. This file covers only
what the code can't tell you. Old recipes with uppercase labels, slash markers, keyline cards, tag
chips, sidenotes and highlighted words were deleted in December 2026; don't rebuild them.

| Need | Use |
|---|---|
| Section title and subtitle | `SectionHeader`, or `SplitSection` for a heading beside its content |
| Page width and grid | `.wrap`, `.split`, `.ruled` in `styles.css` |
| Buttons | Bulma `button is-primary` or `button is-light`, with `is-medium` in heroes |
| Form fields | Bulma `field`, `label`, `control`, `input`, as in `contact.vue` |
| A project | `WorkItem` |
| Screenshot with a caption | `CaseFigure`; `MediaFrame` for a case study cover |
| Code | `CodeSample` |
| Questions and answers | `FaqSection` |
| Page header on every page but the homepage | `PageBand` with its `scene` |
| Closing contact band | `ContactHero`, which wraps `AccentBand` |

## Rules

- **Buttons:** Title Case, 6px radius, no arrows, no pills. One primary button per view.
- **Labels:** `.label` is Inter, semibold, sentence case. Never uppercase or monospace.
- **Captions:** alt text describes the image for someone who can't see it. The caption says what it
  shows and why it matters. Neither replaces the other.
- **Navy band:** the closing contact band uses `--color-band`, `--color-on-band` and
  `.button.on-band`, the same in both themes. Add `.bleed` so a section with its own background
  reaches the window edges.
- **The town:** `.on-road` ends a section on the road, `TownScene` draws a page's building and
  `RoadsideBoard` shows real work. Text on the sky uses `--town-ink` and `--town-ink-muted`, and
  buttons there are `.is-primary`.
- **Quotes:** no name until there is a real quote from a real person.
- **Questions:** native `<details>`, so they work without JavaScript. Answers run 40 to 80 words.
- **Logo:** `NavBrand` sets the diamond mark beside "wesdevpro" as live text in Space Grotesk. In the
  light theme the text keeps the logo's own `#002F5A` and `#006089`; in the dark theme it uses
  `--color-ink` and `--color-accent`. There is no background shape behind it.
