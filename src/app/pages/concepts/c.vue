<template>
  <div class="in-writing">
    <ConceptBar />
    <section class="section bleed iw-hero">
      <div class="iw-hero__mark"><MarkPieces /></div>
      <div class="wrap iw-hero__inner">
        <h1 class="iw-hero__title">Tell wesdevpro what's slowing you down.</h1>
        <p class="iw-hero__lede">Custom software, connected systems, and websites for small businesses. You get a written scope and price before work starts.</p>
        <ConceptSentence button-class="iw-button" />
      </div>
    </section>

    <section class="section bleed iw-scope" aria-labelledby="iw-scope-title">
      <div class="wrap iw-scope__inner">
        <div class="iw-scope__say">
          <h2 id="iw-scope-title">Nothing starts until you agree to it.</h2>
          <p>The first call and the written scope are free. The scope answers four questions before any work begins.</p>
        </div>
        <ul class="iw-sheet">
          <li v-for="item in SCOPE" :key="item.title"><h3>{{ item.title }}</h3><p>{{ item.body }}</p></li>
        </ul>
      </div>
    </section>

    <section class="section bleed iw-services" aria-labelledby="iw-services-title">
      <div class="wrap">
        <h2 id="iw-services-title">What You Can Hire wesdevpro For</h2>
        <ul>
          <li v-for="service in services" :key="service.path">
            <NuxtLink :to="service.path"><h3>{{ service.title }}</h3><p>{{ service.summary }}</p></NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <section class="section bleed iw-buy" aria-labelledby="iw-buy-title">
      <div class="wrap">
        <h2 id="iw-buy-title">If you can buy it, I'll tell you to buy it.</h2>
        <p>Buying comes before building. If a tool you can buy would do the job, you hear that first.</p>
      </div>
    </section>

    <section class="section iw-work" aria-labelledby="iw-work-title">
      <div class="wrap">
        <h2 id="iw-work-title">Selected Work</h2>
        <NuxtLink class="iw-work__shot" to="/work/imagine-land-works" tabindex="-1" aria-hidden="true">
          <img v-bind="responsiveImage(CLIENT_SITE.src, '(min-width: 1280px) 1280px, 100vw')" :src="CLIENT_SITE.src" :alt="CLIENT_SITE.alt" width="1600" height="900" loading="lazy" decoding="async">
        </NuxtLink>
        <div class="iw-work__row">
          <div>
            <h3><NuxtLink to="/work/imagine-land-works">Imagine Land Works</NuxtLink></h3>
            <p>A land-clearing and site-prep company in Lakeland, Florida. I built its website. For three of its services, visitors pick a lot size to see a rough price range before they ask for a quote.</p>
          </div>
          <div>
            <h3><NuxtLink to="/work/buefy">Buefy</NuxtLink></h3>
            <p>A free library of buttons, forms, tables, and other parts that developers use to build web applications. I'm its lead maintainer.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section bleed iw-own" aria-labelledby="iw-own-title">
      <div class="wrap">
        <h2 id="iw-own-title">You own the result.</h2>
        <p>At handover you get the code, the accounts listed in the scope, and documentation another developer can follow. <NuxtLink to="/services#ownership">Who owns what</NuxtLink></p>
      </div>
    </section>

    <HomeAbout class="iw-about" />
    <HomeCalculator />

    <section class="section bleed iw-end" aria-labelledby="iw-end-title">
      <div class="wrap">
        <h2 id="iw-end-title">Tell me what you need built.</h2>
        <p>Describe the problem in a few sentences. I read every message myself and write the reply. The first call and the written scope are free.</p>
        <p><NuxtLink to="/contact" class="button is-medium iw-button">Discuss Your Project</NuxtLink></p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import ConceptBar from '~/components/concept/ConceptBar.vue'
import ConceptSentence from '~/components/concept/ConceptSentence.vue'
import MarkPieces from '~/components/concept/MarkPieces.vue'

useSeoMeta({ title: 'Concept C: In Writing', description: 'A draft of the homepage that sets the terms of a project at poster size.', robots: 'noindex, nofollow' })

