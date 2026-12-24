<template>
  <ul class="problem-list">
    <li v-for="item in items" :key="item.problem" class="problem-list__item">
      <p class="label">Problem</p>
      <p class="problem-list__problem">{{ item.problem }}</p>
      <p class="label label--accent problem-list__solution-label">What I do</p>
      <p class="problem-list__solution">{{ item.solution }}</p>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { ProblemItem } from '~/types/problem'

defineProps<{ items: ProblemItem[] }>()
</script>

<style scoped>
/* A ruled two-column list, not another card grid: each item reads as one
   problem with its fix underneath, separated by hairlines. */
.problem-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: var(--space-xl);
  list-style: none;
  margin: 0;
  padding: 0;
}

.problem-list__item {
  padding-block: var(--space-md);
  border-top: var(--border-hairline);
}

.problem-list__solution-label {
  margin-top: 0.75rem;
}

.problem-list__problem {
  margin: 0;
  font-family: var(--font-display);
  font-weight: var(--weight-display);
  font-size: var(--step-1);
  line-height: var(--leading-snug);
  color: var(--color-text-strong);
}

.problem-list__solution {
  margin: 0;
  color: var(--color-text);
}

@media (max-width: 768px) {
  .problem-list {
    grid-template-columns: 1fr;
  }
}
</style>
