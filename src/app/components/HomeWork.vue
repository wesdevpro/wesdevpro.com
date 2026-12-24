<template>
  <section id="work" class="section home-work" aria-labelledby="home-work-title">
    <div class="wrap">
      <SectionHeader title="Selected Work" title-id="home-work-title" />

      <article class="home-work__item">
        <img
          class="home-shot"
          src="/images/work/imagine-land-works/home.webp"
          alt="Home page of the Imagine Land Works website, with an excavator illustration and a Request an Estimate button."
          width="1600"
          height="900"
          loading="lazy"
          decoding="async"
        >
        <div>
          <h3 class="home-work__title">Imagine Land Works</h3>
          <p>A land-clearing and site-prep company in Lakeland, Florida. I built its website, including pages for its services and the areas it covers. Visitors pick a service and a lot size to see a rough price range before they ask for a quote.</p>
          <p class="home-work__links">
            <NuxtLink to="/work/imagine-land-works">Read about the Imagine Land Works site</NuxtLink>
            <a href="https://imaginelandworks.com" target="_blank" rel="noopener">Visit imaginelandworks.com</a>
          </p>
        </div>
      </article>

      <article class="home-work__item home-work__item--text">
        <div>
          <h3 class="home-work__title">Buefy</h3>
          <p>Buefy is a free library of buttons, forms, tables and other parts that developers use to build web applications. I'm its lead maintainer, and I managed its move from Vue 2 to Vue 3. Other people's products run on this code, so each release has to keep them working.</p>
          <p class="home-work__links">
            <NuxtLink to="/work/buefy">Read about my work on Buefy</NuxtLink>
          </p>
        </div>
        <div v-if="buefy?.stat && buefy.secondaryStat && asOf">
          <dl class="home-work__figures">
            <div v-for="figure in [buefy.secondaryStat, buefy.stat]" :key="figure.label">
              <dt>{{ figure.label }}</dt>
              <dd>{{ figure.value }}</dd>
            </div>
          </dl>
          <p class="home-work__note">Measured {{ asOf }} from the {{ buefy.stat.source }}, where developers get the library. The counts include automated installs, and the all-time figure includes the years before I joined.</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
// The download figures and their measurement date live in the Buefy entry's
// frontmatter. Never show a figure here without its date.
const { data: work } = await useVisibleWork()
const buefy = computed(() => work.value?.find((item) => item.path === '/work/buefy'))
const asOf = computed(() => (buefy.value?.stat?.asOf ? formatDate(buefy.value.stat.asOf, 'short') : null))
</script>

<style scoped>
.home-work__item {
  display: grid;
  gap: var(--space-md) var(--space-xl);
  align-items: center;
}

.home-work__item + .home-work__item {
  margin-top: var(--space-xl);
  padding-top: var(--space-xl);
  border-top: var(--border-hairline);
}

.home-work__item--text {
  align-items: start;
}

.home-work__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-3);
}

.home-work__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2xs) var(--space-lg);
  margin: var(--space-sm) 0 0;
  font-weight: var(--weight-semibold);
}

.home-work__figures {
  display: grid;
  gap: var(--space-2xs);
  margin: 0;
}

.home-work__figures > div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-sm);
}

.home-work__figures dd {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--step-2);
  font-weight: var(--weight-display);
  color: var(--color-text-strong);
}

.home-work__note {
  margin: var(--space-xs) 0 0;
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

@media (min-width: 900px) {
  .home-work__item {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  }
}
</style>
