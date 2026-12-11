<template>
  <div class="code-sample">
    <pre ref="pre" class="code-sample__pre" tabindex="0"><code><slot /></code></pre>
    <CopyButton overlay :text="() => pre?.textContent ?? ''" label="Copy code" />
  </div>
</template>

<script setup lang="ts">
const pre = useTemplateRef<HTMLPreElement>('pre')
</script>

<style scoped>
/* Primarily for /buefy. Treated as a figure — captionable via the same
   Figure/figcaption pattern if needed. */
/* Inline-size containment: the longest code line scrolls inside the sample
   instead of widening whatever grid or flex column holds it. */
.code-sample {
  position: relative;
  contain: inline-size;
}

.code-sample__pre {
  font-family: var(--font-mono);
  font-size: var(--text-small);
  border: var(--border-hairline);
  border-radius: var(--radius-lg);
  background: var(--color-surface-1);
  overflow-x: auto;
  padding: var(--space-sm);
  margin: 0;
}

/* Touch screens show the copy button all the time (no hover), so the first
   line starts below it instead of running under it. */
@media (pointer: coarse) {
  .code-sample__pre {
    padding-top: calc(1.5rem + 2 * var(--space-2xs));
  }
}
</style>
