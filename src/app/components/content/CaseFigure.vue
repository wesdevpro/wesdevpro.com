<template>
  <figure class="case-figure">
    <img v-bind="responsiveImage(src, '(min-width: 600px) 544px, 100vw')" :src="src" :alt="alt" :width="width" :height="height" loading="lazy" decoding="async">
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
defineProps<{
  src: string
  alt: string
  caption: string
  width: number | string
  height: number | string
}>()
</script>

<style scoped>
.case-figure {
  max-width: 34rem;
  margin: var(--space-lg) 0;
}

.case-figure img {
  display: block;
  width: 100%;
  height: auto;
}

.case-figure figcaption {
  margin-top: var(--figure-gap);
  font-size: var(--step--1);
  font-style: normal;
  text-align: left;
  color: var(--color-text-muted);
}
</style>
