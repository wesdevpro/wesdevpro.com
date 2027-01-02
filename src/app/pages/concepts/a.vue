<template>
  <div class="open">
    <ConceptBar />
    <section class="section bleed open-hero">
      <div class="wrap open-hero__inner">
        <h1 class="title open-hero__title">Tell wesdevpro what's slowing you down.</h1>
        <p class="open-hero__lede">Custom software, connected systems, and websites for small businesses. You get a written scope and price before work starts.</p>
        <ConceptSentence button-class="is-primary" />
      </div>
      <div class="open-hero__mark"><MarkPieces /></div>
    </section>

    <section class="bleed open-work" aria-labelledby="open-work-title">
      <NuxtLink class="open-work__shot" to="/work/imagine-land-works" tabindex="-1" aria-hidden="true">
        <img v-bind="responsiveImage(CLIENT_SITE.src, '100vw')" :src="CLIENT_SITE.src" :alt="CLIENT_SITE.alt" width="1600" height="900" loading="lazy" decoding="async">
      </NuxtLink>
      <div class="open-work__text">
        <h2 id="open-work-title" class="title">A Price Range Before Anyone Has to Ask</h2>
        <p>Imagine Land Works clears land in Lakeland, Florida. I built its website. For three of its services, visitors pick a lot size to see a rough price range before they ask for a quote.</p>
        <p class="open-work__links"><NuxtLink to="/work/imagine-land-works">Read the case study</NuxtLink> <NuxtLink to="/work/buefy">See Buefy, the library I maintain</NuxtLink></p>
      </div>
    </section>

    <section class="bleed open-services" aria-labelledby="open-services-title">
      <div class="wrap"><h2 id="open-services-title" class="title">What You Can Hire wesdevpro For</h2></div>
      <ul>
        <li v-for="service in services" :key="service.path">
          <NuxtLink :to="service.path">
            <h3>{{ service.title }}</h3>
            <p>{{ service.summary }}</p>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="section open-promises" aria-labelledby="open-promises-title">
      <div class="wrap">
        <h2 id="open-promises-title" class="title">How Projects Are Run</h2>
        <div class="open-promises__grid">
          <MarkPieces class="open-promises__mark" :only="lit" />
          <article v-for="(item, i) in PROMISES" :key="item.title" @pointerenter="lit = i" @pointerleave="lit = undefined">
            <MarkPieces class="open-promises__small" :only="i" />
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <HomeCalculator />
    <HomeAbout class="open-about" />
    <ContactHero />
  </div>
</template>

<script setup lang="ts">
import ConceptBar from '~/components/concept/ConceptBar.vue'
import ConceptSentence from '~/components/concept/ConceptSentence.vue'
import MarkPieces from '~/components/concept/MarkPieces.vue'

useSeoMeta({ title: 'Concept A: The Open Mark', description: 'A draft of the homepage, built from the shapes of the wesdevpro logo.', robots: 'noindex, nofollow' })

const { data: services } = await useServices()
const lit = ref<number>()
</script>

<style scoped>
.open {
  --cut: clamp(3rem, 12vw, 11rem); /* the logo's 45 degrees, wherever an edge is cut */
  --facet-1: #002F5A;
  --facet-2: #00547A;
  --facet-3: #0F756D;
}

[data-theme="night"] .open {
  --facet-1: #3E1C4A;
  --facet-2: #5A2C72;
  --facet-3: #7A3A8C;
}

.open-hero {
  --hero-ink: var(--color-text-strong);
  --hero-muted: var(--color-text);
  --blank-bg: var(--surface-raised);
  --blank-line: var(--color-accent);
  --blank-example: var(--color-text-muted);
  position: relative;
  overflow: hidden;
}

.open-hero__inner {
  position: relative;
  z-index: 1;
}

.open-hero .open-hero__title {
  max-width: 13ch;
  margin-bottom: var(--space-sm);
  font-size: clamp(2.3rem, 1.4rem + 3.6vw, 4.4rem);
  line-height: 1.02;
}

.open-hero__lede {
  max-width: 44ch;
}

.open-hero__mark {
  position: absolute;
  right: -7.5rem;
  bottom: -4.5rem;
  width: 15rem;
}

.open-hero :deep(.home-hero__pause) {
  color: var(--color-link);
}

/* Once, as the page opens. Only the position moves, so nothing waits to be read. */
@media (prefers-reduced-motion: no-preference) {
  .open-hero__mark :deep(.mark__side) {
    animation: join 900ms var(--ease-standard) backwards;
  }

  .open-hero__mark :deep(.mark__out--0) { --dx: -46px; --dy: -46px; }
  .open-hero__mark :deep(.mark__out--1) { --dx: 46px; --dy: -46px; }
  .open-hero__mark :deep(.mark__out--2) { --dx: -46px; --dy: 46px; }
  .open-hero__mark :deep(.mark__out--3) { --dx: 46px; --dy: 46px; }

  /* Opens again as the visitor scrolls on to the work. */
  @supports (animation-timeline: scroll()) {
    .open-hero__mark :deep(.mark__out) {
      animation: part linear both;
      animation-timeline: scroll(root);
      animation-range: 0 90vh;
    }
  }
}

@keyframes join {
  from { transform: translate(var(--dx), var(--dy)); }
}

@keyframes part {
  to { transform: translate(var(--dx), var(--dy)); }
}

/* The work picture comes out of the same angle as the logo. */
.open-work {
  display: grid;
  background: var(--facet-1);
}

.open-work__shot img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1600 / 815; /* leaves out the blank end of the screenshot */
  object-fit: cover;
  object-position: 0 0;
}

.open-work__text {
  padding: var(--space-xl) 1.5rem;
}

