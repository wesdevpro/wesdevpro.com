<template>
  <section class="section bleed home-hero">
    <div class="wrap home-hero__inner">
      <h1 class="title home-hero__title">Software built around your business.</h1>
      <p class="home-hero__lede">Custom applications, connected business systems, and websites for small businesses. You work directly with Wesley Ford, the engineer who builds them.</p>
      <div class="hero-actions">
        <NuxtLink to="/contact" class="button is-medium on-band">Discuss Your Project</NuxtLink>
        <NuxtLink to="/services" class="button is-medium on-band on-band--outline">Explore Services</NuxtLink>
      </div>
    </div>
    <div class="home-hero__mark">
      <img :src="brandMark" width="288" height="288" alt="">
    </div>
  </section>
</template>

<script setup lang="ts">
import brandMark from '~/assets/images/wesdevpro-profile-logo.svg'
</script>

<style scoped>
/* The logo file as it is, enlarged and cropped by the band. The navbar loads
   the same file, so the picture costs no extra download. */
.home-hero {
  --focus-ring: 2px solid var(--color-on-band); /* the teal ring is too dark on navy */
  position: relative;
  overflow: hidden;
  margin-top: calc(-1 * var(--main-top)); /* sits against the navbar */
  background: var(--color-band);
}

.home-hero__inner {
  position: relative;
  z-index: 1;
}

.home-hero .home-hero__title {
  max-width: 12ch;
  margin-bottom: var(--space-md);
  font-size: min(clamp(2.3rem, 1.5rem + 3vw, 4rem), 11.5vw); /* the vw cap keeps words whole with large browser text */
  line-height: 1.06;
  color: var(--color-on-band);
}

.home-hero__lede {
  max-width: 44ch;
  margin: 0;
  font-size: var(--step-1);
  color: var(--color-on-band-muted);
}

/* Phones: half of it beside the buttons, cut by the band's right edge. It adds
   no height. Narrower screens and large text have no room beside the buttons. */
.home-hero__mark {
  position: absolute;
  right: calc(-7.5rem - max(0px, 390px - 100vw)); /* keeps clear of the button */
  bottom: -1rem;
  width: 15rem;
}

@media (max-width: 22.4em) {
  .home-hero__mark {
    display: none;
  }
}

/* Small tablets: beside the words. */
@media (min-width: 768px) and (max-width: 1023px) {
  .home-hero__mark {
    inset: 0 0 0 auto;
    width: 28%;
  }

  .home-hero__mark img {
    position: absolute;
    top: 50%;
    left: 0;
    max-width: none;
    width: 24rem;
    transform: translateY(-50%);
  }
}

@media (min-width: 1024px) {
  .home-hero {
    display: flex;
    align-items: center;
    min-height: min(39rem, calc(100svh - var(--navbar-height)));
  }

  .home-hero__mark {
    inset: 0 0 0 auto;
    width: 55%;
  }

  .home-hero__mark img {
    position: absolute;
    top: -25%;
    left: 22%;
    max-width: none;
    width: auto;
    height: 150%;
  }
}

@media (min-width: 1216px) {
  .home-hero__mark img {
    left: 6%;
  }
}

/* Large browser text needs the whole width. */
@media (min-width: 768px) and (max-width: 47.99em), (min-width: 1024px) and (max-width: 63.99em) {
  .home-hero__mark {
    display: none;
  }
}
</style>
