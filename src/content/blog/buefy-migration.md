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
updated: "2026-12-28"
coverImage: "/images/buefy-banner.png"
coverAlt: "Buefy logo above the line const buefy = vue + bulma, with the Vue and Bulma logos."
author: "wesdevpro"
---

<!--
TODO(wesley): if you measured bundle size or load time before and after the
port, add the numbers and how they were measured. The earlier "about 30%"
figure was removed because it had no source. Also confirm whether the Vue 3
documentation and migration guide are still outstanding; if so, say so.
-->

Vue 2 stopped getting security fixes on December 31, 2023. Buefy, the component library I now maintain, was built on it, so it had to move to Vue 3 to stay usable.

My co-maintainer [Kikuo Emoto](https://github.com/kikuomax) wrote nearly all of the Vue 3 code. I joined in 2023 and managed the project. I reviewed and published the work, converted some of the components to TypeScript, and brought it all back into the main Buefy project.

## What Changed in the Code

Buefy's components still use the Options API, wrapped in `defineComponent`, so each one stayed close to its Vue 2 version. That let us review the port one component at a time.

Most of the work came from Vue 3's breaking changes. Vue 3 folded `$listeners` into `$attrs` and changed how `v-model` works on components, so any component that forwarded events or bound a value needed its wiring rewritten. Several community plugins Buefy relied on were no longer maintained and never got Vue 3 versions, so they had to be replaced or removed.

::migration-changes
::

The Vue 3 codebase is written in TypeScript, type-checked with `vue-tsc`, and covered by unit tests in [Vitest](https://vitest.dev/). If a change alters how a component behaves, a test should fail before someone's app does.

## How Widely It Is Used

Buefy was downloaded about 1.99 million times in the twelve months to December 4, 2026, according to the npm registry. That count includes automated installs. A breaking change in a component library reaches every app that updates to it, so the migration had to be careful.

## If Your Own App Still Runs on Vue 2

The December 31, 2023 cutoff applies to any business app built on Vue 2. It still runs, but it no longer gets security fixes, and the libraries around it are dropping support. In my experience you can usually port it in small steps, with tests around the parts that matter most, instead of rewriting it.

The [Buefy case study](/work/buefy) covers the project in more detail.