.open-work__text :is(h2, p, a) {
  color: #FAF8F4;
}

.open-work__text h2 {
  font-size: var(--step-4);
}

.open-work__links {
  display: flex;
  margin-top: var(--space-md);
  flex-wrap: wrap;
  gap: var(--space-2xs) var(--space-lg);
  font-weight: var(--weight-semibold);
}

.open-services {
  padding-block: var(--section-y);
  overflow: hidden;
}

.open-services .wrap {
  padding-inline: 1.5rem;
}

.open-services ul {
  margin: var(--space-lg) 0 0;
}

.open-services li + li {
  margin-top: calc(-1 * var(--step));
}

.open-services li:nth-child(1) { --face: var(--facet-1); --step: 0px; }
.open-services li:nth-child(2) { --face: var(--facet-2); --step: 2.5rem; }
.open-services li:nth-child(3) { --face: var(--facet-3); --step: 2.5rem; }

.open-services li a {
  display: block;
  padding: 2.5rem 1.5rem 5rem;
  background: var(--face);
  clip-path: polygon(0 0, calc(100% - 2.5rem) 0, 100% 2.5rem, 100% 100%, 0 100%);
  color: #FAF8F4;
  text-decoration: none;
}

.open-services li:last-child a {
  padding-bottom: 2.5rem;
}

.open-services li :is(h3, p) {
  margin: 0;
  color: inherit;
}

.open-services h3 {
  font-size: clamp(1.9rem, 1.2rem + 3vw, 3.6rem);
  line-height: 1.05;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.14em;
}

.open-services li p {
  max-width: 46ch;
  margin-top: var(--space-sm);
}

.open-services li a:focus-visible {
  outline: 3px solid #FAF8F4;
  outline-offset: -8px;
}

.open-promises__grid {
  display: grid;
  gap: var(--space-lg);
  margin-top: var(--space-lg);
}

.open-promises .open-promises__mark {
  display: none;
}

.open-promises article {
  display: grid;
  grid-template-columns: 3.5rem 1fr;
  gap: 0 var(--space-sm);
}

.open-promises article > :not(svg) {
  grid-column: 2;
  margin: 0;
}

.open-promises__small {
  grid-row: 1 / span 2;
  width: 3.5rem;
}

.open-promises h3 {
  font-size: var(--step-2);
}

.open-about {
  padding-bottom: var(--section-y);
}

@media (min-width: 768px) {
  .open-hero__mark {
    right: -11rem;
    bottom: -8rem;
    width: 24rem;
  }
}

@media (min-width: 1024px) {
  .open-hero {
    display: flex;
    align-items: center;
    min-height: min(54rem, calc(100svh - var(--navbar-height) - 2.75rem));
    padding-block: var(--space-lg);
  }

  .open-hero__mark {
    top: 50%;
    right: max(-15rem, calc(50vw - 62rem));
    bottom: auto;
    width: min(54rem, 60vw);
    transform: translateY(-50%);
  }

  .open-hero :deep(fieldset) {
    --sentence-wide: clamp(1.5rem, 0.6rem + 1.3vw, 2.1rem);
  }

  .open-work {
    grid-template-columns: 66% 1fr;
    align-items: center;
    padding: 0;
  }

  .open-work__shot {
    display: block;
    clip-path: polygon(0 0, calc(100% - var(--cut)) 0, 100% 50%, calc(100% - var(--cut)) 100%, 0 100%);
  }

  .open-work__text {
    max-width: 34rem;
    padding: var(--space-lg) 3rem var(--space-lg) var(--space-md);
  }

  .open-services {
    padding-inline: 0;
  }

  .open-services .wrap {
    padding-inline: max(5rem, calc(50vw - 640px)); 
    max-width: none;
  }

  .open-services ul {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: var(--space-xl);
  }

  /* Three pieces that fit into each other. */
  .open-services li + li {
    margin-top: 0;
    margin-left: -4.5rem;
  }

  .open-services li { position: relative; }
  .open-services li:nth-child(1) { z-index: 3; }
  .open-services li:nth-child(2) { z-index: 2; }

  .open-services li a,
  .open-services li:last-child a {
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 26rem;
    padding: 2rem 7rem 2rem 8rem;
    clip-path: polygon(0 0, calc(100% - 6rem) 0, 100% 50%, calc(100% - 6rem) 100%, 0 100%);
    transition: padding-left 220ms var(--ease-standard);
  }

  .open-services li:first-child a { padding-left: max(5rem, calc(50vw - 640px)); }
  .open-services li:last-child a { clip-path: none; padding-right: 4rem; }
  .open-services h3 { font-size: clamp(1.9rem, 2.7vw, 2.9rem); }

  .open-promises__grid {
    grid-template-columns: 1fr 24rem 1fr;
    align-items: center;
    gap: var(--space-xl) var(--space-xl);
  }

  .open-promises .open-promises__mark {
    display: block;
    grid-area: 1 / 2 / span 2;
    width: 24rem;
  }

  .open-promises__mark :deep(g) {
    transition: opacity 220ms var(--ease-standard);
  }

  .open-promises .open-promises__small {
    display: none;
  }

  .open-promises article { display: block; }
  .open-promises article:nth-of-type(odd) { grid-column: 1; text-align: right; }
  .open-promises article:nth-of-type(even) { grid-column: 3; }
  .open-promises article:nth-of-type(-n + 2) { grid-row: 1; }
  .open-promises article:nth-of-type(n + 3) { grid-row: 2; }
  .open-promises article p { margin-top: var(--space-2xs); }
}

@media (max-width: 768px) {
  .open-hero :deep(.home-hero__unsure) { max-width: 13rem; }
}
</style>
