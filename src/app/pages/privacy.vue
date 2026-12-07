<template>
  <section class="section is-medium page-privacy">
    <div class="container is-max-desktop">
      <header class="section-header">
        <p class="section-header__eyebrow">Privacy</p>
        <h1 class="title section-header__title">Privacy Notice</h1>
        <p class="section-header__subtitle">This site collects as little as it can. Last updated {{ updatedLabel }}.</p>
      </header>

      <div class="content privacy-prose">
        <h2>What This Site Doesn't Do</h2>
        <p>This site sets no advertising or tracking cookies, has no user accounts, and does not sell or share personal information. There is no newsletter signup and no chat widget.</p>

        <h2>Analytics</h2>
        <p>I use Cloudflare Web Analytics to count page views and see which pages are useful. It does not use cookies or local storage, and it does not build a profile of you across other websites. I see aggregate numbers, such as how many people visited a page and which country or referring site they came from, never individual visitors.</p>

        <h2>The Contact Form</h2>
        <p>The contact form does not send or store anything on this site. When you submit it, it opens your own email app with the message filled in, including the page or site you arrived from, and you decide whether to send it. If you do, I receive it like any other email and use it only to reply to you about your inquiry. You can ask me to delete our correspondence at any time.</p>

        <h2>Services This Site Relies On</h2>
        <p>The site is hosted on Netlify, which keeps standard server logs, such as IP addresses and requested pages, for security and operations. Fonts are served from this site, not from a third party. On blog posts, the author photo loads from GitHub, so your browser requests that image from GitHub's servers. Each of these providers handles that data under its own privacy policy.</p>

        <h2>Questions</h2>
        <p>If you have a question about this notice or want something deleted, email me at <a :href="`mailto:${appConfig.contactEmail}`">{{ appConfig.contactEmail }}</a>.</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// TODO(wesley): review this notice before launch. It describes the site as
// built (Cloudflare Web Analytics, Netlify, GitHub avatar images, mailto contact;
// fonts are self-hosted).
// Update it whenever any of those change, and bump UPDATED.
const appConfig = useAppConfig()
const UPDATED = '2026-12-05'
const updatedLabel = formatDate(UPDATED)

useSeoMeta({
  title: 'Privacy Notice',
  description: 'How wesdevpro.com handles data: cookieless analytics, no accounts, and a contact form that opens your own email app.',
  ogTitle: 'Privacy Notice · wesdevpro',
  ogDescription: 'How wesdevpro.com handles data.',
  ogImage: absoluteUrl(DEFAULT_OG_IMAGE),
  twitterCard: 'summary_large_image'
})
</script>

<style scoped>
.privacy-prose {
  max-width: var(--measure-prose);
}
</style>
