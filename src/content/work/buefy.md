---
name: Buefy
description: "Buefy is a free library of parts for building web applications. I'm the lead maintainer. I managed its move to Vue 3, and Kikuo Emoto wrote nearly all of the code."
tags: ["open-source", "vue3", "buefy", "migration"]
date: "2025-09-07"
dateVerified: true
order: 2
repoUrl: "https://github.com/buefy/buefy"
coverImage: "/images/buefy-banner.png"
coverWidth: 950
coverHeight: 500
coverAlt: "Buefy logo above the line const buefy = vue + bulma, with the Vue and Bulma logos."
collaborators: ["kikuo", "buefy-vue3-development-team"]
stack: ["Vue 3", "TypeScript", "Bulma", "Sass", "Rollup", "Vitest"]
stat:
  value: "19.7M"
  label: "npm downloads, all-time, including automated installs"
  asOf: "2026-12-04"
  source: "npm registry"
secondaryStat:
  value: "1.99M"
  label: "npm downloads, past 12 months"
---

<!--
stack: verified against buefy/buefy package.json, 2026-12-05.
stat and secondaryStat: measured from the public npm downloads API
(api.npmjs.org), summed across 18-month windows because the API caps a single
range at 18 months. The earlier "2.8M all-time" figure was one 18-month window,
not the total. Re-measure and update `asOf` before changing these numbers.
-->

Buefy gives developers ready-made buttons, forms, tables, dialogs, and other interface pieces for web applications. It is free, open source, and has been around since 2017. I'm its lead maintainer.

It isn't client work. It is the best public record of how I look after software that other people depend on, because every change is on GitHub for anyone to read.

If your staff rely on a system every day, you need the same care: change it in small steps, test each one, and keep the parts that already work.

## The Problem

Buefy was built for Vue 2, a framework that stopped getting security fixes at the end of 2023. Vue 3 changed enough of the internals that libraries written for Vue 2 stopped working. Without a new version, every application using Buefy would have been stuck on an unsupported framework or facing a rewrite of its interface.

## Moving to Vue 3

The credit for the code belongs mostly to my co-maintainer, [Kikuo Emoto](https://github.com/kikuomax). He started the Vue 3 version in April 2021 and wrote nearly all of it, including the component tests and most of the conversion to TypeScript. The work happened in public, in the [buefy-next repository](https://github.com/ntohq/buefy-next).

I joined in July 2023, mostly as project manager, with some development. I published the packages that developers installed, set up the tests to run on every pull request, and reviewed [more than 200 pull requests](https://github.com/ntohq/buefy-next/pulls?q=is%3Apr+reviewed-by%3Awesdevpro+-author%3Awesdevpro). I also converted six of the components to TypeScript. Several other contributors sent fixes along the way.

The components kept their old structure, and the way developers use them stayed as close to the Vue 2 version as possible. A team upgrading its application had less of its own code to change.

::migration-changes
::

The Vue 3 version first shipped as a separate package in July 2023, so people could try it without risking a working application. In June 2025 I brought that work back into the main Buefy project, where it replaced the old version.

## Try It

::buefy-demo
::

## Keeping It Working

Most of the job comes after the big release. There were twenty 3.x releases on npm between August 2025 and December 28, 2026, and most of the changes in them are small repairs like this one.

If someone closed a dialog and reopened it right away, every dialog on the page could stop working until they reloaded it. The button did nothing, and the page could no longer be scrolled. The closing animation was finishing twice, and the second finish removed the dialog that had just been reopened.

[The fix, on GitHub](https://github.com/buefy/buefy/pull/4442), was a few lines. I also added three tests that fail without it, so the same bug can't come back unnoticed. The library had about 1,000 automated tests when that change went in.

## The Numbers

| Measure                       | Value                                         |
| ----------------------------- | --------------------------------------------- |
| npm downloads, all-time       | 19.7M (as of Dec 4, 2026)                     |
| npm downloads, past 12 months | 1.99M (Dec 5, 2025 to Dec 4, 2026)            |
| Source code                   | [buefy/buefy](https://github.com/buefy/buefy) |

Download counts come from the public npm registry. They include automated installs, so they show how widely the package is installed, not how many people use it. The all-time figure covers the library's full history, including the years before I became a maintainer.

I wrote about the technical side in [Migrating Buefy from Vue 2 to Vue 3](/blog/buefy-migration).
