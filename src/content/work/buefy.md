---
name: Buefy
description: "Open source Vue component library. I'm the lead maintainer and led its migration from Vue 2 to Vue 3."
tags: ["open-source", "vue3", "buefy", "migration"]
date: "2025-09-07"
order: 2
featured: true
repoUrl: "https://github.com/buefy/buefy"
coverImage: "/images/buefy-banner.png"
collaborators: ["kikuo", "buefy-vue3-development-team"]
stack: ["Vue 3", "TypeScript", "Bulma", "Sass", "Rollup", "Vitest"] # verified against buefy/buefy package.json, 2026-12-05
# Measured from the public npm downloads API (api.npmjs.org), summed across
# 18-month windows because the API caps a single range at 18 months. The
# earlier "2.8M all-time" figure was one 18-month window, not the total.
# Re-measure and update `asOf` before changing these numbers.
stat:
  value: "19.7M"
  label: "npm downloads, all-time"
  asOf: "2026-12-04"
  source: "npm registry"
secondaryStat:
  value: "1.97M"
  label: "npm downloads, past 12 months"
---

I'm the lead maintainer of Buefy, an open source component library that gives Vue developers ready-made buttons, forms, tables, dialogs, and other interface pieces styled with Bulma. I led its migration from Vue 2 to Vue 3 as part of the [buefy-vue3-development-team](https://github.com/buefy/buefy-vue3-development-team), working alongside co-maintainer Kikuo Emoto.

This isn't client work, but it is the clearest public evidence of how I handle software that other people depend on.

## The Problem

Vue 2 reached the end of its official support at the end of 2023, and Vue 3 changed enough of the framework's internals that libraries built for Vue 2 stopped working. Buefy was being installed more than a million times a year at that point, and the teams behind those installs needed a path forward that didn't mean rewriting their own interfaces from scratch.

Staying on Vue 2 would have left those projects stuck on an unsupported framework, so the library had to move. The hard part was moving it without breaking the applications already in production.

## The Approach

I worked in phases rather than attempting one large rewrite. I started by auditing every component to find the ones that relied on Vue 2 patterns that no longer exist, such as deprecated lifecycle hooks and the old way of passing listeners and attributes through components. That audit set the order of the work, because the components with the most breaking changes needed the most testing.

I refactored components to Vue 3's Composition API where it made the code easier to maintain, and kept the public API as close to the Vue 2 version as possible so developers upgrading their apps had less to change.

## Implementation

The library is written in TypeScript and Vue 3, styled with Bulma and Sass, bundled with Rollup, and tested with Vitest. Some third-party packages Buefy depended on were never updated for Vue 3, so I either upgraded them, forked them, or replaced them with small internal implementations.

I used automated component tests throughout, so each refactor could be checked against the expected behavior instead of by eye. That safety net is what made it possible to change a large codebase in small steps.

## Technical Challenges

Vue 3 changed how attributes and event listeners flow through components, and several of Buefy's patterns simply had no direct equivalent. Those had to be redesigned rather than translated line by line, while keeping the behavior developers relied on.

Backward compatibility was the constant constraint. Every change had to be weighed against the applications already using the library, because a careless update to a shared library breaks other people's software, not just your own.

## What It Shows

For a business, the relevant part isn't Vue. It is the habit of changing software that is already in use without breaking the people who depend on it. That is the same problem a business faces when it modernizes a system its staff rely on every day, and I approach client work the same way: audit first, change in small tested steps, and keep the parts that work.

## Verified Outcomes

Buefy now runs natively on Vue 3, without the Vue 2 compatibility shims the project relied on before. When I wrote up the migration, initial load times had dropped by about 30% compared with the Vue 2 version.

| Metric                        | Value                                         |
| ----------------------------- | --------------------------------------------- |
| npm downloads, all-time       | 19.7M (as of Dec 4, 2026)                     |
| npm downloads, past 12 months | 1.97M (Dec 5, 2025 to Dec 4, 2026)            |
| Migration                     | Vue 2 to Vue 3                                |
| Role                          | Lead maintainer                               |
| Repository                    | [buefy/buefy](https://github.com/buefy/buefy) |

Download counts come from the public npm registry and include automated installs, such as continuous integration builds, so they measure how widely the package is installed rather than a count of individual developers. The all-time figure covers the library's full history, including the years before I became a maintainer.

I wrote about the technical details in [Migrating Buefy from Vue 2 to Vue 3](/blog/buefy-migration).
