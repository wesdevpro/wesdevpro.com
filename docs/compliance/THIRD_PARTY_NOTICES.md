# Third-Party Notices

**Date:** 2026-12-07. The public copy of these notices is `src/public/third-party-notices.txt`, served at `/third-party-notices.txt`. Keep the two in step.

## Why this file exists

The production build minifies away the license comments that MIT and similar licenses ask to travel with the code. `src/dist/_nuxt/*.js` and `*.css` contain no copyright or license banners. Publishing the notices separately restores them. The font licenses already ship next to the fonts in `/fonts/licenses/`.

## Software shipped to visitors' browsers

These are the principal components. Versions are from `src/package-lock.json` as of this date.

| Component | Version | License | Copyright |
|---|---|---|---|
| Vue (`vue`, `@vue/*`) | 3.5.47 | MIT | Copyright (c) 2018-present, Yuxi (Evan) You |
| Nuxt (`nuxt`) | 4.7.1 | MIT | Copyright (c) 2016-present, Nuxt Team |
| Vue Router | 5.6.1 | MIT | Copyright (c) 2019-present, Eduardo San Martin Morote |
| Nuxt Content (`@nuxt/content`) | 3.17.0 | MIT | Copyright (c) Nuxt Project |
| Nuxt Color Mode (`@nuxtjs/color-mode`) | 4.2.0 | MIT | Copyright (c) Nuxt Team |
| Unhead (`unhead`, `@unhead/vue`) | 3.5.5 | MIT | Copyright (c) Harlan Wilton |
| ofetch, h3, destr, defu, hookable | various | MIT | Copyright (c) Pooya Parsa |
| Buefy | 3.5.0 | MIT | Copyright (c) 2017-2024 Buefy contributors |
| Bulma | 1.0.4 | MIT | Copyright (c) 2023 Jeremy Thomas |
| bulma-steps (styles embedded in Buefy) | n/a | MIT | Wikiki |
| SQLite WASM (`@sqlite.org/sqlite-wasm`) | 3.53.0-build1 | Apache-2.0 (wrapper); SQLite itself is public domain | SQLite authors |
| pako | 1.0.11 | MIT AND Zlib | Copyright (C) 2014-2017 Vitaly Puzrin and Andrei Tuputcyn |
| Font Awesome Free (CSS) | 7.x | MIT | Copyright Fonticons, Inc. |
| Font Awesome Free icons (drawn in `SiteIcon.vue`) | 7.x | CC BY 4.0 | Copyright Fonticons, Inc.; credited in `/third-party-notices.txt` |

## Fonts (served from `/fonts/`)

| Font | License | License file shipped |
|---|---|---|
| Inter | SIL OFL 1.1 | `/fonts/licenses/Inter-OFL.txt` |
| Space Grotesk | SIL OFL 1.1 | `/fonts/licenses/SpaceGrotesk-OFL.txt` |
| Inconsolata | SIL OFL 1.1 | `/fonts/licenses/Inconsolata-OFL.txt` |
| Font Awesome Free webfonts | SIL OFL 1.1 | `/fonts/licenses/FontAwesome-Free-LICENSE.txt` (added 2026-12-07) |

## Build-time only (not shipped)

These are used only to build the site, so none of their code reaches visitors and they need no notice:
- Sass
- ESLint
- Vite and Rollup
- lightningcss (MPL-2.0)
- caniuse-lite (CC-BY-4.0)

## Limitations

This list covers the principal packages, not every transitive module Rollup bundles. A complete, generated list would need a bundler license plugin, which means a new dev dependency (not added, by the project's no-new-dependencies rule). Revisit if a licensor asks or the dependency set changes materially.
