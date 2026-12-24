---
name: wesdevpro-content-deslop
description: Audit existing wesdevpro.com copy for generated-sounding prose, banned vocabulary, unsupported claims, repetition and keyword stuffing, and fix it in Wesley's voice. Use when asked to deslop, tighten, fact-check or audit page copy, service pages, case studies, blog posts, meta descriptions or headings, and after any copy has been generated.
---

# Content deslop

The `writing` skill says how to draft; `docs/BRAND_GUIDELINES.md` holds the banned vocabulary
and the positioning. This skill is the audit pass over copy that already exists. It reads every
visitor-facing string in scope, including the ones outside the prose: `useSeoMeta` titles and
descriptions, frontmatter `description`/`summary`/`seoTitle`, alt text, captions, button labels,
FAQ answers, and JSON-LD text.

## Steps

1. Load `writing` and section 3 of `docs/BRAND_GUIDELINES.md`. Their lists are the source of
   truth; search for the words they ban rather than a list copied here.
2. **Mechanical sweep** over the files in scope (`src/content/**`, `src/app/pages/**`,
   `src/app/components/**`):
   - every banned word and phrase from the brand guidelines, case-insensitive;
   - em dashes in visitor-facing text (code comments are exempt);
   - exclamation marks, emoji, "we"/"our" as the business voice, third-person "Wesley";
   - an arrow (`→` or `->`) on a link or button; "Learn more", "Click here", "Get started" as labels.
3. **Claim audit.** List every factual claim: numbers, dates, client names, outcomes, stack
   details, credentials, prices, reply times, guarantees. Each one needs a source in the repo
   (a case study, `docs/QA_REPORT.md`, a dated figure with its origin) or a public one that
   was actually checked. An unsourced claim becomes `[TODO]` or `TODO(wesley)`, never a
   softer-sounding version of the same claim.
4. **Read-aloud pass**, paragraph by paragraph, for the tells below.
5. Rewrite only what failed. Keep the meaning, keep the facts, keep the length within the
   density minimums in `wesdevpro-style`. A section that is thin because the content does not
   exist is reported, not padded.
6. Re-run the sweep on the result, then `npm run check` after a generate
   (`wesdevpro-production-readiness`).

Done when the sweep returns nothing, every claim is sourced or marked, and each rewritten
passage still says what the original meant.

## Tells

| Tell | Rewrite toward |
|---|---|
| A heading that previews or pronounces ("Why It Matters", "The Bottom Line", "Key Takeaways") | A heading that names the thing the section is about |
| Three short sentences in a row for punch; a one-line paragraph as a drumbeat | One medium sentence with the connection stated |
| "Not just X, but Y"; "It's not about X. It's about Y." | Say Y |
| A triplet of adjectives or benefits | The one that is true and specific |
| An opening that restates the title; a closing that summarizes and uplifts | Start at the point; stop at the last real one |
| Fragment bullets standing in for an argument | Sentences joined by "because", "so", "which meant" |
| The same benefit phrased three ways across a page, or the same sentence on two pages | One statement, in the place it matters most |
| A keyword repeated where a pronoun would read naturally; a location or service name wedged into a heading | Natural wording; the `seo` skill's title and description rules |
| A claim with no number, date or example behind it ("improves efficiency") | The specific thing that changed, or cut it |
| Hedges and intensifiers: genuinely, truly, really, simply, just, very | Delete |
| Agency plural, hype, luxury register | Business or "you" as the subject, "I" for accountability, plain, understated |
| An "AI-powered" badge or AI as the headline | The AI messaging rule in the brand guidelines |

## Never

Invent a testimonial, client, metric, credential, price, guarantee or reply time, or reword a
real quote. Label an illustration or concept build as client work. These are the fabrications
the brand cannot survive; when the content is missing, the output is a marked gap.

## Keep

Dry understatement, a plainly stated judgment, an admitted unfinished edge, a long sentence that
carries real reasoning, and Title Case headings are the voice, not slop. First-person "I" in a
meta description is correct here even where a generic style guide objects.
