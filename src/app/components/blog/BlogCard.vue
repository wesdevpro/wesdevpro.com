<template>
  <article class="post-entry">
    <h2 class="post-entry__title"><NuxtLink :to="path">{{ title }}</NuxtLink></h2>
    <p v-if="description">{{ description }}</p>
    <p class="post-entry__meta">
      {{ formatDate(date) }}<template v-if="readingMinutes">, {{ readingMinutes }} min read</template>
    </p>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  path: string
  date: string | Date
  readingMinutes?: number
}>()
</script>

<style scoped>
.post-entry {
  max-width: var(--measure-prose);
}

.post-entry__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-2);
}

.post-entry__meta {
  margin: var(--space-2xs) 0 0;
  font-size: var(--step--1);
  color: var(--color-text-muted);
}
</style>
