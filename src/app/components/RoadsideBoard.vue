<template>
  <!-- A link here repeats the title's for a pointer, so keyboards and screen
       readers get only the title. -->
  <component :is="to ? NuxtLink : 'div'" class="billboard" :to="to" :tabindex="to ? -1 : undefined" :aria-hidden="to ? 'true' : undefined">
    <img
      v-bind="responsiveImage(src, '(min-width: 1024px) 50vw, 100vw')"
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="eager ? undefined : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    >
  </component>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'

withDefaults(defineProps<{
  src: string
  alt: string
  width?: number
  height?: number
  /** The case study the picture belongs to. */
  to?: string
  /** Load at once, for a picture in view when the page opens. */
  eager?: boolean
}>(), { width: 1600, height: 900, to: undefined })
</script>

<style scoped>
/* A roadside board. Its parent is .on-road, which cuts the legs where the road
   starts, and leaves --legs of room under the board. */
.billboard {
  position: relative;
  display: block;
  margin-bottom: var(--legs, 4rem);
  border: clamp(0.4rem, 0.8vw, 0.65rem) solid var(--town-board);
  background: var(--town-board);
}

.billboard::before,
.billboard::after {
  content: '';
  position: absolute;
  top: 100%;
  width: clamp(0.8rem, 1.4vw, 1.2rem);
  height: 60rem;
  background: var(--town-board);
}

.billboard::before { left: 16%; }
.billboard::after { right: 16%; }

/* The same shape for every picture. It leaves out the blank end of the
   Imagine Land Works screenshot. */
.billboard img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1600 / 815;
  object-fit: cover;
  object-position: 0 0;
}

@media (forced-colors: active) {
  .billboard { border-color: CanvasText; }
}
</style>
