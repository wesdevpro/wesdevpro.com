<template>
  <section class="section home-why">
    <div class="container is-max-desktop">
      <SectionHeader
        eyebrow="Why Work With Me"
        title="One Engineer, Start to Finish"
        subtitle="Hiring an independent engineer should feel less risky than hiring an agency, not more. This is how I make sure it does."
      />

      <div class="why-grid">
        <div v-for="point in points" :key="point.title" class="why-point">
          <h3 class="title is-5 why-point__title">{{ point.title }}</h3>
          <p class="why-point__body">{{ point.body }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const points = [
  {
    title: 'You Talk to the Person Building It',
    body: 'There is no account manager passing messages along. The engineer you explain the problem to is the one who writes the code, so details don\'t get lost between a sales call and the build.',
  },
  {
    title: 'Scope and Price in Writing First',
    body: 'Before any work starts you get a written scope, a timeline, and a price. If something changes along the way, I tell you when I find it and we agree on it before I keep going.',
  },
  {
    title: 'You Own Everything',
    body: 'The source code, the hosting, the domain, and every account belong to you from the start. Nothing is locked to me or to a platform you would need my help to leave.',
  },
  {
    title: 'Built to Be Handed Over',
    body: 'I write plain, documented code on mainstream technology, the same discipline I use maintaining an open source library. Another developer can pick it up later without calling me first.',
  },
]
</script>

<style scoped>
.why-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-lg) var(--space-xl);
}

/* Hairline, not the 2px keyline: that signature is reserved for a minority
   of cards, and four in a row diluted it. */
.why-point {
  padding-top: var(--space-sm);
  border-top: var(--border-hairline);
}

.why-point__title {
  margin-bottom: 0.5rem;
}

.why-point__body {
  margin: 0;
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .why-grid {
    grid-template-columns: 1fr;
  }
}
</style>
