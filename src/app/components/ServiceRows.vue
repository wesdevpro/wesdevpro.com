<template>
  <ul class="ruled">
    <li v-for="service in services" :key="service.path">
      <h2 class="service-row__title"><NuxtLink :to="service.path">{{ service.title }}</NuxtLink></h2>
      <p>{{ service.summary }}</p>
      <p v-if="service.whoFor" class="service-row__who">{{ service.whoFor }}</p>
      <p v-if="service.startingPrice">Starting at {{ service.startingPrice }}</p>
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{
  services: {
    path: string
    title: string
    summary?: string
    whoFor?: string
    startingPrice?: string
  }[]
}>()
</script>

<style scoped>
.service-row__title {
  margin: 0 0 var(--space-2xs);
  font-size: var(--step-3);
}

p {
  max-width: var(--measure-prose);
  margin-bottom: var(--space-2xs);
}

.service-row__who {
  color: var(--color-text-muted);
}
</style>
