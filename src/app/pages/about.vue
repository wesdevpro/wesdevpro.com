<template>
  <section class="section page-about">
    <div class="wrap">
      <SectionHeader
        eyebrow="About"
        title="I'm Wesley Ford."
        subtitle="I build custom software, systems integrations, and websites for small businesses, and I maintain an open source library other developers depend on."
        level="h1"
      />

      <div class="columns is-variable is-7 mt-5">
        <div class="column is-7 about-prose">
          <p>I work full-time as a software engineer in financial technology and take on a small number of client projects alongside it. I keep only a few projects running at a time on purpose, with regular checkpoints along the way, so you always know where things stand. When a project calls for AI-assisted automation, I build and ship that part myself, the same way I build and maintain everything else I put my name on.</p>

          <h2 class="title is-4 about-prose__heading">Buefy</h2>
          <p>I'm the lead maintainer of Buefy, an open source component library for Vue, and I led its migration from Vue 2 to Vue 3. The <NuxtLink to="/work/buefy">Buefy case study</NuxtLink> covers how that migration ran, and I wrote up the technical side in <NuxtLink to="/blog/buefy-migration">Migrating Buefy from Vue 2 to Vue 3</NuxtLink>.</p>
          <p>Maintaining a library other developers build on is a specific kind of discipline. You can't break someone's site with an update, and you inherit decisions made years before you showed up that you still have to live with.</p>
          <PullQuote class="about-pull-quote">Every shortcut you take comes back as somebody else's bug report.</PullQuote>
          <p>I bring the same discipline to client work: nothing ships that I'm not willing to be responsible for maintaining later.</p>

          <h2 class="title is-4 about-prose__heading">Background</h2>
          <p>I got into software because I wanted to know why things worked, and I had a habit of taking them apart until I found out. That turned into writing code across the stack, frontend through backend, on internal tools at a fintech company, where software has to be correct and secure before it ships. I hold a Software Architecture Foundations certification.<!-- TODO(wesley): name the issuing organization and year so this claim can be checked. --></p>

          <h2 class="title is-4 about-prose__heading">How I Work</h2>
          <p>Most small business websites don't fail because someone picked the wrong technology. They fail because nobody maintained them, and eventually nobody could.</p>
          <p>So I build things that can be handed over. I keep the structure plain, avoid exotic dependencies, and document the work well enough that another developer could pick it up without calling me. At handover, you get the source code and every account, which means full ownership and not just access.</p>
          <p>The work falls into three services: <NuxtLink to="/services/custom-software">custom software</NuxtLink>, <NuxtLink to="/services/systems-integration">systems integration</NuxtLink>, and <NuxtLink to="/services/web-development">web development</NuxtLink>.</p>
          <p class="mt-5"><NuxtLink to="/contact" class="button is-primary">Start a Project <span aria-hidden="true">-&gt;</span></NuxtLink></p>
        </div>
        <div class="column is-5">
          <aside class="box surface-panel about-side-card" aria-labelledby="about-facts-title">
            <p id="about-facts-title" class="label">Quick Facts</p>
            <dl class="facts-list">
              <dt>Open source</dt>
              <dd>I'm the lead maintainer of Buefy for Vue 3.</dd>
              <dt>Day job</dt>
              <dd>I'm a software engineer in financial technology.</dd>
              <dt>Certification</dt>
              <dd>I hold a Software Architecture Foundations certification.</dd>
              <dt>Range</dt>
              <dd>I work across the full stack, not only the frontend.</dd>
              <dt>Location</dt>
              <dd>I'm based in South Carolina and work with clients anywhere.</dd>
            </dl>
            <p class="about-side-card__links">
              <a href="https://github.com/wesdevpro" rel="me noopener">GitHub</a>
              <span aria-hidden="true">·</span>
              <a href="https://www.linkedin.com/in/wesdevpro" rel="me noopener">LinkedIn</a>
            </p>
          </aside>
        </div>
      </div>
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
.about-prose p {
  max-width: var(--measure-prose);
  margin-bottom: var(--space-sm);
}

.about-prose__heading {
  margin-top: var(--space-xl);
  margin-bottom: var(--space-2xs);
}

.about-side-card {
  padding: var(--space-lg);
}

.facts-list {
  margin: var(--space-2xs) 0 0;
}

.facts-list dt {
  margin-top: var(--space-sm);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.facts-list dt:first-child {
  margin-top: 0;
}

.facts-list dd {
  margin: var(--space-3xs) 0 0;
}

.about-side-card__links {
  display: flex;
  gap: var(--space-2xs);
  margin: var(--space-md) 0 0;
  padding-top: var(--space-sm);
  border-top: var(--border-hairline);
}

.about-prose .about-pull-quote {
  margin: var(--space-lg) 0;
}
</style>
