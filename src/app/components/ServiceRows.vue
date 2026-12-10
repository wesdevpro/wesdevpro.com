<template>
  <ol class="ruled service-rows">
    <li v-for="(service, index) in services" :key="service.path" class="service-row">
      <span class="service-row__index" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
      <div class="service-row__main">
        <component :is="headingLevel" class="service-row__title">
          <NuxtLink :to="service.path">{{ service.title }}</NuxtLink>
        </component>
        <p class="service-row__summary">{{ service.summary }}</p>
        <p v-if="service.startingPrice" class="service-row__price">
          <span class="label">Starting At</span> {{ service.startingPrice }}
        </p>
        <ul v-if="detailed && service.includes?.length" class="service-row__includes">
          <li v-for="item in service.includes.slice(0, 3)" :key="item">{{ item }}</li>
        </ul>
        <p v-if="service.useCases?.length" class="service-row__examples">
          <span class="label">Typical Projects</span>
          {{ service.useCases.slice(0, 3).map((useCase) => useCase.title).join(' · ') }}
        </p>
      </div>
      <NuxtLink :to="service.path" class="service-row__more" :aria-label="`Explore ${service.title}`">
        Explore <span aria-hidden="true">-&gt;</span>
      </NuxtLink>
    </li>
  </ol>
</template>

<script setup lang="ts">
interface ServiceRow {
  path: string
  title: string
  summary?: string
  startingPrice?: string
  includes?: string[]
  useCases?: { title: string }[]
}

withDefaults(defineProps<{
  services: ServiceRow[]
  headingLevel?: 'h2' | 'h3'
  /** Also list the first three deliverables (the /services index). */
  detailed?: boolean
}>(), {
  headingLevel: 'h3',
  detailed: false,
})
</script>

<style scoped>
.service-row {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr) auto;
  gap: var(--space-sm);
  align-items: baseline;
}

.ruled > li.service-row {
  padding-block: var(--space-lg);
}

.service-row__index {
  font-family: var(--font-mono);
  font-size: var(--text-small);
  color: var(--color-accent);
}

.service-row__title {
  margin: 0 0 var(--space-2xs);
  font-size: var(--step-3);
}

/* Mirrors the global in-text link rule (styles.css) so the heading link
   can drop its underline; a heading is not a link inside running text. */
.service-row__title a:not(.button):not(.navbar-item):not(.level-item) {
  color: var(--color-text-strong);
  text-decoration-line: none;
}

.service-row__title a:not(.button):not(.navbar-item):not(.level-item):hover {
  color: var(--color-link);
  text-decoration-line: underline;
  text-underline-offset: 0.18em;
}

.service-row__summary {
  max-width: var(--measure-lede);
  margin-bottom: var(--space-xs);
}

.service-row__price {
  margin-bottom: var(--space-xs);
  font-weight: var(--weight-semibold);
}

.service-row__includes {
  max-width: var(--measure-lede);
  margin: 0 0 var(--space-sm);
  padding: 0;
  list-style: none;
  font-size: var(--step--1);
}

.service-row__includes li {
  position: relative;
  padding-left: 1.2rem;
}

.service-row__includes li + li {
  margin-top: 0.3rem;
}

.service-row__includes li::before {
  content: var(--label-marker);
  position: absolute;
  left: 0;
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.service-row__examples {
  margin: 0;
  font-size: var(--text-small);
  color: var(--color-text-muted);
}

.service-row__examples .label,
.service-row__price .label {
  display: block;
}

.service-row__more {
  min-height: 44px;
  display: inline-flex;
  gap: 0.3em;
  align-items: center;
  font-weight: var(--weight-semibold);
  white-space: nowrap;
}

@media (max-width: 640px) {
  .service-row {
    grid-template-columns: 2rem minmax(0, 1fr);
  }

  .service-row__more {
    grid-column: 2;
  }
}
</style>
