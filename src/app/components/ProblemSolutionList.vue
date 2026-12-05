<template>
  <ul class="problem-list">
    <li v-for="item in items" :key="item.problem" class="problem-list__item">
      <p class="problem-list__label">Problem</p>
      <p class="problem-list__problem">{{ item.problem }}</p>
      <p class="problem-list__label problem-list__label--solution">What I do</p>
      <p class="problem-list__solution">{{ item.solution }}</p>
      <NuxtLink v-if="item.href" :to="item.href" class="problem-list__link">
        {{ item.linkLabel || 'See the service' }} <span aria-hidden="true">-&gt;</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
export interface ProblemItem {
  problem: string
  solution: string
  href?: string
  linkLabel?: string
}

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

.problem-list__label {
  margin: 0 0 0.25rem;
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.problem-list__label--solution {
  margin-top: 0.75rem;
  color: var(--color-accent);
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

.problem-list__link {
  display: inline-block;
  margin-top: 0.6rem;
  font-weight: var(--weight-semibold);
  font-size: var(--step--1);
}

@media (max-width: 768px) {
  .problem-list {
    grid-template-columns: 1fr;
  }
}
</style>
