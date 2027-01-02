<template>
  <ul class="service-rows">
    <li v-for="service in services" :key="service.path">
      <TownScene class="service-row__scene" :name="serviceScene(service.path)" />
      <div>
        <h2 class="service-row__title"><NuxtLink :to="service.path">{{ service.title }}</NuxtLink></h2>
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
.service-rows {
  display: grid;
  gap: var(--space-xl);
  margin: 0;
}

li {
  display: grid;
  gap: var(--space-sm) var(--space-xl);
  align-items: center;
}

.service-row__scene {
  border-radius: var(--radius-lg);
  background: var(--town-sky);
}

.service-row__title {
  margin: 0 0 var(--space-2xs);
  font-size: var(--step-4);
}

p {
  max-width: var(--measure-prose);
  margin-bottom: var(--space-2xs);
}

.service-row__for {
  color: var(--color-text-muted);
}

/* The pictures change sides down the page. In em, like the other new columns,
   so larger browser text goes back to one. */
@media (min-width: 48em) {
  li {
    grid-template-columns: 5fr 7fr;
  }

  li:nth-child(even) {
    grid-template-columns: 7fr 5fr;
  }

  li:nth-child(even) .service-row__scene {
    order: 1;
  }
}
</style>
