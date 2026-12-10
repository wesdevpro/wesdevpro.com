# Design Strategy

## Direction: the engineer's notebook

The site should read like the working notes of one careful engineer: ruled, asymmetric and specific, with real material (dated figures, real case studies, workflows you can step through) instead of marketing furniture. The brand system already describes this. It has a paper, ink and teal palette, three typographic voices, the teal `/` mono eyebrow, the 2px keyline, and an asymmetric 12-column grid in `tokens.css` that the pages never used. This pass puts that grid to work and removes the template habits that crept in around it.

### What changes

1. **Use the full canvas.** Sections move from a 960px centered column to the 1280px grid (`--grid-max`). Reading sections use a split layout: the eyebrow and heading sit in a left column (4 of 12) that stays in view on desktop, and the content sits in the right 8. Hero, demonstration and work sections run full-width, so the pages don't all share one composition.
2. **Ruled rows, not card grids.** Services, credentials and process steps become ruled rows with mono labels. Cards remain only where there is media (case studies).
3. **A shorter homepage with one storyline.** The homepage goes from eleven sections to seven: offer, verifiable proof, the problem and a demonstration you control, services, real work, how an engagement runs, contact. Sections that repeated each other (problems, fit guide, why me, founder) are folded in.
4. **One flagship interaction.** The workflow bench: pick a common workflow, step through what happens, and enter your own volume and minutes to see the time it costs today and after, with every assumption and the arithmetic visible. It is labelled as an illustrative estimate, and it links to the matching service and to the contact form with that service preselected.
5. **Mobile designed, not compressed.** Single column, headings above content, ruled rows that read well at 375px, and touch targets of at least 44px.

### What stays fixed

The logo and every brand asset; the palette, the three typefaces, the eyebrow and keyline signatures; both themes; the homepage headline and supporting line; the contact form's fields and submit target; URLs, metadata, structured data, the CSP and Cloudflare Web Analytics.

### Principles

- Proof before persuasion. Dated figures, named open source, real client work. Simulations are always labelled.
- Every interaction explains something and works by keyboard, touch and reduced motion.
- No new hues, gradients, typefaces, decorative motion or dependencies.
- Copy follows `docs/BRAND_GUIDELINES.md`: first person, plain English, understated.

### Alternatives considered

- **Dark, full-bleed "technical" theme as default.** Rejected: it reads as a developer-tool startup, not a partner for a small business, and the light paper theme is part of the brand.
- **Several smaller widgets across the homepage.** Rejected in favour of one complete demonstration; more widgets would be entertainment, not explanation.
- **Keeping the 960px column and polishing details.** Rejected: the narrow column is the main reason pages felt templated at desktop sizes.

### Motion

Interface feedback is 140 to 240ms on `--ease-standard`. The workflow bench advances only when the visitor clicks. Nothing loops, and reduced motion removes transitions entirely.
