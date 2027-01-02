<template>
  <section id="work" aria-labelledby="home-work-title">
    <div class="section bleed on-road home-work">
      <div class="wrap">
        <h2 id="home-work-title" class="title is-section">Built for a Real Business</h2>
        <WorkItem
          title="Imagine Land Works"
          to="/work/imagine-land-works"
          :image="{
            src: '/images/work/imagine-land-works/home.webp',
            alt: 'Home page of the Imagine Land Works website, with a photo of a man sitting on a track loader and a Get a Free Estimate button.',
            width: 1600,
            height: 900,
          }"
        >
          <p>A land-clearing and site-prep company in Lakeland, Florida. I built its website, including pages for its services and the areas it covers. For three of its services, visitors pick a lot size to see a rough price range before they ask for a quote.</p>
          <template #links>
            <a href="https://imaginelandworks.com" target="_blank" rel="noopener">Visit imaginelandworks.com</a>
          </template>
        </WorkItem>
      </div>
    </div>

    <div class="section">
      <div class="wrap home-work__second">
        <WorkItem title="Buefy" to="/work/buefy">
          <p>I also lead the maintenance of Buefy, a free library of buttons, forms, tables, and other parts that developers use to build web applications. Other people's products run on it, so each release has to keep them working.</p>
        </WorkItem>
        <div v-if="buefy?.stat && buefy.secondaryStat && asOf">
          <ProofStat big :value="buefy.secondaryStat.value" :label="buefy.secondaryStat.label" />
          <p class="home-work__note">Measured {{ asOf }} from the {{ buefy.stat.source }}, where developers get the library. The count includes automated installs.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// The download figure and its measurement date live in the Buefy entry's
// frontmatter. Never show a figure here without its date.
const { data: work } = await useVisibleWork()
const buefy = computed(() => work.value?.find((item) => item.path === '/work/buefy'))
const asOf = computed(() => (buefy.value?.stat?.asOf ? formatDate(buefy.value.stat.asOf, 'short') : null))
</script>

<style scoped>
.home-work {
  padding-bottom: 0;
  background: var(--surface-raised);
}

.home-work .title {
  margin-bottom: var(--space-lg);
}

.home-work__second {
  display: grid;
  gap: var(--space-lg) var(--space-xl);
}

.home-work__note {
  max-width: var(--measure-prose);
  margin: var(--space-2xs) 0 0;
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

/* The same columns as the billboard above. */
@media (min-width: 56.25em) {
  .home-work__second {
    grid-template-columns: 7fr 5fr;
  }
}
</style>
