# Content manager (Decap CMS)

> **Status (2026-12-31): ready for a first login.** The page's own security
> policy, the smaller GitHub permission and lossless saving are in place. The
> OAuth app, the Netlify provider and branch protection are owner steps: see
> "Before first use". Nothing on the public site links to `/admin/`.

## What it is

A browser editor at `https://wesdevpro.com/admin/` for the Markdown and JSON
files in `src/content/`. It is a static page (`src/public/admin/`) that runs
Decap CMS 3.19.0 from vendored files (`src/public/admin/VENDORED.md`). It
has no server, database or npm dependency, and the public pages never load
it.

Every edit becomes a Git branch and a pull request against `main`. A merged
pull request deploys like any other commit.

## How login works

- Backend: `github`, repository `wesdevpro/wesdevpro.com`, branch `main`.
- Login: GitHub OAuth through Netlify's OAuth provider. The CMS opens a popup
  to `api.netlify.com`, which signs in with GitHub and hands back a token.
  The client secret lives in Netlify, never in this repository.
- Who can edit: anyone who can sign in with a GitHub account that has write
  access to the repository. Nobody else can save anything.
- Permission: `auth_scope: public_repo`, which covers public repositories only.
  Decap's default, `repo`, would include every private one.
- Not used: Netlify Identity and Git Gateway.

## Collections

`src/public/admin/config.yml` mirrors the Zod schemas in
`src/content.config.ts`, field for field, with two exceptions listed at the
top of that file (the inner fields of optional objects, and an author's
`github`, which is required in the CMS). Change both in the same commit.

| Collection | Folder | Notes |
|---|---|---|
| Blog posts | `src/content/blog` | The category list is the schema enum. Author is chosen from the Authors collection by its `github` value, which is what the post page matches on. |
| Work | `src/content/work` | `date` is a text field, because older entries use `MM-DD-YYYY`. |
| Services | `src/content/services` | No new services from the CMS (three by decision). `relatedWork` entries must look like `/work/<slug>`. |
| Authors | `src/content/authors` | JSON files. The file name is the GitHub username, so that field is required in the CMS. |

### Optional fields

No optional field has a default, so the CMS never writes a value nobody
chose.

- **testimonial**: only a real quote from a real client, with permission.
  Leave it empty otherwise. The site renders nothing.
- **startingPrice**: leave empty unless there is a real, current price. The
  service row hides the price line when it is empty (`ServiceRows.vue`).
- **dateVerified**: turn it off when `date` is a placeholder. Cards then hide
  the date instead of showing it (`pages/work/index.vue` and the case study page). Empty or on shows the
  date. Decap shows a missing boolean as off, so every entry sets the field
  explicitly and new entries default to on; the switch shows what the site
  does.
- **concept**: adds the Concept label and keeps the entry off the homepage
  (`HomeWork.vue`).
- **offline**: hides the entry everywhere, and its page returns 404
  (`content.config.ts`). The build leaves offline entries out of the site's
  data files and sitemap too, and `npm run check` fails if one gets in. The
  text is still in the public repository. If another page still links to the entry, `npm run generate` fails
  on the dead link until that link is removed; the deploy preview shows it.
- **stat**: one real, measured figure. Always fill in `asOf` and `source`.

### Bodies: raw Markdown only

Body fields use the Markdown editor in raw mode only. The rich-text mode
re-serializes Markdown when it saves, and it would rewrite the site's MDC
blocks (`::migration-changes`, `::buefy-demo`), tables and HTML comments.
In raw mode the body is saved as typed.

To use a component in a body, type it exactly as the existing files do:

```md
::buefy-demo
::
```

### What a save rewrites

Decap re-serializes the frontmatter of any file it saves (the `yaml`
package, 1.x, with its default settings). For our files that means:

- YAML comments in frontmatter are deleted. Put a note in an HTML comment at
  the top of the body instead: it survives a save and is not published.
- Quoting and array style change: `tags: ["a", "b"]` becomes a block list,
  and quoted strings lose their quotes where YAML does not need them.
