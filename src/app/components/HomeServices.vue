<template>
  <section class="section" aria-labelledby="home-services-title">
    <div class="wrap">
      <h2 id="home-services-title" class="title is-section">What You Can Hire wesdevpro For</h2>
      <ul class="home-services">
        <li v-for="service in services" :key="service.path">
          <TownScene class="home-services__scene" :name="serviceScene(service.path)" />
          <h3 class="home-services__title"><NuxtLink :to="service.path">{{ service.title }}</NuxtLink></h3>
          <p>{{ service.summary }}</p>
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
.home-services {
  display: grid;
  gap: var(--space-xl) var(--space-lg);
  margin: var(--space-lg) 0 0;
}

.home-services__scene {
  border-radius: var(--radius-lg);
  background: var(--town-sky);
}

.home-services__title {
  margin: var(--space-sm) 0 var(--space-2xs);
  font-size: var(--step-3);
}

.home-services__guide {
  margin-top: var(--space-lg);
}

@media (min-width: 48em) {
  .home-services {
    grid-template-columns: repeat(3, 1fr);
  }

  .home-services__title {
    font-size: var(--step-2);
  }
}

@media (min-width: 76em) {
  .home-services__title {
    font-size: var(--step-3);
  }
}
</style>
