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
                <Transition name="example" :css="moving"><span :key="index">{{ HOME_EXAMPLES[index]!.business }}</span></Transition>
              </span>
              <span class="home-hero__longest" aria-hidden="true">{{ longest('business') }}</span>
            </span>
          </span>
          <span class="home-hero__part">
            <label for="hero-need">and we need help with</label>
            <span class="home-hero__field home-hero__field--long">
              <input id="hero-need" ref="needEl" class="home-hero__blank" :class="{ 'is-cycling': cycling }" type="text" :placeholder="example.need" maxlength="3000" autocomplete="off" autocapitalize="none" enterkeyhint="go" aria-describedby="hero-next" @input="save" @focus="stopForGood">
              <span v-if="cycling" class="home-hero__examples" aria-hidden="true">
                <Transition name="example" :css="moving"><span :key="index">{{ HOME_EXAMPLES[index]!.need }}</span></Transition>
              </span>
              <span class="home-hero__longest" aria-hidden="true">{{ longest('need') }}</span>
            </span>
          </span>
        </fieldset>
        <div class="home-hero__go">
          <!-- Disabled until the page is ready, or an early press would lose
               the words. -->
          <button type="submit" class="button is-medium is-primary" :disabled="!ready">Continue</button>
          <p id="hero-next">Next you add your name and email, and read it over. Nothing is sent yet.</p>
        </div>
      </form>
      <noscript data-allow-mismatch="children"><p class="home-hero__noscript">Starting a message here needs JavaScript. My <a href="/contact">email address</a> is on the contact page.</p></noscript>

      <p class="home-hero__unsure">Not sure what you need? <NuxtLink to="/services#fit-guide">Answer two questions</NuxtLink>, or <NuxtLink to="/services">read about the services</NuxtLink>.</p>
      <!-- WCAG 2.2.2: what changes by itself needs a way to stop it. Hidden
           once a blank is selected, which stops it for good. -->
      <button type="button" class="home-hero__pause" :class="{ 'is-idle': !started || stopped }" @click="togglePause">{{ paused ? 'Play Examples' : 'Pause Examples' }}</button>
    </div>
    <div ref="markEl" class="home-hero__mark" :class="{ 'is-seen': seen, 'is-landed': landed, 'is-turning': turning }" @pointerenter="turn">
      <BrandMark @animationend.self="landed = true; turning = false" />
    </div>
  </section>
</template>

<script setup lang="ts">
// Read from the page instead of bound with v-model, which would clear anything
// typed before the page was ready.
const businessEl = useTemplateRef('businessEl')
const needEl = useTemplateRef('needEl')

// The contact page starts the message from these, however the visitor gets there.
const words = useHomeSentence()
const ready = ref(false)

const INTERVAL_MS = 3500

/** Widens a blank for its longest example, when the visitor's own letter
 *  spacing needs more room than it has. */
const longest = (part: 'business' | 'need') =>
  HOME_EXAMPLES.map((pair) => pair[part]).reduce((long, text) => (text.length > long.length ? text : long))

const { index, running, paused } = useHomeExamples()
/** Changing by itself. It can only start in the browser. */
const started = ref(false)
const stopped = ref(false)
const cycling = computed(() => started.value && !paused.value && !stopped.value)
/** False until the first change, so that starting doesn't animate. */
const moving = ref(false)
/** The placeholder stays the same while the examples move on top of it, so a
 *  screen reader doesn't find a different one each time. */
const example = shallowRef(HOME_EXAMPLES[index.value]!)
let timer: ReturnType<typeof setInterval> | undefined

watch(cycling, (now) => {
  clearInterval(timer)
  moving.value = false
  if (!now) {
    example.value = HOME_EXAMPLES[index.value]!
    return
  }
  timer = setInterval(() => {
    if (document.hidden) return
    moving.value = true
    index.value = (index.value + 1) % HOME_EXAMPLES.length
  }, INTERVAL_MS)
}, { flush: 'sync' })
watchEffect(() => { running.value = started.value && !stopped.value })
onBeforeUnmount(() => {
  clearInterval(timer)
  running.value = false
})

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

// On phones the logo is below the first screen, so it waits to be seen.
const markEl = useTemplateRef('markEl')
const seen = ref(false)
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (!entry!.isIntersecting) return
    seen.value = true
    observer!.disconnect()
  }, { threshold: 0.15 })
  observer.observe(markEl.value!)
})
onBeforeUnmount(() => observer?.disconnect())