- Long strings are folded at 80 characters.
- Keys are written in the order the fields appear in `config.yml`.
- Author JSON is written with 2-space indentation, and the existing files use 4.
- Dates lose their quotes (`date: "2025-09-07"` becomes `date: 2025-09-07`).
  The schema coerces both to the same date.
- CRLF line endings in Author JSON become LF.

#### Round-trip test (2026-12-11)

Every entry (1 post, 3 case studies, 3 services, 4 authors) was saved
through the real CMS against a throwaway clone with `decap-server@3.12.0`
in `MODE=git`, then compared to the original and built:

- Every body came back byte for byte, MDC blocks and HTML comments included.
- Every frontmatter value parsed back to the same value.
- `npm run generate` and `npm run check` passed, and the built site was
  identical to the unsaved build: 41 of 42 compared files byte-identical,
  and `sitemap.xml` differed only in its generation timestamp.
- What was lost: the YAML comments. They have since moved into the body, so a
  save no longer loses anything.

#### Repeat test (2026-12-31)

Six entries (1 post, 2 case studies, 3 services) were edited and saved in
Chromium with the `/admin/*` headers from `netlify.toml`, against a stand-in
for GitHub and Netlify. Login worked, each save opened its own pull request,
and only the edited field changed. With the public page's headers, login
failed.

The first save of each existing entry still reformats its frontmatter, so
that pull request shows more lines than the field you changed. Review the
diff before publishing. Later saves of the same file only change what you
changed.

#### Optional objects

`testimonial`, `stat` and `secondaryStat` are optional, but their inner
fields are required by the schema when the object is present. Decap
validates required inner fields even when the object is empty, which made
every case study unsaveable, so the inner fields are marked optional in
`config.yml`. Nothing else enforces them: a build with only half a
testimonial passes (tested). The hints say which fields to fill together.

## Editorial workflow

`publish_mode: editorial_workflow` gives the CMS three columns: Drafts, In
Review and Ready.

1. **Save** creates a branch (`cms/<collection>/<slug>`) and a pull request
   against `main`.
2. Netlify builds a **deploy preview** for that pull request. The CMS shows
   its link once Netlify reports the commit status.
3. **Publish** merges the pull request. That is a production deploy.

Editorial workflow is not approval. Anyone who can log in can press Publish.
The guard is GitHub branch protection.

## Branch protection (owner: set this before first use)

GitHub > Settings > Branches (or Rules > Rulesets), for `main`:

- **Require a pull request before merging.** Direct pushes to `main` stop,
  from the CMS and from any other source.
- **Require status checks to pass**: the `build` job of the "Website Build
  Test" workflow (`.github/workflows/build-test.yml`: lint, build, generate,
  `npm run check`). A CMS edit that breaks the schema or the build
  then cannot be published.
- **Do not allow bypassing the above settings**, so it applies to admins too.
- **Required approvals.** GitHub never lets you approve your own pull
  request, and CMS pull requests are opened by the account that logged in.
  While you are the only editor, a required approval would block your own
  edits, or force a bypass. Leave it at 0 until a second person edits, and
  treat Publish as your approval. When someone else edits, set it to 1 so
  their changes need yours.
- **Require linear history** is optional. The CMS merges with a merge commit
  by default.

## Before first use (owner steps)

1. Create a GitHub OAuth App (GitHub > Settings > Developer settings > OAuth
   Apps):
   - Homepage URL: `https://wesdevpro.com`.
   - Authorization callback URL: `https://api.netlify.com/auth/done`
     (Netlify docs, "OAuth provider tokens", updated 2026-09-17).
2. In Netlify: Project configuration > Security > OAuth > Authentication
   Providers > Install Provider > GitHub. Paste the client ID and secret
   there and nowhere else.
3. Set the branch protection above.
4. Log in, change one word in a draft, **Save** (do not publish), and check
   the pull request, its diff and its deploy preview. Then confirm GitHub
   refuses the merge while the checks are pending. Close the pull request
   and delete the branch.

### Header policy

The `/*` rule in `netlify.toml` allows connections only to this site, its
contact form and Cloudflare. The `/admin/*` rule after it replaces two of its
headers for the content manager. The public pages need none of this:

