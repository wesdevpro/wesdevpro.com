<template>
  <!-- Markdown code fences. Same markup as Nuxt Content's own ProsePre, in a
       wrapper that carries the copy button. It copies `code`, the fence's
       source exactly as written, not the highlighted HTML. -->
  <div class="prose-pre">
    <pre :class="$props.class" tabindex="0"><slot /></pre>
    <CopyButton v-if="code" overlay :text="code" label="Copy code" />
  </div>
</template>

<script setup lang="ts">
defineProps({
  code: { type: String, default: '' },
  language: { type: String, default: null },
  filename: { type: String, default: null },
  highlights: { type: Array, default: () => [] },
  meta: { type: String, default: null },
  class: { type: String, default: null },
})
</script>

<style scoped>
/* Long lines scroll inside the block instead of widening the column. */
.prose-pre {
  position: relative;
  contain: inline-size;
}

/* Bulma spaces `.content pre:not(:last-child)`; inside the wrapper the pre
   is always last, so the wrapper takes that spacing instead. */
.prose-pre:not(:last-child) {
  margin-bottom: var(--bulma-content-block-margin-bottom);
}

/* Touch screens show the copy button all the time (no hover), so the first
   line starts below it instead of running under it. */
@media (pointer: coarse) {
  .prose-pre > pre {
    padding-top: calc(1.5rem + 2 * var(--space-2xs));
  }
}
</style>

<style>
pre code .line {
  display: block;
}
</style>
