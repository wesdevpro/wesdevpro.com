<template>
  <blockquote class="pull-quote">
    <p><slot /></p>
    <!-- omit <cite> entirely until there's a real testimonial — never invent an attribution -->
    <cite v-if="attribution">{{ attribution }}</cite>
  </blockquote>
</template>

<script setup lang="ts">
defineProps<{ attribution?: string }>()
</script>

<style scoped>
.pull-quote {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: var(--weight-display);
  line-height: var(--leading-tight);
  color: var(--color-text-strong);
  max-width: var(--measure-lead);
  margin: 0;
}
.pull-quote p {
  margin: 0;
}
.pull-quote cite {
  display: block;
  margin-top: var(--space-2xs);
  font-style: normal;
  font-family: var(--font-body);
  font-size: var(--step--1);
  font-weight: var(--weight-regular);
  color: var(--color-text-muted);
}
</style>
