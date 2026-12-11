# Vendored: Decap CMS

The content manager at `/admin/` runs Decap CMS from files in this folder. It
is not an npm dependency of the site, and nothing in the public site loads it.

| | |
|---|---|
| Package | `decap-cms` |
| Version | **3.19.0** (exact; never `latest` or a range) |
| Published | 2026-12-03 |
| Source | https://registry.npmjs.org/decap-cms/-/decap-cms-3.19.0.tgz |
| Tarball integrity (npm `dist.integrity`) | `sha512-YEoz7xv9WPxM+T6ZAeV2/3axyChLyZQn9/od1HC1EFV2PtGI+uSfC995VVZmhd3RD+xV00CxEB8QO2T3VUgRXQ==` (recomputed from the downloaded file: match) |
| Tarball shasum | `6fb6835f71a21774a3181dcad5675ba65f42c92c` |
| `decap-cms.js` SHA-256 | `3f9252c1f45ed0ec9d7dcffc1fd3bc9427f311ecb66276d88645928f20773137` |
| License | MIT (`decap-cms.js.LICENSE.txt` lists the bundled packages' notices) |
| Vendored on | 2026-12-11 |

## What is here, and why all of it

`decap-cms.js` is code-split. It loads 94 chunks (`<n>.decap-cms.js`) and two
WebAssembly image encoders (`*.wasm`) on demand, from the folder the script
itself was loaded from, so they all live next to it. Source maps
(`*.map`, about 53 MB) are left out. `cms.js` and its chunks are an alias build
of the same code and are left out too.

`index.html` and `config.yml` are ours, not Decap's.

## Security review (2026-12-11)

3.19.0 is the first release with none of the advisories published against
Decap in its repository:

| Advisory | Severity | Fixed in |
|---|---|---|
| GHSA-x5xc-5mj7-9vvw, CSS injection through entry-card images | low | 3.19.0 |
| GHSA-h6vp-4qr8-gvh5, login CSRF in the OAuth callback | medium | 3.19.0 |
| GHSA-qf66-gqh8-qvrh, stored XSS through SVG preview | medium | 3.17.3 |
| GHSA-fmjm-vjmx-5xhq, JavaScript front matter executed | high | 3.17.2 |
| GHSA-38w6-4fqr-x68q, unsanitized HTML in previews | high | 3.13.0 |
| GHSA-jm5q-pq3r-26g9, Bitbucket token in a URL | low | 3.16.0 |
| GHSA-xp8g-32qh-mv28 / CVE-2025-57520, preview XSS | medium | 3.13.0 (same fix as GHSA-38w6) |

The local proxy has its own critical advisories (GHSA-g884-37w2-8475 and
GHSA-5rrq-v82w-qpfr). Use `decap-server@3.12.0` or later, never an unpinned
`npx decap-server`. See docs/CMS.md.

Since 3.18.0 the CMS runs under a Content Security Policy without
`'unsafe-eval'` (it skips config schema validation and logs a warning).

## Upgrading

1. Read the release notes and the repository's security advisories
   (https://github.com/decaporg/decap-cms/security) for every version between
   this one and the target.
2. Download the exact tarball, check it against `dist.integrity` from
   `https://registry.npmjs.org/decap-cms/<version>`, and unpack it into an
   empty scratch folder. Do not run anything from it.
3. Replace `decap-cms.js`, every `<n>.decap-cms.js`, the `*.wasm` files and
   `decap-cms.js.LICENSE.txt` here. Delete chunks the new version no longer
   has.
4. Update this file and `src/public/third-party-notices.txt`.
5. Run the CMS against a fixture copy of the repository (docs/CMS.md, local
   editing) and repeat the unchanged-save check before merging.
