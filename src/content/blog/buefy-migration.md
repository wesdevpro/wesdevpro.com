---
title: "Migrating Buefy from Vue 2 to Vue 3"
description: "What moving Buefy, an open source Vue component library, from Vue 2 to Vue 3 involved, and what it means if your own app still runs on Vue 2."
tags:
  - "Buefy"
  - "Vue 3"
  - "Migration"
  - "Open source"
category: "Open source"
date: "2025-09-07"
updated: "2026-12-07"
coverImage: "/images/buefy-banner.png"
author: "wesdevpro"
# TODO(wesley): if you measured bundle size or load time before and after the
# port, add the numbers and how they were measured. The earlier "about 30%"
# figure was removed because it had no source. Also confirm whether the Vue 3
# documentation and migration guide are still outstanding; if so, say so in
# "Where It Stands".
---

Vue 2 reached end of life on December 31, 2023, which meant no more security fixes or browser compatibility updates for anything still built on it. Buefy, the Bulma-based component library I now maintain, was one of those things, so moving it to Vue 3 stopped being optional and became the only way to keep it usable. My co-maintainer [Kikuo Emoto](https://github.com/kikuomax) wrote nearly all of the Vue 3 code. I joined in 2023 and managed the project: I reviewed and published the work, converted some of the components to TypeScript, and brought it all back into the main Buefy project. This post covers what the port involved.

## What Changed in the Code

Buefy's components still use the Options API, wrapped in `defineComponent`, so each one stayed close to its Vue 2 version instead of being rewritten from scratch. That made the port something we could review one component at a time, which matters in a library where every component is someone else's dependency.

Most of the real work came from Vue 3's breaking changes. Vue 3 folded `$listeners` into `$attrs` and changed how `v-model` works on components, so any component that forwarded events or bound a value needed its wiring rewritten, not just renamed. Several community plugins Buefy relied on had stopped being maintained and never got Vue 3 versions, so they had to be replaced or removed.

::migration-changes
::

The Vue 3 codebase is written in TypeScript, type-checked with `vue-tsc`, and covered by unit tests in [Vitest](https://vitest.dev/). Those tests are what make a change like this safe to ship, because when a refactor changes how a component behaves, a test fails before someone's app does.

## Where It Stands

People still depend on Buefy: it was installed about 1.97 million times in the twelve months to December 4, 2026, according to the npm registry. That number is the reason the migration had to be careful. A breaking change in a component library doesn't break one site; it breaks every app that updates to it.

## If Your Own App Still Runs on Vue 2

The same end-of-life date applies to any business app built on Vue 2. It still runs, but it no longer gets security fixes, and the libraries around it are dropping support one by one. In my experience, moving it is usually a port rather than a rewrite, done in small steps with tests around the parts that matter most.

If that describes software your business depends on, it's the kind of work I take on through [custom software](/services/custom-software). The [Buefy case study](/work/buefy) covers the project in more detail.
