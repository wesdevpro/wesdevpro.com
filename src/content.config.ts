import { readdirSync, readFileSync } from "node:fs";
import { defineContentConfig, defineCollection } from "@nuxt/content";
import { z } from "zod";

// Work entries with `offline: true` stay out of the collection. Nuxt Content
// publishes every entry of a collection, with its full text, in
// /__nuxt_content/<collection>/sql_dump.txt, so hiding one in a page isn't enough.
const workDir = new URL("./content/work/", import.meta.url);
const offlineWork = readdirSync(workDir)
  .filter((file) => file.endsWith(".md"))
  .filter((file) => {
    const frontmatter = readFileSync(new URL(file, workDir), "utf8").split(/^---\s*$/m)[1] ?? "";
    return /^offline:\s*true\b/m.test(frontmatter);
  })
  .map((file) => `work/${file}`);

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      source: "blog/*.md",
      type: "page",
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        // One of the content categories in docs/CONTENT_ROADMAP.md. Optional so
        // older posts keep validating.
        category: z.enum([
          "AI for small businesses",
          "Business automation",
          "Website strategy",
          "Software engineering",
          "Open source",
          "Business technology",
          "Behind the build",
        ]).optional(),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(), // feeds BlogPosting dateModified
        coverImage: z.string().optional(),
        coverAlt: z.string().optional(), // describes coverImage in the share tags
        author: z.string(),
      }),
    }),
    work: defineCollection({
      source: { include: "work/*.md", exclude: offlineWork },
      type: "page",
      schema: z.object({
        name: z.string(),
        description: z.string().optional(),
        client: z.string().optional(), // omit for non-client work (Buefy) — never guess
        sector: z.string().optional(),
        tags: z.array(z.string()).optional(), // topic tags, rendered mono on cards
        stack: z.array(z.string()).optional(), // technologies actually used, shown as the "Stack" row on the case study
        date: z.coerce.date(),
        dateVerified: z.boolean().optional(), // set false when `date` is a known placeholder — render code hides the date instead of showing an unverified value; omitted/true = render normally
        order: z.number().optional(), // explicit sort key: 1 = Imagine Land Works, 2 = Buefy, 3 = BlueBird Theatre
        concept: z.boolean().optional(), // drives the "Concept" label on the card + case-study page for non-delivered work
        offline: z.boolean().optional(), // set true to leave an entry out of the build (its page 404s) without deleting the content — e.g. a concept build that isn't actually live/finished yet
        repoUrl: z.string().optional(), // client work may have no public repo
        liveUrl: z.string().optional(), // the deployed site, if it's public — surfaced as a clear link, not buried in body prose
        coverImage: z.string().optional(),
        coverWidth: z.number().optional(), // pixels; 1600x900 when left out
        coverHeight: z.number().optional(),
        coverAlt: z.string().optional(), // describes coverImage; without it the project name is used
        screenshots: z.array(z.string()).optional(),
        testimonial: z.object({
          quote: z.string(),
          author: z.string(),
          business: z.string().optional(),
        }).optional(), // entire object optional — never author a placeholder quote
        collaborators: z.array(z.string()).optional(),
        stat: z.object({
          value: z.string(),
          label: z.string(),
          asOf: z.coerce.date().optional(), // when the figure was measured; always shown next to it
          source: z.string().optional(), // where the figure came from, e.g. "npm registry"
        }).optional(), // one real, structured headline figure for the proof tile, never a placeholder value
        secondaryStat: z.object({
          value: z.string(),
          label: z.string(),
        }).optional(), // a smaller companion figure, same measurement date and source as `stat`
      }),
    }),
    services: defineCollection({
      source: "services/*.md",
      type: "page",
      schema: z.object({
        title: z.string(),
        headline: z.string().optional(), // business-focused H1 on /services/<slug>
        summary: z.string().optional(), // one-sentence outcome, used on cards and in meta descriptions
        seoTitle: z.string().optional(), // <title> for /services/<slug>, without the site suffix
        whoFor: z.string().optional(),
        includes: z.array(z.string()).optional(), // typical deliverables
        excludes: z.array(z.string()).optional(),
        priceFactors: z.string().optional(), // what makes this service cost more, never an amount
        faq: z.array(z.object({
          question: z.string(),
          answer: z.string(),
        })).optional(),
        relatedWork: z.array(z.string()).optional(), // work entry paths, e.g. "/work/buefy"
        startingPrice: z.string().optional(), // omit entirely, never a literal placeholder string
        order: z.number().optional(),
      }),
    }),
    authors: defineCollection({
      source: "authors/**.json",
      type: "data",
      schema: z.object({
        name: z.string().optional(),
        avatar: z.string().optional(),
        github: z.string().optional(),
        url: z.string().optional(),
      }),
    }),
  },
});
