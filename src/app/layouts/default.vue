<template>
  <div class="site-shell">
    <a href="#main-content" class="skip-link">Skip to content</a>
    <header class="site-header">
      <NavBar />
    </header>
    <main id="main-content" class="container is-fluid site-main" tabindex="-1">
      <slot />
    </main>
    <NavFooter />
  </div>
</template>

<style scoped>
.skip-link {
  position: absolute;
  top: -6rem;
  left: var(--space-md);
  /* Above the sticky navbar (z-index 100). */
  z-index: 110;
  padding: 0.6em 1em;
  background: var(--surface-card);
  color: var(--color-text-strong);
  border: var(--border-hairline);
  border-radius: var(--radius-sm);
  transition: top var(--dur-fast) var(--ease-standard);
}

.skip-link:focus {
  top: var(--space-md);
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

@media (prefers-reduced-motion: reduce) {
  .skip-link {
    transition: none;
  }
}
</style>
