<template>
  <section class="section bleed page-band">
    <div class="wrap page-band__inner">
      <slot name="breadcrumbs" />
      <h1 class="title page-band__title">{{ title }}</h1>
      <p v-if="subtitle" class="page-band__subtitle">{{ subtitle }}</p>
      <slot />
    </div>
    <div class="page-band__mark">
      <img :src="brandMark" width="288" height="288" alt="">
    </div>
  </section>
</template>

<script setup lang="ts">
import brandMark from '~/assets/images/wesdevpro-profile-logo.svg'

// The page heading on Services, Work and About: the homepage hero's navy and
// cropped logo at a smaller size.
defineProps<{ title: string; subtitle?: string }>()
</script>

<style scoped>
.page-band {
  --focus-ring: 2px solid var(--color-on-band); /* the teal ring is too dark on navy */
  position: relative;
  overflow: hidden;
  margin-top: calc(-1 * var(--main-top)); /* sits against the navbar */
  padding-block: var(--space-xl);
  background: var(--color-band);
}

.page-band__inner {
  position: relative;
  z-index: 1;
}

.page-band .page-band__title {
  max-width: 20ch;
  margin-bottom: var(--space-sm);
  font-size: var(--step-4);
  line-height: 1.1;
  color: var(--color-on-band);
}

.page-band__subtitle {
  max-width: 52ch;
  margin: 0;
  font-size: var(--step-1);
  line-height: var(--leading-prose);
}

.page-band__inner :deep(p) {
  color: var(--color-on-band-muted);
}

.page-band__inner :deep(.breadcrumbs :is(a, span, li)),
.page-band__inner :deep(.breadcrumbs li::before) {
  color: var(--color-on-band-muted);
}

.page-band__inner :deep(.breadcrumbs a:is(:hover, :focus-visible)) {
  color: var(--color-on-band);
}

/* Phones and small tablets keep the words only: the text would run into the
   diamond. */
.page-band__mark {
  display: none;
}

@media (min-width: 1024px) {
  .page-band__mark {
    display: block;
    position: absolute;
    inset: 0 0 0 auto;
    width: 36%;
  }

  .page-band__mark img {
    position: absolute;
    top: 50%;
    left: 0;
    width: auto;
    max-width: none;
    height: min(150%, 30rem); /* smaller on a short band, so the inner diamond fits */
    transform: translateY(-50%);
  }
}
</style>
