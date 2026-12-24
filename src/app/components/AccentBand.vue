<template>
  <section class="section band">
    <div class="wrap">
      <slot />
    </div>
  </section>
</template>

<style scoped>
/* Full-bleed teal, the concentrated end of the accent budget. At least one
   per page on Home and Services; never on every section. */
.band {
  --color-focus: var(--color-on-accent); /* the teal ring vanishes on teal */
  background: var(--color-accent);
  color: var(--color-on-accent); /* dark text in dark mode — #2DD2BC is too bright for reversed white */
}
.band :deep(h2),
.band :deep(h3) {
  color: var(--color-on-accent);
}
.band :deep(p) {
  color: var(--color-on-accent);
}
</style>
