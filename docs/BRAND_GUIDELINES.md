# wesdevpro Brand Guidelines

These guidelines sit on top of the `wesdevpro-style` skill (`.claude/skills/wesdevpro-style/`), which holds the exact tokens, component recipes and review checklist. This file covers positioning, messaging and the decisions that skill doesn't make. Where they disagree, this file wins on words and the skill wins on visuals.

## 1. Positioning

**What wesdevpro is:** a founder-led software engineering practice for small businesses. It builds custom software, connects business systems and builds websites, and it is run by a working professional software engineer who maintains a widely used open-source library.

**Who it's for:** small business owners and operators with a concrete operational problem: repetitive admin work, systems that don't talk to each other, or a website that doesn't bring in work. They are not shopping for "AI" or "a website" as such. They want the problem gone, with low risk.

**Why wesdevpro and not an agency or a template:**
1. You talk to the engineer who builds it.
2. Scope, timeline and price are in writing before work starts.
3. You own the code, accounts and content outright.
4. The software is built to be handed over: plain, documented and mainstream. This is backed by public open-source maintenance.

**What wesdevpro is not:** a low-cost freelance website builder, an AI product vendor, or an agency with a team. Never imply employees, partners or a client roster that doesn't exist. "I" is accurate and is itself a selling point.

### Current vs future

Publish only what exists today. Maintenance may be described as optional and agreed in writing, never as a plan with a price or a response time. Repairs after launch are "as the scope says", with no published period. Future directions such as priced maintenance plans, packages, SaaS and additional team members live in [BUSINESS_GROWTH_ROADMAP.md](BUSINESS_GROWTH_ROADMAP.md) until they are real.

## 2. Messaging

### Headline evaluation (homepage H1)

