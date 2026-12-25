// https://nuxt.com/docs/api/configuration/nuxt-config
import { readdirSync, readFileSync } from "node:fs";

// Work entries with `offline: true` in their frontmatter 404 (work/[slug].vue's
// visiblePost guard), but @nuxtjs/sitemap's content discovery doesn't read
// that flag. Reading it here keeps the sitemap and robots rules in step with
// the flag, so toggling it (by hand or in the CMS) needs no config edit.
const workDir = new URL("./content/work/", import.meta.url);
const offlineWorkRoutes = Object.fromEntries(
  readdirSync(workDir)
    .filter((file) => file.endsWith(".md"))
    .filter((file) => {
      const frontmatter = readFileSync(new URL(file, workDir), "utf8").split(/^---\s*$/m)[1] ?? "";
      return /^offline:\s*true\b/m.test(frontmatter);
    })
    .map((file) => [`/work/${file.slice(0, -3)}`, { sitemap: false, robots: false }]),
);

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: [
    "@nuxt/eslint",
    "@nuxt/content",
    "@nuxtjs/color-mode",
    "@nuxtjs/robots",
    "@nuxtjs/sitemap",
  ],
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      link: [
        // Self-hosted variable fonts (@font-face in tokens.css). Preloaded
        // because both appear above the fold on every page: Space Grotesk
        // headlines and Inter body text. Inconsolata only sets code, so it
        // loads when a page uses it.
        // Font preloads need crossorigin even on the same origin.
        ...["space-grotesk", "inter"].map((name) => ({
          rel: "preload",
          href: `/fonts/${name}-latin-var.woff2`,
          as: "font",
          type: "font/woff2",
          crossorigin: "anonymous",
        })),
        // Brand icons. favicon.svg is the diamond mark with its own dark-mode
        // palette; favicon.ico stays as the fallback for older browsers.
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "apple-touch-icon", href: "/images/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "alternate", type: "application/rss+xml", title: "wesdevpro blog", href: "/feed.xml" },
      ],
      meta: [
        // Browser UI tint, matched to the --color-base paper in each theme.
        { name: "theme-color", content: "#FAF8F4", media: "(prefers-color-scheme: light)" },
        { name: "theme-color", content: "#26282A", media: "(prefers-color-scheme: dark)" },
      ],
    },
  },
  nitro: {
    // Static prerender output (matches `nuxt generate`), but shaped for Netlify's
    // free-tier static hosting: routeRules redirects get emitted as a real Netlify
    // `_redirects` file (true 301s) instead of prerendered meta-refresh stub pages.
    // No Netlify Functions are used anywhere in this config, so this stays within
    // the free tier regardless of traffic.
    preset: "netlify-static",
    prerender: {
      // Write about.html, not about/index.html. With a folder index, Netlify
      // answers /about with a 301 to /about/, so every canonical URL, sitemap
      // entry and internal link (all slashless) went through a redirect first
      // (seen in production on 2026-12-07). With about.html, /about is a 200
      // and /about/ redirects to /about.
      autoSubfolderIndex: false,
      // The old /projects URLs are deliberately NOT prerendered (Nitro would
      // otherwise prerender redirect routeRules by itself; see `prerender:
      // false` on them in routeRules). The
      // netlify-static preset writes their routeRules redirects to
      // `_redirects` on its own. Prerendering them produced meta-refresh stub
      // pages at dist/projects/, and because that folder existed, Netlify
      // answered /projects with a trailing-slash 301 and then served the stub
      // with a 200, instead of the 301 to /work (seen in production on
      // 2026-12-07, even with forced rules in netlify.toml).
      routes: [
        // Agent-discovery manifest (see src/server/README.md) — not linked from
        // any page, so nuxt generate's link-crawler won't find these on its own.
        "/.well-known/mcp.json",
        "/api/mcp/sections",
        "/api/mcp/search",
        "/api/mcp/page-info",
        // Service pages are linked from the nav, footer, and /services, so
        // the crawler should find them. Listed anyway so a broken link can
        // never silently drop a service page from the build.
        "/services/custom-software",
        "/services/systems-integration",
        "/services/web-development",
        "/privacy",
        // RSS feed (server/routes/feed.xml.ts). Only linked from a <link
        // rel="alternate"> in the head, which the crawler doesn't follow.
        "/feed.xml",
      ],
    },
  },
  site: {
    // No canonical site URL was configured anywhere before this — sitemap/canonical
    // tags were relying on deploy-platform auto-detection that never had a deploy
    // config to detect. Needed for @nuxtjs/sitemap and canonical tags to resolve to
    // the real domain instead of a fallback/localhost value.
    url: "https://wesdevpro.com",
    name: "wesdevpro",
    description:
      "Custom software, systems integration, and websites for small businesses, built by an independent software engineer in South Carolina.",
    defaultLocale: "en",
  },
  runtimeConfig: {
    public: {
      // Cloudflare Web Analytics site token. It is public by design (it ships
      // in every page), so it lives here. NUXT_PUBLIC_CF_BEACON_TOKEN overrides
      // it; set that to an empty string to turn the beacon off. In Cloudflare,
      // keep the site on "Enable with JS Snippet installation" so automatic
      // injection doesn't count every visit twice.
      cfBeaconToken: "4ec03eed5f5745a2b45f00c631455d49",
      // The contact form's Worker (in its own repository) and its Turnstile site
      // key, which is public by design.
      contactEndpoint: "https://forms.wesdevpro.com/",
      turnstileSiteKey: "0x4AAAAAAHBuK-o1DugSMdX8",
      // Google Search Console verification tag value. Leave empty when the
      // site is verified by DNS instead (preferred).
      googleSiteVerification: "",
    },
  },
  routeRules: {
    // Old /projects IA -> new /work IA. True 301s on Netlify via the netlify-static
    // preset's `_redirects`. `prerender: false` stops Nitro writing stub pages
    // that would shadow them (see the prerender comment above). On a host
    // without `_redirects` support these URLs would 404.
    "/projects": { redirect: { to: "/work", statusCode: 301 }, prerender: false },
    "/projects/wesdevpro.com": { redirect: { to: "/work", statusCode: 301 }, prerender: false },
    "/projects/buefy": { redirect: { to: "/work/buefy", statusCode: 301 }, prerender: false },
    // Removed post (2026-12-07). It has to be here, not in netlify.toml:
    // `_redirects` ends with a `/* /404.html 404` catch-all, and Netlify reads
    // `_redirects` before netlify.toml, so the toml rule never ran.
    "/blog/introduction-post": { redirect: { to: "/about", statusCode: 301 }, prerender: false },
    // Offline work entries: kept out of the sitemap and robots (see top of file).
    ...offlineWorkRoutes,
  },
  sourcemap: {
    client: false,
    server: true,
  },
  experimental: {
    // Same-document View Transitions on in-site navigation. Browsers without
    // the API navigate as before. The crossfade itself is styled in
    // styles.css and switched off under prefers-reduced-motion.
    viewTransition: true,
  },
  features: {
    // Netlify prerender failed with a Rollup error resolving an internal
    // chunk-reference placeholder ("!~{00z}~") inside the auto-generated
    // error-500 page's style chunk — this feature (per-component critical
    // CSS inlining for SSR) is the source of those fragile per-route
    // "-styles.mjs" chunks, and its own upstream comment cites known
    // SSR/client hash-mismatch bugs in this Vite/Nuxt version combination
    // (nuxt/nuxt#35591, vitejs/vite#22957). Disabling it only turns off
    // that inlining optimization — CSS still loads via normal <link> tags,
    // no visual or behavioral change.
    inlineStyles: false,
  },
  content: {
    experimental: {
      // Node's built-in SQLite (node:sqlite, Node 22.13+ without a flag)
      // instead of the better-sqlite3 native addon: no install script to
      // build, and no Windows/WSL binary mismatch. CI and Netlify run Node 26.
      sqliteConnector: "native",
    },
  },
  colorMode: {
    preference: "system",
    fallback: "light",
    classSuffix: "",
    dataValue: "theme",
  },
  vite: {
    build: {
      // Bulma 1.0.4's compiled CSS (via buefy.scss's `@forward "bulma/sass"`)
      // ships a sidebar-component media query that uses a CSS custom property
      // inside the media condition itself — e.g.
      // `@media (max-width: calc(var(--bulma-sidebar-mobile-breakpoint) - 1px))`
      // — which is invalid per the CSS spec (media features can't depend on
      // custom properties). This was always present in the bulma dependency
      // (unpinned via that `@forward`, unrelated to this rebuild's changes);
      // it only started hard-failing once a newer Vite pulled in lightningcss
      // as the default CSS minifier, which validates strictly where esbuild's
      // minifier doesn't. Pinning back to esbuild avoids the failure without
      // patching Bulma's own output or pinning it to an older version.
      cssMinify: "esbuild",
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) {
              return;
            }

            // Nuxt Content imports its in-browser SQLite on demand. Named
            // into "vendor", it landed in the entry chunk, so every page
            // downloaded and preloaded the database worker on load.
            if (id.includes("@sqlite.org/sqlite-wasm")) {
              return;
            }

            // Unnamed, so the demo's form controls load only on the page that
            // shows them and every other page gets just the navbar.
            if (id.includes("buefy")) {
              return;
            }

            if (id.includes("@nuxt/content")) {
              return "content-vendor";
            }

            if (id.includes("vue") || id.includes("vue-router")) {
              return "vue-vendor";
            }

            return "vendor";
          },
        },
      },
    },
  },
});
