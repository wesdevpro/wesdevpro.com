<template>
  <section class="section band">
    <div class="wrap">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.band {
  --color-focus: var(--color-on-band); /* the teal ring vanishes on teal */
  background: var(--color-band);
}
.band :deep(:is(h2, h3, p)) {
  color: var(--color-on-band);
}
</style>
