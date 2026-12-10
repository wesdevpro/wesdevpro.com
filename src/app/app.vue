<template>
  <!-- Thin accent bar during client-side navigation. The first visit to a
       content page loads Nuxt Content's in-browser database, which can take a
       moment, so this shows that something is happening. -->
  <NuxtLoadingIndicator color="var(--color-accent)" :height="2" :throttle="150" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const appConfig = useAppConfig()

// Function form (not a plain object) so the canonical href re-resolves on
// client-side route changes, not just on first render.
useHead(() => ({
  titleTemplate: '%s · wesdevpro',
  link: [
    {
      // Single source of truth for canonical URLs: no per-page tags to
      // drift out of sync. route.path never carries a trailing slash, so
      // canonical URLs never do either.
      rel: 'canonical',
      href: `${SITE_URL}${route.path}`,
    },
  ],
  meta: [
    { property: 'og:url', content: `${SITE_URL}${route.path}` },
    { property: 'og:site_name', content: 'wesdevpro' },
    // Default. Blog posts override it with 'article' via useSeoMeta; Unhead
    // dedupes og: tags by property, and the page-level entry wins. No custom
    // `key` here, because that would change the dedupe key and emit two tags.
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_US' },
  ],
}))

// Site-wide structured data. Every page shares one WebSite and one
// ProfessionalService node, and page-level schema (Service, BlogPosting,
// Person) points at them by @id instead of repeating them. Only facts the
// site states elsewhere: no street address, no invented service area.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: SITE_URL,
            name: 'wesdevpro',
            publisher: { '@id': `${SITE_URL}/#organization` },
            inLanguage: 'en-US',
          },
          {
            '@type': ['Organization', 'ProfessionalService'],
            '@id': `${SITE_URL}/#organization`,
            name: 'wesdevpro',
            url: SITE_URL,
            // Raster, at least 112px square: Google ignores SVG logos here.
            logo: absoluteUrl('/images/logo.png'),
            image: absoluteUrl(DEFAULT_OG_IMAGE),
            email: appConfig.contactEmail,
            description: 'Custom software, systems integration and workflow automation, and website development for small businesses.',
            founder: { '@id': `${SITE_URL}/about#person` },
            areaServed: [
              { '@type': 'State', name: 'South Carolina' },
              { '@type': 'Country', name: 'United States' },
            ],
            address: {
              '@type': 'PostalAddress',
              addressRegion: 'SC',
              addressCountry: 'US',
            },
            sameAs: [
              'https://github.com/wesdevpro',
              'https://www.linkedin.com/in/wesdevpro',
            ],
          },
          // Defined here, not only on /about, so the Organization's founder
          // and every BlogPosting author resolve on the page that cites them.
          // Fintech is a credential here, not the target market: the site
          // still targets small businesses (owner decision, 2026-12-07).
          {
            '@type': 'Person',
            '@id': `${SITE_URL}/about#person`,
            name: 'Wesley Ford',
            url: absoluteUrl('/about'),
            jobTitle: 'Software Engineer',
            description: 'Software engineer in financial technology and lead maintainer of Buefy, an open source Vue component library. Builds custom software, systems integrations, and websites for small businesses.',
            knowsAbout: [
              'Software engineering',
              'Financial technology',
              'Payment integrations',
              'Systems integration',
              'Workflow automation',
              'Web development',
              'Vue.js',
              'Buefy',
              'Open source software',
            ],
            address: {
              '@type': 'PostalAddress',
              addressRegion: 'SC',
              addressCountry: 'US',
            },
            sameAs: [
              'https://github.com/wesdevpro',
              'https://www.linkedin.com/in/wesdevpro',
              'https://github.com/buefy/buefy',
            ],
          },
        ],
      }),
    },
  ],
})

// Cloudflare Web Analytics: cookieless, so no consent banner is needed.
// It renders whenever cfBeaconToken is non-empty. The token has a default
// in nuxt.config.ts, so every build sends it unless
// NUXT_PUBLIC_CF_BEACON_TOKEN is set to an empty string. See
// docs/SEO_STRATEGY.md (measurement plan) and the CSP in netlify.toml.
// Google Search Console HTML-tag verification. DNS verification is
// preferred (it covers every subdomain and survives redesigns); this is the
// fallback when DNS access is inconvenient. Set NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION
// to the content value Search Console gives you.
const siteVerification = config.public.googleSiteVerification
if (siteVerification) {
  useHead({ meta: [{ name: 'google-site-verification', content: siteVerification }] })
}

const beaconToken = config.public.cfBeaconToken
if (beaconToken) {
  useHead({
    script: [
      {
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        defer: true,
        'data-cf-beacon': JSON.stringify({ token: beaconToken }),
      },
    ],
  })
}
</script>
