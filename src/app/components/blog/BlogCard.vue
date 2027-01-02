<template>
  <article class="post-entry">
    <!-- Repeats the title's link for a pointer, so keyboards and screen
         readers get only the title. -->
    <NuxtLink v-if="image" class="post-entry__image" :to="path" tabindex="-1" aria-hidden="true">
      <img :src="image" alt="" width="950" height="500" decoding="async">
    </NuxtLink>
    <div class="post-entry__text">
      <h2 class="post-entry__title"><NuxtLink :to="path">{{ title }}</NuxtLink></h2>
      <p v-if="description">{{ description }}</p>
      <p class="post-entry__meta">
        {{ formatDate(date) }}<template v-if="readingMinutes">, {{ readingMinutes }} min read</template>
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  path: string
  date: string | Date
  readingMinutes?: number
  image?: string
}>()
</script>

<style scoped>
.post-entry {
  display: grid;
  gap: var(--space-md) var(--space-xl);
  align-items: center;
}

.post-entry__text {
  max-width: var(--measure-prose);
}

.post-entry__image img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radius-lg);
}

.post-entry__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-4);
}

.post-entry__meta {
  margin: var(--space-2xs) 0 0;
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

@media (min-width: 56.25em) {
  .post-entry:has(.post-entry__image) {
    grid-template-columns: 7fr 5fr;
  }
}
</style>
