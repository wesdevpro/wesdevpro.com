<template>
  <SplitSection
    title="Services"
    subtitle="You get the scope and price in writing before I start."
    title-id="home-services-title"
    class="home-services"
  >
    <ul class="ruled">
      <li v-for="service in services" :key="service.path">
        <h3 class="home-services__title"><NuxtLink :to="service.path">{{ service.title }}</NuxtLink></h3>
        <p>{{ service.summary }}</p>
      </li>
    </ul>
  </SplitSection>
</template>

<script setup lang="ts">
// Read from the services collection so the homepage and /services/<slug>
// pages can't drift apart.
const { data: services } = await useServices()
</script>

<style scoped>
.home-services {
  border-top: var(--border-hairline);
}

.home-services__title {
  margin-bottom: var(--space-3xs);
  font-size: var(--step-2);
}

.home-services p {
  max-width: var(--measure-prose);
}
</style>