const { data: services } = await useServices()

const SCOPE = [
  { title: 'What Will Be Built', body: 'In words you can check, not technical terms.' },
  { title: 'What Is Left Out', body: 'So nobody finds out halfway through.' },
  { title: 'How Long It Should Take', body: 'In short stages, with working pieces to look at along the way.' },
  { title: 'What It Costs', body: 'The price, before you decide.' },
]
</script>

<style scoped>
/* One sentence to a screen, each on its own color. */
.in-writing {
  --field: var(--color-accent);
  --on-field: #FFFFFF;
  --on-field-soft: #EAF6F4;
  --poster: clamp(2.9rem, 0.9rem + 8.6vw, 9rem);
}

[data-theme="dark"] .in-writing {
  --on-field: #10161B;
  --on-field-soft: #17242A;
}

[data-theme="night"] .in-writing {
  --on-field: #1C0A26;
  --on-field-soft: #2A1236;
}

.iw-hero,
.iw-buy {
  --hero-ink: var(--on-field);
  --hero-muted: var(--on-field-soft);
  --focus-ring: 3px solid var(--on-field);
  background: var(--field);
}

.iw-hero {
  --blank-bg: color-mix(in srgb, var(--field) 88%, black);
  --blank-line: var(--on-field);
  --blank-example: var(--on-field-soft);
  position: relative;
  overflow: hidden;
}

[data-theme="dark"] .iw-hero,
[data-theme="night"] .iw-hero {
  --blank-bg: color-mix(in srgb, var(--field) 80%, white);
}

.iw-hero__inner {
  position: relative;
  z-index: 1;
}

.iw-hero .iw-hero__title {
  margin: 0;
  color: var(--on-field);
  font-size: var(--step-2);
}

.iw-hero__lede {
  max-width: 56ch;
  margin: var(--space-3xs) 0 0;
  color: var(--on-field-soft);
}

.in-writing .iw-hero .sentence :deep(fieldset) {
  --sentence-phone: clamp(1.3rem, 8.1vw, 2.9rem);
  --sentence-wide: clamp(2.6rem, 0.3rem + 4.7vw, 6rem);
  font-weight: var(--weight-bold);
  letter-spacing: -0.04em;
  line-height: 1.12;
}

.iw-hero :deep(.home-hero__blank) {
  border-bottom-width: 5px;
}

/* The logo, in the field's own color. */
.iw-hero__mark {
  position: absolute;
  right: -8rem;
  bottom: -6rem;
  width: 17rem;
}

.in-writing .iw-hero .iw-hero__mark .mark {
  --from: color-mix(in srgb, var(--field) 84%, black);
  --to: color-mix(in srgb, var(--field) 76%, black);
  --core-from: color-mix(in srgb, var(--field) 80%, white);
  --core-to: color-mix(in srgb, var(--field) 72%, white);
}

.in-writing :deep(.iw-button) {
  border-color: var(--on-field);
  background: var(--on-field);
  color: var(--field);
}

:is(.iw-scope, .iw-buy, .iw-own, .iw-end) h2 {
  margin: 0;
  color: inherit;
  font-size: var(--poster);
  font-weight: var(--weight-bold);
  letter-spacing: -0.045em;
  line-height: 0.96;
  text-wrap: balance;
}

:is(.iw-scope__say, .iw-buy, .iw-own, .iw-end) p {
  max-width: 40em;
  margin: var(--space-lg) 0 0;
  color: inherit;
  font-size: var(--step-1);
}

.iw-scope {
  color: var(--color-text-strong);
}

.iw-scope__inner {
  display: grid;
  gap: var(--space-xl);
}

.iw-sheet {
  margin: 0;
  padding: clamp(1.5rem, 4vw, 3rem);
  background: #FFFFFF;
  box-shadow: 0 1.5rem 3rem -1rem rgb(0 20 40 / 0.28);
  list-style: none;
}

.iw-sheet li + li {
  margin-top: var(--space-md);
  padding-top: var(--space-md);
  border-top: 2px solid #002F5A;
}

