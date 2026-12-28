<template>
  <section class="section bleed home-hero">
    <div class="wrap home-hero__inner">
      <div>
        <h1 class="title home-hero__title">Software built around your business.</h1>
        <p class="home-hero__lede">Custom applications, connected business systems, and websites for small businesses. You work directly with Wesley Ford, the engineer who builds them.</p>
        <div class="hero-actions">
          <NuxtLink to="/contact" class="button is-medium on-band">Discuss Your Project</NuxtLink>
          <NuxtLink to="/services" class="button is-medium on-band on-band--outline">Explore Services</NuxtLink>
        </div>
      </div>
      <figure class="home-hero__example">
        <div class="home-hero__card">
          <p class="home-hero__card-title">A message from your website</p>
          <p>"We're looking to add a 12x16 patio behind our house sometime in the spring. Do you do that?"</p>
        </div>
        <p class="home-hero__change">AI reads it. Nobody retypes it.</p>
        <div class="home-hero__card">
          <p class="home-hero__card-title">In your customer list</p>
          <dl>
            <div v-for="[label, value] in record" :key="label">
              <dt>{{ label }}</dt>
              <dd>{{ value }}</dd>
            </div>
          </dl>
        </div>
        <figcaption>An example. The name and message are made up.</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
const record = [
  ['Name', 'Sam Rivera'],
  ['Service', 'Patio installation'],
  ['Timing', 'Spring'],
  ['Status', 'Waiting for your approval'],
] as const
</script>

<style scoped>
.home-hero {
  --focus-ring: 2px solid var(--color-on-band); /* the teal ring is too dark on navy */
  margin-top: calc(-1 * var(--main-top)); /* sits against the navbar */
  background: var(--color-band);
}

.home-hero .home-hero__title {
  max-width: 12ch;
  margin-bottom: var(--space-md);
  font-size: clamp(2.3rem, 1.5rem + 3vw, 4rem);
  line-height: 1.06;
  color: var(--color-on-band);
}

.home-hero__lede {
  max-width: 44ch;
  margin: 0;
  font-size: var(--step-1);
  color: var(--color-on-band-muted);
}

/* Phones and small tablets keep the words only, so the services start sooner. */
.home-hero__example {
  display: none;
}

@media (min-width: 1024px) {
  .home-hero {
    display: flex;
    align-items: center;
    min-height: min(39rem, calc(100svh - var(--navbar-height)));
  }

  .home-hero__inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 28rem);
    align-items: center;
    column-gap: var(--space-xl);
    width: 100%;
  }

  .home-hero__example {
    display: block;
    margin: 0;
  }
}

.home-hero__card {
  padding: var(--space-md);
  border-radius: var(--radius-lg);
  background: var(--surface-card);
}

.home-hero__card p {
  margin: 0;
}

.home-hero__card .home-hero__card-title {
  margin-bottom: var(--space-2xs);
  font-family: var(--font-display);
  font-weight: var(--weight-display);
  color: var(--color-text-strong);
}

.home-hero__change {
  margin: var(--space-sm) 0;
  font-family: var(--font-display);
  font-size: var(--step-1);
  font-weight: var(--weight-display);
  color: var(--color-on-band);
}

.home-hero__card dl {
  display: grid;
  gap: var(--space-3xs);
  margin: 0;
}

.home-hero__card dl > div {
  display: grid;
  grid-template-columns: 5rem 1fr;
}

.home-hero__card dt {
  color: var(--color-text-muted);
}

.home-hero__card dd {
  margin: 0;
  color: var(--color-text-strong);
}

.home-hero__example figcaption {
  margin-top: var(--space-xs);
  font-size: var(--step--1);
  color: var(--color-on-band-muted);
}
</style>
