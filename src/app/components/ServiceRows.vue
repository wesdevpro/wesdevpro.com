<template>
  <ul class="ruled">
    <li v-for="service in services" :key="service.path">
      <h2 class="service-row__title"><NuxtLink :to="service.path">{{ service.title }}</NuxtLink></h2>
      <div>
        <p v-if="service.summary">{{ service.summary }}</p>
        <p v-if="service.whoFor" class="service-row__for">{{ service.whoFor }}</p>
        <p v-if="service.startingPrice">Starting at {{ service.startingPrice }}</p>
      </div>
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

.service-row__for {
  color: var(--color-text-muted);
}

/* The same four and eight columns as the split sections below it. */
@media (min-width: 1024px) {
  li {
    display: grid;
    grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
    column-gap: var(--grid-gutter);
  }

  .service-row__title {
    grid-column: 1 / span 4;
  }

  li > div {
    grid-column: 5 / span 8;
  }
}
</style>