| Option | Clarity | Differentiation | Conversion | Notes |
|---|---|---|---|---|
| "Technology that moves your business forward." (brief's suggestion) | Low | Low | Low | It doesn't say what is built or for whom, and could be any IT firm. |
| "I build AI tools and automation for small businesses." (previous) | High | Medium | Medium | It leads with "AI", which the owner chose not to sell as a standalone service, and it attracts tire-kickers. |
| "Custom software, integrations, and websites for small businesses." | High | Low | Medium | Accurate but reads as a list of services. |
| "I build software that takes the repetitive work off your team's plate." (previous) | High | High | High | It names an outcome, but doesn't say who is speaking or that websites are part of the work. |
| "I'm Wesley Ford. I build software and websites for small businesses." (previous) | High | High | Medium | It introduces a person, so the site read as a portfolio instead of a business. |
| "Software built around your business." (previous) | Medium | Medium | High | It leads with the customer, but on its own it could belong to another firm. |
| **"Tell wesdevpro what's slowing you down."** | Medium | High | Not measured | **Selected, January 2027.** It opens a sentence the visitor completes, which becomes the first line of their message. The supporting line must name what is sold and who it's for. The default share card keeps the previous line, because a card has no blanks to fill in. |

**Supporting line (selected):** "Custom software, connected systems, and websites for small businesses. You get a written scope and price before work starts."

The brief's line stays useful as an internal north star, but not as copy.

### Message hierarchy

1. **Outcome:** less repetitive work, connected systems, more inquiries.
2. **How:** custom software, systems integration, web development.
3. **Proof:** Buefy maintainership (dated download figures), professional engineering, the Imagine Land Works site.
4. **Risk reversal:** a free first call and written scope, you own everything, built to be handed over.
5. **Action:** "Discuss Your Project". On the homepage's first screen it is the sentence and its "Continue" button, with links to the two questions and the services below.

### AI messaging rule

AI work is part of custom software and systems integration. Sell it by the job it does and what changes for the customer's team, never as a product or a badge. The pitch lives in one section on Services, and the data promise in one Custom Software question, so don't repeat either on other pages. Where AI output reaches a customer or the books, the copy says a person approves it first. If a subscription the customer already pays for is enough, say so (owner decisions, 2026-12-27). Never say "AI-powered" as a badge.

## 3. Voice

These rules apply alongside `.claude/skills/writing/SKILL.md` and `wesdevpro-style/references/voice.md`:

- **Business first, then "I".** Describe services, deliverables and process with the business, the software or "you" as the subject. Use "I" where Wesley is personally accountable or speaks from experience: About, case studies, the blog, and what happens to a message. Never "we", which implies a team.
- **The name** is lowercase "wesdevpro". Don't start a sentence with it. Use it wherever the copy names the business. "Wesley Ford" appears only where the site introduces who is behind it: About, "Who You Work With", article authors and the search data for the person (owner decision, 2027-01-01). wesdevpro is the business and Wesley is a person in it, for now the only one, so write about the business in ways that stay true if that changes.
- **Plain English.** Explain it the way you would to a business owner across a table. Name the technology only when it helps the buyer decide.
- **Understated.** No hype, no exclamation marks, no superlatives, no emoji.
- **Complete sentences,** of medium length. No fragment bullet lists in prose.
- **No em dashes** in anything a visitor reads. Use commas, colons, semicolons or two sentences. `npm run check` enforces this.
- **Title Case** for headings, nav and buttons. Sentence case for body and subtitles.
- **Links and buttons** say where they go ("Read about my work on Buefy") and carry no arrows.
- **Never invent:** clients, numbers, testimonials, prices, reply-time promises, guarantees or certifications. Write `TODO(wesley)` instead.

### Banned vocabulary (reconciled)

`voice.md` lists "dependable", "clear", "maintainable" and "seamless" as on-brand, while `docs/wesdevpro-claude-code-prompt.md` bans most of them. **The stricter list wins** because those words are what generic AI-written agency copy sounds like.

Out:
- dependable, clarity, clear, reliability, maintainability
- scalable architecture, user-centered, user-focused, cutting-edge
- passionate, leveraging, solutions-driven, digital solutions
- elegant, refined, curated, bespoke, crafted, timeless, effortless
- seamless or seamless experience, thoughtfully designed
- AI-powered (as a badge), world-class, innovative, synergy

Say what the thing does instead. Write "another developer can take it over without calling me", not "maintainable".

## 4. Visual system summary

The full spec is in `wesdevpro-style`, and the tokens are in `src/app/assets/styles/tokens.css`.

| Element | Rule |
|---|---|
| Color | Paper (warm off-white) for reading, ink (near-black) for text, teal for actions. The logo's navy fills the closing contact band. The drawn town has its own colors (`--town-*`), which never mean "act". |
| Type | Space Grotesk for headings, Inter for body and UI, Inconsolata for code and worked arithmetic only. No fourth face. |
| Headings | A plain heading, with no label above it. No uppercase labels, slash prefixes, numbering that isn't a sequence, tag pills or trailing arrows (removed December 2026). |
| Identity | The diamond logo at large scale on the homepage and share cards, and a drawn town of small businesses on every page (owner decision, 2027-01-01; see DESIGN_SYSTEM.md). Client work never stands in for wesdevpro's own identity: it appears as evidence, below the offer. |
| Surfaces | Flat, 1px hairline borders, radii of 3, 6 and 10px. No gradients, except the logo's own and the skies. |
| Motion | 140 to 180ms, `cubic-bezier(0.2,0,0,1)`, for color, underlines and small state changes. Pages, tabs and questions change at once. Buttons don't rise on hover. No loops, except the homepage's examples and the street that follows them, which change until a blank is selected or they are paused. The homepage logo turns as it arrives, and under the mouse on desktop (owner decisions, 2027-01-01). No parallax. Reduced motion is respected. |
| Icons | `SiteIcon.vue` (Font Awesome shapes), functional only. |

## 5. Component inventory

| Component | Use |
|---|---|
| `SectionHeader` | Title and subtitle at the top of a section. Its `title-id` prop lets a `<section aria-labelledby>` reference it. |
| `SplitSection`, `.wrap`, `.split`, `.ruled` | Page layout on the 12-column grid (1280px). `SplitSection` puts the section heading in the left four columns, sticky on desktop, and content in the right eight. `.ruled` is a hairline-separated list. Mix split and full-width sections so pages don't repeat one composition. |
| `.label` (global class) | Small semibold label for form fields, link groups and facts. |
| `SiteBreadcrumbs` | Visible trail and `BreadcrumbList` schema from one `items` prop. Used on service, case-study and blog pages. |
| `ServiceRows` | The services on /services, each beside its drawing, read from the services collection. |
| `ProcessSection` | The six-step process, as a road. In full at `/services#process`; `brief` gives the homepage's shorter version. |
| `FaqSection` | Disclosure FAQ. Don't repeat an answer that another service page already gives. |
| `WorkItem` | One project as a billboard beside its description, on the homepage and /work. |
| `RoadsideBoard` | A picture of real work on a billboard, standing on an `.on-road` section. |
| `TownScene`, `HomeStreet`, `BrandMark` | The page drawings, the homepage's street, and the logo in pieces that can move. |
| `MediaFrame` | A bordered 16:9 image, used for extra case study screenshots. |
| `ContactHero` (in `AccentBand`) | The closing CTA band. Its title and link are props. Used at the end of every page except contact, privacy and the error page. |
| `HomeHero` | The homepage's first screen: the offer, and a sentence with two blanks that starts the contact message. The logo at the right turns as it arrives. |
| `PageBand` | The header of every page but the homepage: heading, subtitle, and the page's drawing or billboard on the road. `compact` keeps it short on phones. |
| `AutomationCalculator` | The time estimate from the visitor's own numbers. Used on the homepage and inside `WorkflowBench`. |
| `WorkflowBench` | The full Automation Calculator, with all five examples, on the Systems Integration page only. Data lives in `utils/workflows.ts`; every number is labelled illustrative. |
| `MigrationChanges` (content component) | The Vue 2 to Vue 3 comparison inside the Buefy case study, used in Markdown as `::migration-changes`. |
| `ProofStat` | Large figure plus label. Always paired with a measurement date. |
| `PullQuote`, `CodeSample`, `CaseFigure` | Testimonials, code and captioned screenshots inside case studies and posts. |

## 6. Imagery and diagrams

- **Diagrams** are inline SVG built from tokens (`--surface-card`, `--color-border-strong`, `--color-accent`), so they follow the theme. They need `role="img"`, a `<title>` and a `<desc>`. Labels use the body face.
- **Screenshots** of client work go in `WorkItem`, `MediaFrame` or `CaseFigure` with real alt text and a caption that says what it shows and why it matters. Use only screenshots the client has approved.
- **Photography:** the site carries no photo of Wesley (removed at his request, 2026-12-07). Don't add one back without asking. No stock photos of people or "AI brains".
- **Avoid** glowing AI graphics, gradient blobs, glassmorphism, and generic dashboard mockups presented as real work.

## 7. Demonstrations vs client work

- Illustrative examples must be labelled as illustrations in visible text and use obviously fake data (`example.com`, invented names).
- Concept builds use `concept: true` and are labelled "Concept".
- Personal prototypes never appear as client projects.
