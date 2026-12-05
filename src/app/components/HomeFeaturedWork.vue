<template>
  <section v-if="work?.length" class="section home-featured-work">
    <div class="container is-max-desktop">
      <SectionHeader
        eyebrow="Featured Work"
        title="Client Work and Open Source"
        subtitle="A website for a local service business, and an open-source library that other developers build their products on."
      />

      <div class="featured-list">
        <article v-for="item in work" :key="item.path" class="featured-item" :class="{ 'featured-item--with-media': item.coverImage }">
          <div v-if="item.coverImage" class="featured-item__media">
            <MediaFrame :src="item.coverImage" :alt="`${item.name} cover image`" />
          </div>
          <div class="featured-item__body">
            <p class="featured-item__label">{{ labelFor(item) }}</p>
            <h3 class="title is-3 featured-item__title">{{ item.name }}</h3>
            <p v-if="item.description" class="featured-item__summary">{{ item.description }}</p>
            <NuxtLink :to="item.path" class="button is-primary">
              Read the Case Study <span aria-hidden="true">-&gt;</span>
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: work } = await useAsyncData('home-featured-work', async () => {
  const data = await queryCollection('work').all()
  return data
    .filter((item) => !item.offline && !item.concept)
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
    .slice(0, 2)
})

function labelFor(item: { client?: string; repoUrl?: string; sector?: string }) {
  if (item.client) return ['Client Project', item.sector].filter(Boolean).join(' · ')
  if (item.repoUrl) return 'Open Source'
  return 'Project'
}
</script>

<style scoped>
.featured-list {
  display: grid;
  gap: var(--space-xl);
}

.featured-item {
  display: grid;
  gap: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: var(--border-hairline);
}

.featured-item--with-media {
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  align-items: center;
}

.featured-item__label {
  margin: 0 0 0.4rem;
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  color: var(--color-accent);
}

.featured-item__title {
  margin-bottom: 0.6rem;
}

.featured-item__summary {
  max-width: var(--measure-prose);
}

@media (max-width: 768px) {
  .featured-item--with-media {
    grid-template-columns: 1fr;
  }
}
</style>
