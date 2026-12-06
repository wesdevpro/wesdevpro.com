<template>
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <ol class="breadcrumbs__list">
      <li v-for="(item, index) in items" :key="item.to" class="breadcrumbs__item">
        <NuxtLink
          v-if="index < items.length - 1"
          :to="item.to"
          class="breadcrumbs__link"
        >{{ item.label }}</NuxtLink>
        <span v-else aria-current="page" class="breadcrumbs__current">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
// One component for the visible trail and its BreadcrumbList schema, so
// the two can never disagree. The last item is the current page.
export interface Crumb {
  label: string
  to: string
}

const props = defineProps<{ items: Crumb[] }>()

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: props.items.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.label,
          item: absoluteUrl(item.to),
        })),
      }),
    },
  ],
}))
</script>

<style scoped>
.breadcrumbs {
  margin-bottom: var(--space-md);
}

.breadcrumbs__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
}

/* Reuses the brand slash as the separator rather than a new glyph. */
.breadcrumbs__item + .breadcrumbs__item::before {
  content: var(--label-marker);
  margin-right: 0.35rem;
  color: var(--color-accent);
}

.breadcrumbs__link {
  color: var(--color-text-muted);
}

.breadcrumbs__link:hover,
.breadcrumbs__link:focus-visible {
  color: var(--color-accent);
}

.breadcrumbs__current {
  color: var(--color-text);
}
</style>