| Directive | Admin needs | Why |
|---|---|---|
| `connect-src` | `https://api.github.com https://api.netlify.com https://www.githubstatus.com` | Reading and writing content, the token exchange, and the GitHub status indicator |
| `img-src` | `blob: https://avatars.githubusercontent.com` | Media previews and the signed-in user's avatar |
| `style-src` | `'unsafe-inline'` (already allowed site-wide) | The editor injects its styles |
| `script-src` | `'self'` only | The vendored files. No `'unsafe-eval'`: Decap 3.18 and later run without it |

And one more header:

| Header | Admin needs | Why |
|---|---|---|
| `Cross-Origin-Opener-Policy` | `same-origin-allow-popups` instead of `same-origin` | The login popup reports back through `window.opener`, which `same-origin` cuts off for a cross-origin popup. Tested in Chromium on 2026-12-31: with `same-origin`, login never finishes |

`npm run check:preview` fails if a deployed `/admin/` sends two policies or the
public one, or if the public pages can reach GitHub.

Do not widen the public `/*` policy to make the admin work.

## Local editing

For editing without GitHub, or for testing a CMS change:

1. Run the site locally (`npm run dev` in `src/`) and open
   `http://localhost:3000/admin/`.
2. In the repository root, start the pinned local proxy:

   ```sh
   npx --yes decap-server@3.12.0
   ```

   Never run an unpinned `npx decap-server`. Versions up to 3.11.5 have
   critical advisories (GHSA-g884-37w2-8475: network exposure and command
   execution; GHSA-5rrq-v82w-qpfr: path traversal). 3.12.0 binds to
   127.0.0.1 and ::1 only. Do not set `BIND_HOST`.
3. The CMS finds the proxy on `localhost:8081` by itself (`local_backend`
   in `config.yml`), and only when the page is served from localhost.

In the default `fs` mode the proxy writes files straight into the working
tree, with no branches or pull requests. To try the editorial workflow
locally, use a throwaway worktree and `MODE=git`:

```sh
git clone --no-hardlinks . ~/cms-fixture
cd ~/cms-fixture && git remote remove origin && git checkout -B main
MODE=git npx --yes decap-server@3.12.0
```

Clone onto the Linux filesystem, not under `/mnt/`: with the repository on
the Windows drive, the proxy's Git calls timed out. The clone needs a branch
named `main`, because that is the branch in `config.yml`. The proxy refuses
to save while the clone has uncommitted changes.

## Media

Uploads go to `src/public/images/` and are referenced as `/images/<file>`,
the folder and URLs the site already uses. Upload only images the site has
the rights to, and record new ones in `docs/compliance/ASSET_LICENSES.md`.
Images hosted elsewhere do not load: the site's policy allows images from
this domain only.

## Upgrading Decap

Follow `src/public/admin/VENDORED.md`: read the advisories first, verify the
tarball against npm's integrity hash, and replace every vendored file. After
an upgrade, repeat the unchanged-save check on a fixture before merging.

Check https://github.com/decaporg/decap-cms/security at least monthly, and
whenever `docs/compliance/MAINTENANCE_CHECKLIST.md` comes up.

## Rollback and recovery

- **A bad edit merged:** revert its merge commit on GitHub (the pull
  request's Revert button opens a revert pull request). For an immediate
  fix, Netlify > Deploys > an earlier deploy > Publish deploy, then revert
  in Git so the next deploy does not bring the edit back.
- **A draft you don't want:** delete it in the CMS. That closes the pull
  request and deletes the branch.
- **The CMS itself breaks:** the public site does not depend on it. Edit the
  files in Git as before. To turn the CMS off, delete `src/public/admin/`.
- **A leaked OAuth secret:** regenerate it in the GitHub OAuth App and paste
  the new one into the Netlify provider.

## Known limitations

- The real GitHub and Netlify login has not been tested yet.
- A save rewrites frontmatter formatting and drops YAML comments.
- Inner fields of optional objects are not enforced (see "Optional objects").
- Publishing from the CMS has not been tested; only saving drafts has.
- No live preview of the site's real components in the editor. Use the
  deploy preview.
- Services cannot be created from the CMS, by design.
- The privacy notice may need a line about the GitHub and Netlify login used
  by the content manager. See the overnight handoff for the recommendation.
