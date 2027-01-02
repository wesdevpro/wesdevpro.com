<template>
  <div class="about">
    <PageBand
      title="I'm Wesley Ford."
      subtitle="I run wesdevpro, which builds software and websites for small businesses, from South Carolina."
      scene="about"
    />

    <SplitSection title="Background" title-id="about-background-title">
      <p>I got into software because I wanted to know why things worked, and I had a habit of taking them apart until I found out.<!-- TODO(wesley): a LinkedIn Learning course could be named here once its exact title and year are confirmed. --></p>
      <p>I'm also on <a href="https://github.com/wesdevpro" rel="me noopener">GitHub</a> and <a href="https://www.linkedin.com/in/wesdevpro" rel="me noopener">LinkedIn</a>.</p>
    </SplitSection>

    <section class="section bleed on-road about__proof is-raised" aria-labelledby="about-business-title">
      <div class="wrap">
        <h2 id="about-business-title" class="title is-section">wesdevpro and Me</h2>
        <div class="about__row">
          <div>
            <p>I run wesdevpro on my own. The person you talk to writes the scope, builds the software, and answers for it afterwards. That means only a few projects run at a time. I also work full-time as a software engineer in financial technology.</p>
            <p>The client project you can read about here is the website for <NuxtLink to="/work/imagine-land-works">Imagine Land Works</NuxtLink>, a land-clearing company in Lakeland, Florida. I also build <NuxtLink to="/services/custom-software">custom software</NuxtLink> and <NuxtLink to="/services/systems-integration">connections between the tools a business already uses</NuxtLink>.</p>
            <p>I keep the structure plain and write down how it works, so another developer could take over without calling me. You can <NuxtLink to="/services#process">see how a project runs</NuxtLink> before you get in touch.</p>
          </div>
          <RoadsideBoard
            to="/work/imagine-land-works"
            src="/images/work/imagine-land-works/home.webp"
            alt="Home page of the Imagine Land Works website, with a photo of a man sitting on a track loader and a Get a Free Estimate button."
          />
        </div>
      </div>
    </section>

    <section class="section bleed on-road about__proof" aria-labelledby="about-buefy-title">
      <div class="wrap">
        <h2 id="about-buefy-title" class="title is-section">Buefy</h2>
        <div class="about__row is-flipped">
          <div>
            <p>I'm the lead maintainer of Buefy, a free library of buttons, forms, and other parts that developers use to build web applications. I managed its move from Vue 2 to Vue 3, and my co-maintainer Kikuo Emoto wrote nearly all of the code. The <NuxtLink to="/work/buefy">Buefy case study</NuxtLink> covers who did what.</p>
            <p>Other people's applications run on it, so an update must not break them. I also have to live with decisions made years before I showed up. Every shortcut comes back as somebody else's bug report.</p>
          </div>
          <RoadsideBoard
            to="/work/buefy"
            src="/images/buefy-banner.png"
            alt="Buefy logo above the line const buefy = vue + bulma, with the Vue and Bulma logos."
            :width="950"
            :height="500"
          />
        </div>
      </div>
    </section>

    <ContactHero />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Wesley Ford, Software Engineer in South Carolina',
  description: "I'm Wesley Ford. I run wesdevpro and build its custom software, systems integrations, and websites for small businesses, from South Carolina.",
  ogTitle: 'Wesley Ford, Software Engineer · wesdevpro',
  ogDescription: "I'm Wesley Ford, the lead maintainer of Buefy. I build custom software, integrations, and websites for small businesses.",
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
.about :deep(:is(.split__body, .about__row > div) > p) {
  max-width: var(--measure-prose);
  margin-bottom: var(--space-sm);
}

.about__proof {
  padding-bottom: 0;
}

.about__proof.is-raised {
  background: var(--surface-raised);
}

.about__row {
  display: grid;
  gap: var(--space-lg) var(--space-xl);
  align-items: end;
  margin-top: var(--space-md);
}

@media (min-width: 56.25em) {
  .about__row {
    --legs: 6rem;
    grid-template-columns: 1fr 1fr;
  }

  .about__row > div {
    align-self: start;
    padding-bottom: calc(1.75rem + var(--space-xl));
  }

  .about__row.is-flipped > div {
    order: 1;
  }
}
</style>
