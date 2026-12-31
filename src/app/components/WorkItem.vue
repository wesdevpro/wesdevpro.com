<template>
  <article class="work-item" :class="{ 'work-item--image': image }">
    <!-- The picture repeats the title's link for a pointer, so keyboards and
         screen readers get only the title. -->
    <component :is="to ? NuxtLink : 'div'" v-if="image" class="work-item__shot" :to="to" :tabindex="to ? -1 : undefined" :aria-hidden="to ? 'true' : undefined">
      <img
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
    </component>
    <div>
      <component :is="level" class="work-item__title">
        <NuxtLink v-if="to" :to="to">{{ title }}</NuxtLink>
        <template v-else>{{ title }}</template>
      </component>
      <slot />
      <p v-if="$slots.links" class="work-item__links"><slot name="links" /></p>
    </div>
    <div v-if="$slots.aside"><slot name="aside" /></div>
  </article>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'

withDefaults(defineProps<{
  title: string
  level?: 'h2' | 'h3'
  /** The case study, linked from the title and the picture. */
  to?: string
  image?: { src: string; alt: string; width: number; height: number }
  /** Load the image at once, for the first one in view. */
  eager?: boolean
}>(), {
  level: 'h3',
  to: undefined,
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

.work-item__shot {
  display: block;
}

a.work-item__shot .home-shot {
  transition: border-color var(--dur-fast) var(--ease-standard);
}

@media (hover: hover) {
  a.work-item__shot:hover .home-shot {
    border-color: var(--color-accent);
  }
}

.work-item__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-3);
}

/* Under a section heading, a step smaller than it. */
h3.work-item__title {
  font-size: var(--step-2);
}

.work-item__title a {
  text-decoration-line: underline;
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
