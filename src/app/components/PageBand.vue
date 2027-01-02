<template>
  <section class="section bleed on-road page-band" :class="{ 'page-band--compact': compact }">
    <div class="wrap page-band__grid">
      <div class="page-band__text">
        <slot name="breadcrumbs" />
        <h1 class="title page-band__title">{{ title }}</h1>
        <p v-if="subtitle" class="page-band__subtitle">{{ subtitle }}</p>
        <slot />
      </div>
      <div v-if="scene" class="page-band__mark"><TownScene :name="scene" /></div>
      <slot name="board" />
    </div>
  </section>
</template>

<script setup lang="ts">
// The heading of every page but the homepage: words on the left, and the
// page's own building on the right, standing on the road.
defineProps<{
  title: string
  subtitle?: string
  scene?: SceneName
  /** Words only on a phone, for a page whose content can't wait. */
  compact?: boolean
}>()
</script>

<style scoped>
.page-band {
  --focus-ring: 2px solid var(--town-ink);
  margin-top: calc(-1 * var(--main-top)); /* sits against the navbar */
  padding-block: var(--space-lg) 0;
  background: var(--town-sky);
}

.page-band__grid {
  display: grid;
  gap: var(--space-md) var(--space-xl);
}

.page-band .page-band__title {
  max-width: 20ch;
  margin-bottom: var(--space-sm);
  font-size: min(clamp(2.1rem, 1.5rem + 2vw, 3.3rem), 10vw); /* the vw cap keeps words whole with large browser text */
  line-height: 1.06;
  color: var(--town-ink);
}

.page-band__subtitle {
  max-width: 48ch;
  margin: 0;
  font-size: var(--step-1);
  line-height: 1.6;
}

.page-band__text :deep(:is(p, .detail-page__meta-item)) {
  color: var(--town-ink-muted);
}

.page-band__text :deep(.breadcrumbs :is(a, span, li)),
.page-band__text :deep(.breadcrumbs li::before),
.page-band__text :deep(:is(p, span) a) {
  color: var(--town-ink-muted);
}

.page-band__text :deep(a:not(.button):is(:hover, :focus-visible)) {
  color: var(--town-ink);
}

.page-band__mark {
  justify-self: end;
  width: min(17rem, 80%);
}

/* The band's road takes its place, at the same height. */
.page-band__mark :deep(.s-ground) {
  display: none;
}

.page-band--compact {
  padding-top: var(--space-md);
}

.page-band--compact .page-band__text {
  padding-bottom: calc(var(--road) + var(--space-sm));
}

.page-band--compact .page-band__mark {
  display: none;
}

.page-band {
  --road: calc(min(17rem, 80vw) * 0.06);
}

.page-band--compact {
  --road: 0.45rem;
}

/* In em, so that larger browser text keeps one column. */
@media (min-width: 48em) {
  .page-band,
  .page-band--compact {
    --scene: min(34rem, 42vw);
    --road: calc(var(--scene) * 0.06);
    padding-top: var(--space-xl);
  }

  .page-band__grid {
    grid-template-columns: minmax(0, 1fr) var(--scene);
    gap: 0 var(--space-lg);
    align-items: center;
  }

  .page-band__text,
  .page-band--compact .page-band__text {
    padding-bottom: calc(var(--road) + var(--space-xl));
  }

  .page-band__mark,
  .page-band--compact .page-band__mark {
    display: block;
    align-self: end;
    width: 100%;
  }
}

/* Large browser text needs the room. */
@media (max-width: 19.99em), (min-width: 768px) and (max-width: 47.99em), (min-width: 1024px) and (max-width: 63.99em) {
  .page-band .page-band__mark {
    display: none;
  }

  .page-band__text {
    padding-bottom: calc(var(--road) + var(--space-lg));
  }
}
</style>
