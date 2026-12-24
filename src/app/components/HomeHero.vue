<template>
  <section class="section home-hero">
    <div class="wrap home-hero__grid">
      <div>
        <h1 class="title home-hero__title">I'm Wesley Ford. I build software and websites for small businesses.</h1>
        <p class="home-hero__lede">If your team retypes the same information every week, or your website is hard to update, I can help. You talk to me from the first call to launch, and I write the code.</p>
        <div class="hero-actions">
          <NuxtLink to="/contact" class="button is-primary is-medium">Start a Project</NuxtLink>
          <a href="#work" class="button is-light is-medium">See My Work</a>
        </div>
      </div>
      <figure class="home-hero__figure">
        <img
          class="home-shot"
          v-bind="responsiveImage('/images/work/imagine-land-works/estimator.webp', '(min-width: 530px) 480px, 100vw')"
          src="/images/work/imagine-land-works/estimator.webp"
          alt="Price estimator on the Imagine Land Works website: land clearing on a 2 acre lot shows an estimated range of $9,000 to $16,000."
          width="1280"
          height="920"
          fetchpriority="high"
        >
        <figcaption>The price estimator I built for Imagine Land Works, a land-clearing company in Florida.</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.home-hero__grid {
  display: grid;
  gap: var(--space-lg) var(--grid-gutter);
  align-items: center;
}

.home-hero .home-hero__title {
  max-width: 20ch;
  margin-bottom: var(--space-md);
  font-size: clamp(2rem, 1.55rem + 2vw, 3.25rem);
}

.home-hero__lede {
  max-width: 48ch;
  margin: 0;
  font-size: var(--step-1);
}

.home-hero__figure {
  max-width: 30rem;
  margin: 0;
}

.home-hero__figure figcaption {
  margin-top: var(--figure-gap);
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

@media (min-width: 900px) {
  .home-hero__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  }
}
</style>