/** One whole turn when a mouse reaches the logo, on desktop only. */
const landed = ref(false)
const turning = ref(false)
function turn() {
  turning.value = landed.value && window.matchMedia('(hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches
}

/** A phone's Go key would leave with half the sentence. */
function toNeed(event: KeyboardEvent) {
  if (event.isComposing || needEl.value!.value) return
  event.preventDefault()
  needEl.value!.focus()
}
</script>

<style scoped>
.home-hero {
  view-timeline: --home-hero;
  position: relative;
  overflow: hidden;
  margin-top: calc(-1 * var(--main-top)); /* sits against the navbar */
}

.home-hero__inner {
  position: relative;
  z-index: 1;
  pointer-events: none; /* its empty side covers the logo */
}

.home-hero__inner > * {
  pointer-events: auto;
}

.home-hero .home-hero__title {
  max-width: 13ch;
  margin-bottom: var(--space-sm);
  font-size: min(clamp(2.3rem, 1.4rem + 3.6vw, 4.4rem), 11vw); /* the vw cap keeps words whole with large browser text */
  line-height: 1.02;
}

.home-hero__lede {
  max-width: 44ch;
  margin: 0;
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
  color: var(--color-text-strong);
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
  border-bottom: 3px solid var(--color-accent);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  background: var(--surface-raised);
  color: var(--color-text-strong);
  font: inherit;
  letter-spacing: inherit;
}

.home-hero__blank::placeholder,
.home-hero__examples {
  color: var(--color-text-muted);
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
  border-bottom-color: var(--color-text-strong);
}

.home-hero__go {
  margin-top: var(--space-md);
}

.home-hero__go p {
  max-width: 44ch;
  margin: var(--space-xs) 0 0;
}

/* Ready within a moment, so the button doesn't flash on every visit. */
@media (scripting: enabled) {
  .home-hero__go .button[disabled] {
    opacity: 1;
  }
}

.home-hero__noscript {
  margin: var(--space-sm) 0 0;
}

.home-hero__unsure {
  max-width: 15rem; /* leaves the corner to the logo */
  margin: var(--space-md) 0 0;
}

.home-hero__pause {
  min-height: var(--touch-target);
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-text-muted);
  font: inherit;
  font-size: var(--step--1);
  text-decoration: underline;
  cursor: pointer;
}

.home-hero__pause:hover {
  color: var(--color-text-strong);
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

/* Phones: part of it beside the last lines, cut by the corner. It adds no
   height. Narrower screens and large text have no room for it. */
.home-hero__mark {
  position: absolute;
  right: calc(-7.5rem - max(0px, 390px - 100vw));
  bottom: -4.5rem;
  width: 15rem;
}

/* As it comes on screen the logo turns once with its four sides apart, then
   they close. Scrolling on opens them again. Only the position moves, so
   nothing waits to be read. */
@media (prefers-reduced-motion: no-preference) {
  .home-hero__mark :deep(.mark) {
    animation: turn 1100ms cubic-bezier(0.35, 0, 0.2, 1);
  }

  .home-hero__mark :deep(.mark__side) {
    animation: join 800ms var(--ease-standard) 900ms backwards;
  }

  /* So a turn on hover can use the same animation again. */
  .home-hero__mark.is-landed:not(.is-turning) :deep(.mark) {
    animation: none;
  }

  .home-hero__mark :deep(.mark__out--0) { --dx: -26px; --dy: -26px; }
  .home-hero__mark :deep(.mark__out--1) { --dx: 26px; --dy: -26px; }
  .home-hero__mark :deep(.mark__out--2) { --dx: -26px; --dy: 26px; }
  .home-hero__mark :deep(.mark__out--3) { --dx: 26px; --dy: 26px; }

  @supports (view-timeline: --home-hero) {
    .home-hero__mark :deep(.mark__out) {
      animation: part linear both;
      animation-timeline: --home-hero;
      animation-range: exit 0% exit 90%; /* starts once the whole logo has been in view */
    }
  }
}

@media (max-width: 1023px) and (scripting: enabled) {
  .home-hero__mark:not(.is-seen) :deep(:is(.mark, .mark__side)) {
    animation-play-state: paused;
  }
}

@keyframes turn {
  from { transform: rotate(-1turn); }
}

@keyframes join {
  from { transform: translate(var(--dx), var(--dy)); }
}

@keyframes part {
  to { transform: translate(var(--dx), var(--dy)); }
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
    max-width: 32rem;
    margin-top: var(--space-lg);
  }

  .home-hero__mark {
    right: -9rem;
    bottom: -7rem;
    width: 20rem;
  }
}

@media (min-width: 1024px) {
  .home-hero {
    display: flex;
    align-items: center;
    min-height: min(54rem, calc(100svh - var(--navbar-height)));
    padding-block: var(--space-lg);
  }

  .home-hero__form fieldset {
    font-size: clamp(1.5rem, 0.6rem + 1.3vw, 2.1rem);
  }

  .home-hero__form {
    margin-top: var(--space-lg);
  }

  .home-hero__unsure {
    max-width: none;
  }

  .home-hero__mark {
    top: 50%;
    right: max(-15rem, calc(50vw - 62rem));
    bottom: auto;
    width: min(54rem, 60vw);
    transform: translateY(-50%);
  }
}

/* Wide screens have room for all of it. */
@media (min-width: 1800px) {
  .home-hero__mark {
    right: calc(50vw - 58rem);
    width: 50rem;
  }
}

/* Large browser text needs the whole width. */
@media (min-width: 768px) and (max-width: 47.99em), (min-width: 1024px) and (max-width: 63.99em) {
  .home-hero__mark {
    display: none;
  }
}

/* A phone on its side: the title on one line, so the button stays in reach. */
@media (min-width: 600px) and (max-height: 30rem) {
  .home-hero.home-hero {
    padding-block: var(--space-sm);
  }

  .home-hero .home-hero__title {
    max-width: none;
    margin-bottom: var(--space-3xs);
    font-size: 1.9rem;
  }

  .home-hero__lede {
    max-width: none;
    line-height: 1.5;
  }

  .home-hero__form {
    margin-top: var(--space-xs);
  }

  .home-hero__form fieldset {
    font-size: 1.5rem;
  }

  .home-hero__go {
    margin-top: var(--space-sm);
  }
}
</style>
