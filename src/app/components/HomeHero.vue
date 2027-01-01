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
            <span class="home-hero__field">
              <input id="hero-business" ref="businessEl" class="home-hero__blank" :class="{ 'is-cycling': cycling }" type="text" :placeholder="example.business" maxlength="500" autocomplete="off" autocapitalize="none" enterkeyhint="next" @input="save" @keydown.enter="toNeed" @focus="stopForGood">
              <span v-if="cycling" class="home-hero__examples" aria-hidden="true">
                <Transition name="example" :css="moving"><span :key="index">{{ EXAMPLES[index]!.business }}</span></Transition>
              </span>
              <span class="home-hero__longest" aria-hidden="true">{{ longest('business') }}</span>
            </span>
          </span>
          <span class="home-hero__part">
            <label for="hero-need">and we need help with</label>
            <span class="home-hero__field home-hero__field--long">
              <input id="hero-need" ref="needEl" class="home-hero__blank" :class="{ 'is-cycling': cycling }" type="text" :placeholder="example.need" maxlength="3000" autocomplete="off" autocapitalize="none" enterkeyhint="go" aria-describedby="hero-next" @input="save" @focus="stopForGood">
              <span v-if="cycling" class="home-hero__examples" aria-hidden="true">
                <Transition name="example" :css="moving"><span :key="index">{{ EXAMPLES[index]!.need }}</span></Transition>
              </span>
              <span class="home-hero__longest" aria-hidden="true">{{ longest('need') }}</span>
            </span>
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
      <!-- WCAG 2.2.2: what changes by itself needs a way to stop it. Hidden
           once a blank is selected, which stops it for good. -->
      <button type="button" class="home-hero__pause" :class="{ 'is-idle': !started || stopped }" @click="togglePause">{{ paused ? 'Play Examples' : 'Pause Examples' }}</button>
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

// Examples of who might write and what about, not clients. Each pair completes
// the sentence, and names something on the services pages.
const EXAMPLES = [
  { business: 'a roofing company', need: 'scheduling jobs' },
  { business: 'a coffee shop', need: 'online orders' },
  { business: 'a church', need: 'a new website' },
  { business: 'a law office', need: 'sorting email with AI' },
  { business: 'a plumbing shop', need: 'sending invoices' },
  { business: 'a dental office', need: 'connecting our tools' },
  { business: 'a hair salon', need: 'booking appointments' },
  { business: 'a lawn service', need: 'tracking job costs' },
  { business: 'a tax office', need: 'reading receipts with AI' },
  { business: 'a nonprofit', need: 'tracking donations' },
  { business: 'a repair shop', need: 'cutting paperwork' },
  { business: 'a bakery', need: 'weekly sales reports' },
]
const INTERVAL_MS = 3500

/** Widens a blank for its longest example, when the visitor's own letter
 *  spacing needs more room than it has. */
const longest = (part: 'business' | 'need') =>
  EXAMPLES.map((pair) => pair[part]).reduce((long, text) => (text.length > long.length ? text : long))

const index = ref(0)
/** Changing by itself. It can only start in the browser. */
const started = ref(false)
const paused = ref(false)
const stopped = ref(false)
const cycling = computed(() => started.value && !paused.value && !stopped.value)
/** False until the first change, so that starting doesn't animate. */
const moving = ref(false)
/** The placeholder stays the same while the examples move on top of it, so a
 *  screen reader doesn't find a different one each time. */
const example = shallowRef(EXAMPLES[0]!)
let timer: ReturnType<typeof setInterval> | undefined

watch(cycling, (now) => {
  clearInterval(timer)
  moving.value = false
  if (!now) {
    example.value = EXAMPLES[index.value]!
    return
  }
  timer = setInterval(() => {
    if (document.hidden) return
    moving.value = true
    index.value = (index.value + 1) % EXAMPLES.length
  }, INTERVAL_MS)
}, { flush: 'sync' })
onBeforeUnmount(() => clearInterval(timer))

function stopForGood() {
  stopped.value = true
}

function togglePause() {
  paused.value = !paused.value
}

onMounted(() => {
  businessEl.value!.value ||= words.value.business
  needEl.value!.value ||= words.value.need
  save()
  ready.value = true

  const blanks = [businessEl.value!, needEl.value!]
  const inUse = blanks.some((blank) => blank.value || blank === document.activeElement)
  started.value = !inUse && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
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

.home-hero__field {
  position: relative;
  display: flex;
  margin-top: var(--space-3xs);
}

.home-hero__blank {
  width: 100%;
  min-width: 0;
  padding: 0.15em 0.3em;
  border: 0;
  border-bottom: 3px solid var(--color-on-band-border);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  background: color-mix(in srgb, var(--color-on-band) 8%, var(--color-band));
  color: var(--color-on-band);
  font: inherit;
  letter-spacing: inherit;
}

.home-hero__blank::placeholder,
.home-hero__examples {
  color: color-mix(in srgb, var(--color-on-band-border) 85%, var(--color-on-band)); /* 4.5:1 on the blank in every theme */
  opacity: 1;
}

.home-hero__blank.is-cycling::placeholder {
  color: transparent;
}

/* Exactly over the placeholder. */
.home-hero__examples {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.home-hero__examples > span {
  position: absolute;
  inset: 0;
  overflow: hidden;
  padding: 0.15em 0.3em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.home-hero__longest {
  display: none;
  height: 0;
  overflow: hidden;
  padding: 0 0.3em;
  visibility: hidden;
  white-space: nowrap;
}

/* Slower than the site's other motion, so it reads as calm (owner decision,
   2027-01-01). */
.example-enter-active,
.example-leave-active {
  transition: opacity 600ms var(--ease-standard), transform 600ms var(--ease-standard);
}

.example-enter-from {
  opacity: 0;
  transform: translateY(0.7em);
}

.example-leave-to {
  opacity: 0;
  transform: translateY(-0.7em);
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

.home-hero__pause {
  min-height: var(--touch-target);
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-on-band-muted);
  font: inherit;
  font-size: var(--step--1);
  text-decoration: underline;
  cursor: pointer;
}

.home-hero__pause:hover {
  color: var(--color-on-band);
}

/* Keeps its space, so nothing moves when it goes. */
.home-hero__pause.is-idle {
  visibility: hidden;
}

@media (prefers-reduced-motion: reduce), (scripting: none) {
  .home-hero__pause {
    display: none;
  }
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

  .home-hero__field {
    display: inline-grid;
    min-width: min(10em, 100%);
    max-width: 100%;
    margin-left: 0.25em;
  }

  .home-hero__field--long {
    min-width: min(12.5em, 100%);
  }

  .home-hero__longest {
    display: block;
  }

  /* Takes the field's width without adding its own default one. */
  .home-hero__blank {
    width: 0;
    min-width: 100%;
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
