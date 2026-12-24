<template>
  <section class="section bleed band">
    <div class="wrap">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.band {
  --focus-ring: 2px solid var(--color-on-band); /* the teal ring is too dark on navy */
  /* Closes the page, so it runs into the footer (main's padding, footer's margin). */
  margin-bottom: calc(-1 * (var(--main-bottom) + 2rem));
  background: var(--color-band);
}
.band :deep(:is(h2, h3, p)) {
  color: var(--color-on-band);
}
</style>
