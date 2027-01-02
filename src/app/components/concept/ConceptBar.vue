<template>
  <nav class="bleed concept-bar" aria-label="Concepts">
    <div class="wrap concept-bar__inner">
      <NuxtLink v-for="item in CONCEPTS" :key="item.to" :to="item.to"><span>{{ item.letter }}</span><span class="concept-bar__name">: {{ item.name }}</span></NuxtLink>
      <NuxtLink to="/">Live Homepage</NuxtLink>
    </div>
  </nav>
</template>

<style scoped>
/* For comparing the drafts. Not part of any design. */
.concept-bar {
  margin-top: calc(-1 * var(--main-top));
  padding-block: 0;
  background: var(--surface-sunken);
  font-size: var(--step--1);
}

.concept-bar__inner {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-md);
}

.concept-bar a {
  display: inline-flex;
  align-items: center;
  min-width: 2.25rem;
  min-height: 2.75rem;
  color: var(--color-text-strong);
}

.concept-bar a.router-link-exact-active {
  font-weight: var(--weight-bold);
  text-decoration-thickness: 3px;
}

@media (max-width: 768px) {
  .concept-bar {
    padding-inline: 1.5rem;
  }

  .concept-bar__name {
    display: none;
  }

  .concept-bar a:not(:last-child) {
    justify-content: center;
    font-size: var(--step-0);
  }
}
</style>
