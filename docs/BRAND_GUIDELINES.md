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

Publish only what exists today. Future directions such as maintenance plans, packages, SaaS and additional team members live in [BUSINESS_GROWTH_ROADMAP.md](BUSINESS_GROWTH_ROADMAP.md) until they are real.

## 2. Messaging

### Headline evaluation (homepage H1)

| Option | Clarity | Differentiation | Conversion | Notes |
|---|---|---|---|---|
| "Technology that moves your business forward." (brief's suggestion) | Low | Low | Low | It doesn't say what is built or for whom, and could be any IT firm. |
| "I build AI tools and automation for small businesses." (previous) | High | Medium | Medium | It leads with "AI", which the owner chose not to sell as a standalone service, and it attracts tire-kickers. |
| "Custom software, integrations, and websites for small businesses." | High | Low | Medium | Accurate but reads as a list of services. |
| **"I build software that takes the repetitive work off your team's plate."** | High | High | High | **Selected.** It names the outcome buyers feel, keeps the first-person founder signal, and covers software, integration and AI without jargon. |

**Supporting line (selected):** "Custom tools, connections between the systems you already use, and websites that bring in inquiries. You work directly with me, a professional software engineer and the lead maintainer of Buefy."

The brief's line stays useful as an internal north star, but not as copy.

### Message hierarchy

1. **Outcome:** less repetitive work, connected systems, more inquiries.
2. **How:** custom software, systems integration, web development.
3. **Proof:** Buefy maintainership (dated download figures), professional engineering, the Imagine Land Works site.
4. **Risk reversal:** written scope first, you own everything, built to be handed over.
5. **Action:** "Start a Project ->".

### AI messaging rule

AI is a tool I use, not a product I sell. Mention it inside services and examples, always with these two promises: a person approves AI output before it is sent or saved, and sensitive data stays out unless the task needs it. Never say "AI-powered" as a badge.

## 3. Voice

These rules apply alongside `.claude/skills/writing/SKILL.md` and `wesdevpro-style/references/voice.md`:

- **First person singular**, always. Direct address ("you") for the reader.
- **Plain English.** Explain it the way you would to a business owner across a table. Name the technology only when it helps the buyer decide.
- **Understated.** No hype, no exclamation marks, no superlatives, no emoji.
- **Complete sentences,** of medium length. No fragment bullet lists in prose.
- **No em dashes** in anything a visitor reads. Use commas, colons, semicolons or two sentences. `npm run check` enforces this.
- **Title Case** for headings, nav and buttons. Sentence case for body and subtitles.
- **CTAs** use the ASCII arrow: "Start a Project ->", "Read the Case Study ->".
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
| Color | Paper (warm off-white, about 75%), ink (near-black and logo navy, about 20%), teal accent (about 5%, concentrated). Light and dark themes come from one token set. |
| Type | Space Grotesk for headings, Inter for body and UI, Inconsolata for labels, metadata, code and one emphasis word per page. No fourth face. |
| Signatures | (1) teal `/` UPPERCASE mono eyebrow on every section; (2) 2px top keyline on featured cards. No third signature. |
| Surfaces | Flat, 1px hairline borders, radii of 3, 6 and 10px, no gradients except the media placeholder. |
| Motion | 140 to 240ms, `cubic-bezier(0.2,0,0,1)`, no loops, no parallax. Reduced motion is respected. |
| Icons | Font Awesome, functional only. |

## 5. Component inventory

| Component | Use |
|---|---|
| `SectionHeader` | Eyebrow, title and subtitle at the top of a section. Its `title-id` prop lets a `<section aria-labelledby>` reference it. |
| `SplitSection`, `.wrap`, `.split`, `.ruled` | Page layout on the 12-column grid (1280px). `SplitSection` puts the section heading in the left four columns, sticky on desktop, and content in the right eight. `.ruled` is a hairline-separated list. Mix split and full-width sections so pages don't repeat one composition. |
| `.label` / `.label--accent` (global class) | Small mono uppercase metadata label (field names, statuses, captions). Use it instead of re-declaring mono, uppercase and tracking in scoped CSS. |
| `SiteBreadcrumbs` | Visible trail and `BreadcrumbList` schema from one `items` prop. Used on service, case-study and blog pages. |
| `ServiceRows` | Numbered, ruled service rows (home and /services) read from the services collection. |
| `ProblemSolutionList` | Ruled two-column problem and fix list (service pages). Prefer it to card grids. |
| `ProcessSection` | The 6-step engagement process. |
| `FaqSection` | Disclosure FAQ, with answers of 40 to 80 words. |
| `CaseStudyCard`, `MediaFrame` | Work listings. |
| `ContactHero` (in `AccentBand`) | The closing CTA band. Its title, subtitle and link are props. Used at the end of home, services, work and blog index pages. |
| `NextStepPanel` | The closing CTA on case studies and blog posts, with related service links and a service-preselecting contact link. |
| `AutomationCalculator` | The time estimate from the visitor's own numbers. Used on the homepage and inside `WorkflowBench`. |
| `WorkflowBench` | Service page demonstration: pick a job, step through it, and enter your own numbers to see the time it costs. Data lives in `utils/workflows.ts`; every number is labelled illustrative. |
| `MigrationChanges` (content component) | The Vue 2 to Vue 3 comparison inside the Buefy case study, used in Markdown as `::migration-changes`. |
| `ProofStat` | Large figure plus label. Always paired with a measurement date. |
| `ArticleHeader`, `PullQuote`, `Standfirst`, `Figure`, `Sidenote`, `DataTable`, `CodeSample` | Editorial furniture for case studies and posts. |

## 6. Imagery and diagrams

- **Diagrams** are inline SVG built from tokens (`--surface-card`, `--color-border-strong`, `--color-accent`), so they follow the theme. They need `role="img"`, a `<title>` and a `<desc>`. Labels use the mono voice.
- **Screenshots** of client work go in `MediaFrame` with real alt text and a caption that says what it shows and why it matters. Use only screenshots the client has approved.
- **Photography:** the site carries no photo of Wesley (removed at his request, 2026-12-07). Don't add one back without asking. No stock photos of people or "AI brains".
- **Avoid** glowing AI graphics, gradient blobs, glassmorphism, and generic dashboard mockups presented as real work.

## 7. Demonstrations vs client work

- Illustrative examples must be labelled as illustrations in visible text and use obviously fake data (`example.com`, invented names).
- Concept builds use `concept: true` and are labelled "Concept".
- Personal prototypes never appear as client projects.
