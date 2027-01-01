<template>
  <section class="section bleed home-hero">
    <div class="wrap home-hero__inner">
      <h1 class="title home-hero__title">Tell wesdevpro what's slowing you down.</h1>
      <p class="home-hero__lede">Custom software, connected systems, and websites for small businesses. You get a written scope and price before work starts.</p>

      <!-- The blanks have no name attribute, so the visitor's words can't end
           up in the address. -->
      <form class="home-hero__form" action="/contact" @submit.prevent="navigateTo('/contact')">
        <fieldset>
          <legend class="is-sr-only">Start your message</legend>
          <span class="home-hero__part">
            <label for="hero-business">Our business is</label>
            <input id="hero-business" ref="businessEl" class="home-hero__blank" type="text" placeholder="a roofing company" maxlength="500" autocomplete="off" autocapitalize="none" enterkeyhint="next" @input="save" @keydown.enter="toNeed">
          </span>
          <span class="home-hero__part">
            <label for="hero-need">and we need help with</label>
            <input id="hero-need" ref="needEl" class="home-hero__blank home-hero__blank--long" type="text" placeholder="scheduling jobs" maxlength="3000" autocomplete="off" autocapitalize="none" enterkeyhint="go" aria-describedby="hero-next" @input="save">
          </span>
        </fieldset>
        <div class="home-hero__go">
          <!-- Disabled until the page is ready, or an early press would lose
               the words. -->
          <button type="submit" class="button is-medium on-band" :disabled="!ready">Continue</button>
          <p id="hero-next">Next you add your name and email, and read it over. Nothing is sent yet.</p>
        </div>
      </form>
      <noscript data-allow-mismatch="children"><p class="home-hero__noscript">Starting a message here needs JavaScript. My <a href="/contact">email address</a> is on the contact page.</p></noscript>

      <p class="home-hero__unsure">Not sure what you need? <NuxtLink to="/services#fit-guide">Answer two questions</NuxtLink>, or <NuxtLink to="/services">read about the services</NuxtLink>.</p>
    </div>
    <div class="home-hero__mark">
      <img :src="brandMark" width="288" height="288" alt="">
    </div>
  </section>
</template>

<script setup lang="ts">
import brandMark from '~/assets/images/wesdevpro-profile-logo.svg'

// Read from the page instead of bound with v-model, which would clear anything
// typed before the page was ready.
const businessEl = useTemplateRef('businessEl')
const needEl = useTemplateRef('needEl')

// The contact page starts the message from these, however the visitor gets there.
const words = useHomeSentence()
const ready = ref(false)

onMounted(() => {
  businessEl.value!.value ||= words.value.business
  needEl.value!.value ||= words.value.need
  save()
  ready.value = true
})

function save() {
  words.value = { business: businessEl.value!.value, need: needEl.value!.value }
}

/** A phone's Go key would leave with half the sentence. */
function toNeed(event: KeyboardEvent) {
  if (event.isComposing || needEl.value!.value) return
  event.preventDefault()
  needEl.value!.focus()
}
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
  max-width: 22ch;
  margin-bottom: var(--space-xs);
  font-size: min(clamp(1.6rem, 1.3rem + 1.3vw, 2.4rem), 9vw); /* the vw cap keeps words whole with large browser text */
  line-height: 1.15;
  color: var(--color-on-band);
}

.home-hero__lede {
  max-width: 52ch;
  margin: 0;
  color: var(--color-on-band-muted);
}

.home-hero__form {
  margin-top: var(--space-md);
}

.home-hero__form fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  font-family: var(--font-display);
  font-size: min(1.6rem, 7.2vw);
  font-weight: var(--weight-medium);
  letter-spacing: -0.02em;
  line-height: 1.3;
  color: var(--color-on-band);
}

.home-hero__part {
  display: block;
}

.home-hero__part + .home-hero__part {
  margin-top: var(--space-xs);
}

.home-hero__blank {
  display: block;
  width: 100%;
  margin-top: var(--space-3xs);
  padding: 0.15em 0.3em;
  border: 0;
  border-bottom: 3px solid var(--color-on-band-border);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  background: color-mix(in srgb, var(--color-on-band) 8%, var(--color-band));
  color: var(--color-on-band);
  font: inherit;
  letter-spacing: inherit;
}

.home-hero__blank::placeholder {
  color: color-mix(in srgb, var(--color-on-band-border) 85%, var(--color-on-band)); /* 4.5:1 on the blank in every theme */
  opacity: 1;
}

.home-hero__blank:placeholder-shown {
  text-overflow: ellipsis;
}

.home-hero__blank:focus {
  border-bottom-color: var(--color-on-band);
}

.home-hero__go {
  margin-top: var(--space-md);
}

.home-hero__go p {
  max-width: 44ch;
  margin: var(--space-xs) 0 0;
  color: var(--color-on-band-muted);
}

/* Ready within a moment, so the button doesn't flash on every visit. */
@media (scripting: enabled) {
  .home-hero__go .button[disabled] {
    opacity: 1;
  }
}

.home-hero__noscript {
  margin: var(--space-sm) 0 0;
  color: var(--color-on-band-muted);
}

.home-hero__noscript a {
  color: var(--color-on-band);
}

.home-hero__unsure {
  max-width: 15rem; /* leaves the corner to the logo */
  margin: var(--space-md) 0 0;
  color: var(--color-on-band-muted);
}

.home-hero__unsure a {
  color: var(--color-on-band);
}

/* Phones: part of it beside the last lines, cut by the band's corner. It adds
   no height. Narrower screens and large text have no room for it. */
.home-hero__mark {
  position: absolute;
  right: calc(-7.5rem - max(0px, 390px - 100vw));
  bottom: -6rem;
  width: 14rem;
}

@media (max-width: 22.4em) {
  .home-hero__mark {
    display: none;
  }

  .home-hero__unsure {
    max-width: none;
  }
}

@media (min-width: 768px) {
  .home-hero__form fieldset {
    font-size: clamp(1.8rem, 0.5rem + 2.3vw, 2.9rem);
  }

  .home-hero__form {
    margin-top: var(--space-xl);
  }

  .home-hero__blank {
    display: inline-block;
    width: 10em;
    max-width: 100%;
    margin-left: 0.25em;
  }

  .home-hero__blank--long {
    width: 12.5em;
  }

  .home-hero__go {
    display: flex;
    align-items: center;
    gap: var(--space-md);
    margin-top: var(--space-lg);
  }

  .home-hero__go p {
    margin: 0;
  }

  .home-hero__unsure {
    max-width: none;
    margin-top: var(--space-lg);
  }

  .home-hero__mark {
    right: -14rem;
    bottom: -9rem;
    width: 24rem;
  }
}

@media (min-width: 1024px) {
  .home-hero {
    display: flex;
    align-items: center;
    min-height: min(42rem, calc(100svh - var(--navbar-height)));
  }

  .home-hero__mark {
    inset: 0 0 0 auto;
    width: 30%;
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

/* Large browser text needs the whole width. */
@media (min-width: 768px) and (max-width: 47.99em), (min-width: 1024px) and (max-width: 63.99em) {
  .home-hero__mark {
    display: none;
  }
}
</style>
