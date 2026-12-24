<template>
  <div v-if="src" class="media-frame">
    <!-- width/height give the browser an aspect ratio before the file
         loads; CSS sets the rendered size. -->
    <img
      class="media-frame__image"
      :src="src"
      :alt="alt || ''"
      width="1600"
      height="900"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    >
  </div>
  <div v-else class="media-placeholder" aria-hidden="true" />
</template>

<script setup lang="ts">
interface Props {
  src?: string
  alt?: string
  /** Load immediately, for an image that is in view on page load. */
  eager?: boolean
}

withDefaults(defineProps<Props>(), {
  src: undefined,
  alt: undefined,
  eager: false,
})
</script>

<style scoped>
.media-frame {
  overflow: hidden;
  border: var(--border-hairline);
  border-radius: var(--radius-lg);
  background: var(--surface-card);
  box-shadow: var(--shadow-soft);
}

.media-frame__image {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
</style>
