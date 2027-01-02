# Design system

What the site's visual parts are for, and why they are that way. The values live in
[tokens.css](../src/app/assets/styles/tokens.css); this file doesn't repeat them. How to apply the
system is in the `wesdevpro-style` skill, and wording is in [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md).

## Roles and tokens

| Role | Token | Why |
|---|---|---|
| Page | `--color-base` | Warm off-white. Long text is easier to read on it than on pure white |
| Section that needs separating | `--color-surface-2` | One step darker, used for the calculator and the footer |
| Text | `--color-text`, `--color-text-strong`, `--color-text-muted` | Muted text keeps 4.5:1 on the darkest surface |
| The closing contact band | `--color-band` | The logo's navy in light and dark. Purple in the purple theme |
| The town | `--town-*` | Skies, buildings, roads and billboards. Orange buildings are the ones the page is about; the rest stay blue. None of these colors means "act" |
| The logo in pieces | `--mark-*` | Its gradients, for `BrandMark.vue`. Lighter on dark pages |
| Action | `--color-accent` | Teal means "you can act here". It loses that meaning if it also decorates |
| Link | `--color-link` | Blue, so a link in a sentence isn't mistaken for a button |
| Field outline | `--color-border-control` | 3:1 on every surface. `--color-border` is a divider and is too faint for a control |
| Keyboard focus | `--color-focus`, `--focus-ring` | The same ring on every control |

## Themes

Light and dark follow the visitor's device. The purple theme is Buefy's Night, and only shows when a
visitor picks it. It keeps the same roles in other colors: pink means "you can act here", and links are
lavender. In the drawings, light is morning,
dark is night and purple is dusk. Share images and the header's logo don't change. A new color token needs a value in all three.

## The town

The owner chose this direction on 2027-01-01 from three drafts. A small business sees businesses like
itself, and every page has something only this site has.

- **One road runs through the site.** `.on-road` ends a section on it. Buildings (`TownScene.vue`) and
  billboards (`RoadsideBoard.vue`) stand on it, and the six steps of a project (`ProcessSection.vue`) are
  stops along it.
- **One drawing for each kind of page,** at the right of `PageBand`. It shows what the page is about:
  papers becoming a screen, shops on one line, a mailbox with a letter. Draw a new one for a new kind of
  page, and never reuse one for decoration.
- **Drawn from the logo:** 45 degree roofs on houses (a wide workshop is flatter), a light side and a dark side, flat fills.
- **Roads and roofs stay visible** on the dark and purple pages: the road has a light curb, and roof
  colors are lighter than the sky behind them.
- **Billboards hold real work only.** Drawings are never shown as a client's project.
- Drawings are hidden from screen readers, and leave when large browser text needs the room.

## Type

| Font | Used for |
|---|---|
| Space Grotesk | Headings |
| Inter | Everything a visitor reads or operates |
| Inconsolata | Code, and arithmetic whose columns must line up |

- `--step--1` to `--step-4` scale with the window. A project title is one step below its section
  heading, so the page still has an outline when read quickly.
- Reading widths are in `em`, not `ch`, because `ch` changes when the web font arrives and moves the text.
- Each web font has a stand-in sized to match it. Re-measure the stand-ins if a font changes.

## Space and lines

- `.wrap` holds the page width. `.bleed` takes a colored section to the window edges and keeps its text
  on the same left edge as everything else. `tests/alignment.spec.ts` checks that edge.
- `.prose-split` lays long text out on services, case studies and posts: each heading in the left four
  columns, its text beside it, and pictures right across.
- Space separates sections. A line is added only between rows of a list, or where two sections of the
  same color would run together. Never two lines around one gap.

## Behavior

- **Hover** changes color or underline. Nothing rises. On touch screens hover styles are off where they
  would stay on after a tap.
- **State is never color alone.** The current page is also underlined, and high-contrast mode keeps
  borders on buttons and fields.
- **Content changes at once,** with no fade or slide. Two things loop: the ring while a
  message sends, and the homepage's examples with the street that follows them, until the visitor selects
  a blank or pauses them. Both the sentence and the street have a pause button.
- **The homepage logo** turns once as it comes on screen, then closes, and opens as the page scrolls. On
  desktop it turns under the mouse (owner decision, 2027-01-01). Nothing waits for it to finish, and with
  reduced motion it stays still. No other drawing moves.
- **Touch targets** are 44px on touch screens (`--touch-target`).
- **A project's title is its link.** The picture goes to the same page but is skipped by the keyboard, so
  nobody tabs through the same link twice.
- **Icons** are inline SVG in `SiteIcon.vue`. The icon font remains only for Buefy's own components, and
  loads when one of them shows an icon.

## Retired, with the reason

| Retired | Reason |
|---|---|
| Slash and uppercase labels above headings | They repeated the heading and looked generated |
| Teal lines on cards | Decoration in the color that means "act" |
| "Read about…" links under project titles | The title is the link |
| Navy page headers with a cropped logo | The same picture on seven pages told a visitor nothing about any of them |
| Translucent header | Text showed through it, and its contrast depended on the page behind |
| Page fade, step slides, buttons that rise | They delayed the answer to a click |

## Changing it

Change a token before a component, check all three themes at 390, 820 and 1440px, and record a new role or
a retired one here.
