---
name: wesdevpro-conversion-optimization
description: Improve how wesdevpro.com turns visitors into qualified project inquiries — the one conversion, its path, what may and may not be measured, and which persuasion tactics the brand allows. Use when reviewing or changing calls to action, the contact form, page flow, service-page structure, proof placement, analytics, lead tracking, or when asked about conversion rate, leads, or inquiries.
---

# Conversion optimization

Generic CRO advice assumes a SaaS funnel, event tracking, and enough traffic to A/B test. None
of that holds here. This skill is the frame that general advice (the `cro` skill, whose
`references/form.md` is the useful part for a single contact form) has to pass through before
it reaches the site.

## The model

- **One conversion:** a qualified project inquiry from a small-business owner. Its headline
  metric is qualified inquiries per month, then inquiry-to-project rate. Traffic is not the
  goal.
- **One path:** any page → "Start a Project ->" → `/contact` → an email composed in the
  visitor's own mail app (`mailto:`), with a copy-and-send fallback. No backend stores
  anything. `?service=<slug>` and `?need=` preselect fields.
- **Message order** on any page: outcome, how, proof, risk reversal, action
  (`docs/BRAND_GUIDELINES.md`, section 2).
- **Proof that exists:** Buefy maintainership with dated download figures, professional
  fintech engineering, the Imagine Land Works site. Nothing else is available until Wesley
  supplies it.

## Measurement

| Allowed today | Source |
|---|---|
| Page views, referrers, `/contact` visits as a share of visits, real-user Core Web Vitals | Cloudflare Web Analytics (cookieless) |
| Queries, impressions, click-through rate | Google Search Console |
| Inquiries, their service, `Heard about me via:` and `Came from:` lines | The inbox, logged in a copy of `docs/inquiry-log-template.csv` |

Cloudflare Web Analytics records no custom events, so there is no click or form-submit
tracking, and none can be added by reaching for GA4, GTM, a pixel, a heatmap, or session
replay: each would break the CSP, fail `npm run check`, and require a consent decision
(`docs/compliance/MAINTENANCE_CHECKLIST.md`). Recommend one only as an owner decision with
those costs stated.

Traffic is too low for a statistically valid A/B test. A change is judged before and after,
over a stated window, by inquiry count and quality, and reported as an observation, with no
claimed lift percentage.

## Steps for a review

1. State the page's job and the visitor's question on arrival. Read `docs/SEO_STRATEGY.md`
   for the page's intent and `docs/BUSINESS_GROWTH_ROADMAP.md` for what is deliberately not
   offered yet.
2. Walk the path as a visitor at 390px and at desktop: is the next step visible without
   hunting, does its label say where it goes, does the page answer the objection before
   asking for the action?
3. Check each item under **Levers**. Record findings as page, element, the visitor's problem,
   the change, and how it would be judged.
4. Rank by expected effect on qualified inquiries against effort, and separate changes that
   need new content or a business decision from Wesley (`TODO(wesley)`) from those that are
   ready to make.
5. Implement only the ready ones that were asked for, through `wesdevpro-style`, `writing`,
   and the gates in `wesdevpro-production-readiness`.

Done when every finding names its evidence and its judging method, and no recommendation
depends on a fact, an offer, or a tracking capability that does not exist.

## Levers

- **CTA clarity:** one primary action per view, the label "Start a Project ->" or a specific
  destination, and a service-preselecting link where the page is about one service.
- **Friction:** the form asks for three required fields. Adding a required field needs a
  reason stronger than curiosity; the mailto handoff is the largest known friction, and its
  replacement is a roadmap item, not a quick fix.
- **Risk reversal:** written scope before work, the client owns code and accounts, built to
  be handed over. These are real and belong near the action.
- **Proof placement:** a dated, sourced figure or a real case study next to the claim it
  supports, with `ProofStat` or `CaseStudyCard`.
- **Objections:** answered in prose or in the `/services` FAQ, in the buyer's terms.
- **Qualification:** copy that helps a poor-fit visitor self-select out is working, not
  leaking.
- **Speed and trust signals:** already at baseline; protect them
  (`wesdevpro-production-readiness`).

## Not available

Fabricated or paraphrased testimonials, invented client counts or results, logos without
permission, countdown timers, false scarcity ("2 spots left"), fake "as seen in", exit-intent
or entry popups, chat widgets, auto-playing media, pre-checked consent, dark-pattern
decline labels, guarantees or reply times Wesley has not committed to, and prices that are
not decided. When general CRO advice calls for one of these, the honest equivalent is a real
fact placed better, or a marked gap.
