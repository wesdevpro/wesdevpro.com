<template>
  <SplitSection
    eyebrow="Services"
    title="What I Build"
    subtitle="Three kinds of work, each scoped and priced in writing before anything starts."
    title-id="home-services-title"
    class="home-services"
  >
    <ol class="ruled service-rows">
      <li v-for="(service, index) in services" :key="service.path" class="service-row">
        <span class="service-row__index" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
        <div class="service-row__main">
          <h3 class="service-row__title">
            <NuxtLink :to="service.path">{{ service.title }}</NuxtLink>
          </h3>
          <p class="service-row__summary">{{ service.summary }}</p>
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
  </SplitSection>
</template>

<script setup lang="ts">
// Read from the services collection so the homepage and /services/<slug>
// pages can't drift apart.
const { data: services } = await useServices()
</script>

<style scoped>
.service-row {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr) auto;
  gap: var(--space-sm);
  align-items: baseline;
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
  text-decoration: underline;
  text-underline-offset: 0.18em;
}

.service-row__summary {
  max-width: var(--measure-lede);
  margin-bottom: var(--space-xs);
}

.service-row__examples {
  margin: 0;
  font-size: var(--text-small);
  color: var(--color-text-muted);
}

.service-row__examples .label {
  display: block;
}

.service-row__more {
  min-height: 44px;
  display: inline-flex;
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
