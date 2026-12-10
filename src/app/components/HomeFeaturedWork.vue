<template>
  <section v-if="work?.length" class="section home-featured-work">
    <div class="wrap">
      <SectionHeader
        eyebrow="Featured Work"
        title="Client Work and Open Source"
        subtitle="A website for a local service business, and an open-source library that other developers build their products on."
      />

      <div class="featured-list">
        <article v-for="item in work" :key="item.path" class="featured-item">
          <div class="featured-item__body">
            <p class="label label--accent">{{ labelFor(item) }}</p>
            <h3 class="title is-3 featured-item__title">{{ item.name }}</h3>
            <p v-if="item.description" class="featured-item__summary">{{ item.description }}</p>
            <NuxtLink :to="item.path" class="featured-item__link">
              Read the Case Study <span aria-hidden="true">-&gt;</span>
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: allWork } = await useVisibleWork()
// Concept builds are never featured as proof on the homepage.
const work = computed(() => (allWork.value ?? []).filter((item) => !item.concept).slice(0, 2))

function labelFor(item: { client?: string; repoUrl?: string; sector?: string }) {
  if (item.client) return ['Client Project', item.sector].filter(Boolean).join(' · ')
  if (item.repoUrl) return 'Open Source'
  return 'Project'
}
</script>

<style scoped>
.featured-list {
  display: grid;
  gap: var(--space-xl) var(--grid-gutter);
}

.featured-item {
  padding-top: var(--space-md);
  border-top: var(--keyline-width) solid var(--color-ink-deep);
}

.featured-item__title {
  margin-bottom: 0.6rem;
}

.featured-item__summary {
  max-width: var(--measure-lede);
}

.featured-item__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  gap: 0.3em;
  font-weight: var(--weight-semibold);
}

@media (min-width: 769px) {
  .featured-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
