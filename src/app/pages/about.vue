<template>
  <section class="section">
    <div class="wrap about">
      <SectionHeader
        title="I'm Wesley Ford."
        subtitle="I'm a software engineer in South Carolina. I work full-time in financial technology and take on a small number of projects for small businesses."
        level="h1"
      />

      <p>I got into software because I wanted to know why things worked, and I had a habit of taking them apart until I found out. At my day job I build internal tools, both the screens people use and the systems behind them. That software has to be correct and secure before it ships.<!-- TODO(wesley): a LinkedIn Learning course could be named here once its exact title and year are confirmed. --></p>

      <h2 class="about__heading">Client Projects</h2>
      <p>I run only a few projects at a time. The person you talk to is the person who builds it.</p>
      <p>One example is the website for <NuxtLink to="/work/imagine-land-works">Imagine Land Works</NuxtLink>, a land-clearing company in Lakeland, Florida. I also build <NuxtLink to="/services/custom-software">custom software</NuxtLink> and <NuxtLink to="/services/systems-integration">connect the tools a business already uses</NuxtLink>.</p>
      <p>I keep the structure plain and write down how it works, so another developer could take over without calling me. At handover you get the source code and accounts listed in the written scope. You can <NuxtLink to="/services#process">see how a project runs</NuxtLink> before you get in touch.</p>

      <h2 class="about__heading">Buefy</h2>
      <p>I'm the lead maintainer of Buefy, a free library of buttons, forms, and other parts that developers use to build web applications. I managed its move from Vue 2 to Vue 3, and my co-maintainer Kikuo Emoto wrote nearly all of the code. The <NuxtLink to="/work/buefy">Buefy case study</NuxtLink> covers who did what.</p>
      <p>Other people's applications run on it, so an update must not break them. I also have to live with decisions made years before I showed up. Every shortcut comes back as somebody else's bug report.</p>

      <p class="about__actions">
        <NuxtLink to="/contact" class="button is-primary is-medium">Start a Project</NuxtLink>
        <a href="https://github.com/wesdevpro" rel="me noopener">GitHub</a>
        <a href="https://www.linkedin.com/in/wesdevpro" rel="me noopener">LinkedIn</a>
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Wesley Ford, Software Engineer in South Carolina',
  description: "I'm Wesley Ford, a fintech software engineer in South Carolina. I build custom software, systems integrations, and websites for small businesses.",
  ogTitle: 'Wesley Ford, Software Engineer · wesdevpro',
  ogDescription: "I'm Wesley Ford, a fintech software engineer and the lead maintainer of Buefy. I build custom software, integrations, and websites for small businesses.",
  ...ogImageMeta('/images/og-about.png'),
})

// The Person node itself lives in app.vue's site-wide @graph, so the
// founder and author references resolve on every page. This page only says
// that it is that person's profile.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': absoluteUrl('/about#webpage'),
        url: absoluteUrl('/about'),
        name: 'Wesley Ford, Software Engineer in South Carolina',
        isPartOf: { '@id': absoluteUrl('/#website') },
        mainEntity: { '@id': absoluteUrl('/about#person') },
      }),
    },
  ],
})
</script>

<style scoped>
.about > p {
  max-width: var(--measure-prose);
  margin-bottom: var(--space-sm);
}

.about__heading {
  margin: var(--space-xl) 0 var(--space-2xs);
  font-size: var(--step-3);
}

.about > .about__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-sm) var(--space-lg);
  margin-top: var(--space-xl);
}
</style>
