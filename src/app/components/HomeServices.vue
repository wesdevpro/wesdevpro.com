<template>
  <section class="section home-services" aria-labelledby="home-services-title">
    <div class="wrap">
      <SectionHeader
        title="What You Can Hire wesdevpro For"
        subtitle="You get the scope and price in writing before any work starts."
        title-id="home-services-title"
      />
      <ul class="ruled">
        <li v-for="service in services" :key="service.path" class="home-services__row">
          <h3 class="home-services__title"><NuxtLink :to="service.path">{{ service.title }}</NuxtLink></h3>
          <p>{{ service.summary }}</p>
          <p class="home-services__who">{{ service.whoFor }}</p>
        </li>
      </ul>
      <p class="home-services__guide">Not sure which you need? <NuxtLink to="/services#fit-guide">Answer two questions</NuxtLink> to get a suggestion.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
// Read from the services collection so the homepage and /services/<slug>
// pages can't drift apart.
const { data: services } = await useServices()
</script>

<style scoped>
.home-services :deep(.section-header__title) {
  max-width: none;
}

.home-services__row {
  display: grid;
  gap: var(--space-2xs) var(--space-xl);
}

.home-services__title {
  margin: 0;
  font-size: var(--step-2);
}

.home-services__row p {
  max-width: var(--measure-prose);
  margin: 0;
}

.home-services__who {
  color: var(--color-text-muted);
}

.home-services__guide {
  margin-top: var(--space-md);
}

@media (min-width: 900px) {
  .home-services__row {
    grid-template-columns: 3fr 5fr 5fr;
  }
}
</style>
