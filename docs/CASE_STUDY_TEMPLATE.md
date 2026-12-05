# Case Study Template

Copy this into `src/content/work/<slug>.md`. A case study needs about 600 words before it is ready (the `wesdevpro-style` density rule). Below that, keep `offline: true` until the gaps are filled. Write in first person and follow `.claude/skills/writing/SKILL.md`.

```markdown
---
name: Client or Project Name
description: "One or two sentences in the buyer's terms: what the business needed and what I built. Used as the card summary and meta description (170 characters or fewer)."
client: "Client Name"                 # omit for open source or personal work
sector: "Industry"                    # e.g. "Landscaping and land clearing"
liveUrl: "https://example.com"        # if public
repoUrl: "https://github.com/..."     # if public
date: "2026-01-31"                    # launch or engagement date
dateVerified: true                    # false hides the date if it's a placeholder
order: 3                              # position on /work and the homepage
featured: false                       # keyline on the /work card
concept: false                        # true = labelled "Concept", never client work
offline: true                         # remove once the content is ready
coverImage: "/images/work/<slug>/cover.webp"
screenshots:
  - "/images/work/<slug>/desktop.webp"
  - "/images/work/<slug>/mobile.webp"
stack: ["Nuxt", "Netlify"]            # technologies actually used
tags: ["website", "local-seo"]        # topics
stat:                                 # only a real, measured figure
  value: "40%"
  label: "fewer manual entries"
  asOf: "2026-03-01"
  source: "client's CRM report"
testimonial:                          # only a real quote, with permission
  quote: "..."
  author: "Name"
  business: "Business"
---

## The Problem

What the business was dealing with, in its terms. Who felt it, and what it cost in time, money or missed work.

## The Approach

How I decided what to build, and why. What I recommended against, if anything.

## Implementation

What I built and how it works, in plain English. Name the technology where it helps a reader judge the work.

## Technical Challenges

One or two real problems and how I solved them. Specifics beat adjectives.

## Business Value

What changed for the business day to day. Without numbers, describe the before and after honestly.

## Verified Outcomes

Only measured results, with dates and sources. If nothing has been measured, say so plainly.
```

## Checklist

- [ ] The client approved the screenshots, the name and any quote.
- [ ] Every number has a date and a source. There are no estimates presented as results.
- [ ] Images are WebP or AVIF, have alt text, and sit under `public/images/work/<slug>/`.
- [ ] It's at least 600 words, and `offline` has been removed.
- [ ] It's added to the related service page's `relatedWork` list.
- [ ] `npm run check` passes.
