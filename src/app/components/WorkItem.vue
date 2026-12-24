<template>
  <article class="work-item" :class="{ 'work-item--image': image }">
    <img
      v-if="image"
      class="home-shot"
      v-bind="responsiveImage(image.src, '(min-width: 1024px) 50vw, 100vw')"
      :src="image.src"
      :alt="image.alt"
      :width="image.width"
      :height="image.height"
      :loading="eager ? undefined : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    >
    <div>
      <component :is="level" class="work-item__title">{{ title }}</component>
      <slot />
      <p class="work-item__links"><slot name="links" /></p>
    </div>
    <div v-if="$slots.aside"><slot name="aside" /></div>
  </article>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  level?: 'h2' | 'h3'
  image?: { src: string; alt: string; width: number; height: number }
  /** Load the image at once, for the first one in view. */
  eager?: boolean
}>(), {
  level: 'h3',
  image: undefined,
})
</script>

<style scoped>
.work-item {
  display: grid;
  gap: var(--space-md) var(--space-xl);
  align-items: start;
}

.work-item--image {
  align-items: center;
}

.work-item + .work-item {
  margin-top: var(--space-xl);
  padding-top: var(--space-xl);
  border-top: var(--border-hairline);
}

.work-item__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-3);
}

.work-item__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2xs) var(--space-lg);
  margin: var(--space-sm) 0 0;
  font-weight: var(--weight-semibold);
}

@media (min-width: 900px) {
  .work-item {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