.iw-sheet h3 {
  margin: 0;
  color: #002F5A;
  font-size: var(--step-3);
}

.iw-sheet p {
  margin: var(--space-3xs) 0 0;
  color: #2A2F35;
}

.iw-services {
  --focus-ring: 3px solid var(--color-on-band);
  background: var(--color-band);
}

.iw-services h2 {
  margin: 0 0 var(--space-md);
  color: var(--color-on-band-muted);
  font-size: var(--step-2);
}

.iw-services li a {
  display: grid;
  gap: var(--space-2xs) var(--space-xl);
  align-items: center;
  padding-block: var(--space-md);
  color: var(--color-on-band);
  text-decoration: none;
}

.iw-services h3 {
  margin: 0;
  color: inherit;
  font-size: clamp(2.3rem, 1rem + 5.4vw, 6rem);
  letter-spacing: -0.045em;
  line-height: 1.02;
  text-decoration: underline;
  text-decoration-thickness: 0.05em;
  text-underline-offset: 0.12em;
}

.iw-services p {
  margin: 0;
  color: var(--color-on-band-muted);
}

@media (hover: hover) {
  .iw-services li a {
    transition: padding-left 220ms var(--ease-standard);
  }

  .iw-services li a:hover {
    padding-left: 1.5rem;
  }
}

.iw-buy {
  color: var(--on-field);
}

.iw-work :is(h2, h3) {
  margin: 0;
}

.iw-work h2 {
  font-size: var(--step-4);
}

.iw-work__shot {
  display: block;
  margin-top: var(--space-lg);
}

.iw-work__shot img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1600 / 815; /* leaves out the blank end of the screenshot */
  border: var(--border-hairline);
  object-fit: cover;
  object-position: 0 0;
}

.iw-work__row {
  display: grid;
  gap: var(--space-lg) var(--space-xl);
  margin-top: var(--space-lg);
}

.iw-work__row h3 {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-3);
}

.iw-own {
  background: var(--surface-raised);
  color: var(--color-text-strong);
}

.in-writing .iw-about {
  padding-block: var(--section-y);
}

.in-writing .iw-about :deep(.wrap) {
  padding-top: 0;
  border: 0;
}

.iw-end {
  --field: var(--color-band);
  --on-field: var(--color-on-band);
  --focus-ring: 3px solid var(--color-on-band);
  margin-bottom: calc(-1 * (var(--main-bottom) + 2rem));
  background: var(--color-band);
  color: var(--color-on-band);
}

@media (min-width: 768px) {
  .iw-hero .sentence :deep(.home-hero__part) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.1em 0.3em;
  }

  .iw-hero .sentence :deep(.home-hero__field) {
    margin-left: 0;
  }

  .iw-hero__mark {
    right: -16rem;
    bottom: -14rem;
    width: 38rem;
  }

  .iw-work__row {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1024px) {
  .iw-hero {
    display: flex;
    align-items: center;
    min-height: calc(100svh - var(--navbar-height) - 2.75rem);
    padding-block: var(--space-md);
  }

  .iw-hero__mark {
    top: -12%;
    right: -20rem;
    bottom: auto;
    width: 62rem;
  }

  .iw-hero .sentence :deep(.home-hero__form),
  .iw-hero .sentence :deep(.home-hero__go) {
    margin-top: var(--space-md);
  }

  .iw-hero :deep(.home-hero__unsure) {
    margin-top: var(--space-md);
  }

  .iw-scope__inner {
    grid-template-columns: 7fr 5fr;
    align-items: center;
  }

  .iw-scope h2 {
    font-size: clamp(4rem, 6.4vw, 7rem);
  }

  .iw-sheet {
    transform: rotate(1.6deg);
  }

  .iw-services li a {
    grid-template-columns: 1fr 23rem;
  }

  :is(.iw-scope, .iw-buy, .iw-own, .iw-end) {
    padding-block: clamp(5rem, 9vw, 9rem);
  }
}
</style>
