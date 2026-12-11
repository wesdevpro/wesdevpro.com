<template>
  <section class="hero home-hero">
    <div class="hero-body">
      <div class="wrap">
        <div class="columns is-multiline is-vcentered is-variable is-8">
          <div class="column is-7-desktop is-full-tablet">
            <p class="eyebrow">Software Engineering for Small Businesses</p>
            <h1 class="title">I build software that takes the <EmphasisWord><RotatingWord v-model:paused="wordPaused" v-model:index="wordIndex" :words="HERO_WORDS" href="#automation-examples" :hold="linkHeld" @choose="openExample" /></EmphasisWord> work off your team's plate.</h1>
            <div class="hero-word-controls">
              <!-- WCAG 2.2.2: anything that changes on its own for more than
                   five seconds needs a way to stop it. Hidden, like the motion,
                   for visitors who ask for reduced motion. -->
              <button
                type="button"
                class="hero-word-toggle"
                :aria-label="wordPaused ? 'Play the changing word' : 'Pause the changing word'"
                @click="wordPaused = !wordPaused"
              >
                <span class="icon is-small" aria-hidden="true"><i class="fas" :class="wordPaused ? 'fa-play' : 'fa-pause'" /></span>
                <span>{{ wordPaused ? "Play" : "Pause" }}</span>
              </button>
              <!-- The keyboard and screen reader way into the example the word
                   names (the word itself is a pointer-only link). The word holds
                   while this has focus, so its target cannot change under it.
                   It is set in the mono face, so a width in `ch` fits the
                   longest label exactly and the link never reflows. -->
              <a
                href="#automation-examples"
                class="hero-word-link"
                :style="{ '--label-chars': LONGEST_LABEL }"
                @click="onLinkClick"
                @focus="linkHeld = true"
                @blur="linkHeld = false"
                @pointerdown="linkHeld = true"
                @pointercancel="linkHeld = false"
              >{{ wordLabel }} <span aria-hidden="true">-&gt;</span></a>
            </div>
            <p class="subtitle is-4">I build custom tools, connect the systems you already use, and make websites that bring in inquiries. You work directly with me, a professional software engineer and the lead maintainer of Buefy.</p>
            <div class="hero-actions">
              <NuxtLink to="/contact" class="button is-primary is-medium">Start a Project <span aria-hidden="true">-&gt;</span></NuxtLink>
              <NuxtLink to="/work" class="button is-light is-medium">Explore My Work <span aria-hidden="true">-&gt;</span></NuxtLink>
            </div>
          </div>
          <div class="column is-5-desktop is-full-tablet">
            <SystemsDiagram />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Each word names work the bench below automates; the first is the one
// screen readers hear and the one shown without motion.
const HERO_WORDS = ["repetitive", "copy-paste", "data-entry", "reporting", "spreadsheet", "follow-up"]

// The bench example each word names, where one honestly matches: copying
// leads into a CRM and setting the follow-up reminder are the contact form
// example, retyping invoices is data entry, and the weekly report starts as
// a pasted spreadsheet. "repetitive" is all of them, so it opens the bench
// without choosing.
const WORD_DEMOS: Record<string, string> = {
  "copy-paste": "crm",
  "data-entry": "invoice",
  reporting: "report",
  spreadsheet: "report",
  "follow-up": "crm",
}

function labelFor(word: string) {
  const tab = workflows.find((workflow) => workflow.id === WORD_DEMOS[word])?.tab
  return tab ? `See the ${tab} example` : "See the examples"
}

// Characters in the longest label, plus " ->".
const LONGEST_LABEL = Math.max(...HERO_WORDS.map((word) => labelFor(word).length)) + 3

const wordPaused = ref(false)
const wordIndex = ref(0)
const linkHeld = ref(false)
const wordLabel = computed(() => labelFor(HERO_WORDS[wordIndex.value]!))

const selectDemo = useSelectDemo()

function openExample(index: number, event: MouseEvent) {
  const id = WORD_DEMOS[HERO_WORDS[index]!]
  if (id) {
    event.preventDefault()
    selectDemo(id)
  }
}

function onLinkClick(event: MouseEvent) {
  openExample(wordIndex.value, event)
  // A tap on some touch screens never focuses the link, so no blur would
  // let the word go.
  linkHeld.value = document.activeElement === event.currentTarget
}
</script>

<style scoped>
/*
  No `is-fullheight-with-navbar`: forcing the hero to fill the viewport
  pushed the proof content below the fold. The right column carries an
  illustrative diagram (SystemsDiagram.vue) rather than a screenshot, since
  no client screenshots exist in the repo yet.
*/
.home-hero .hero-body {
  padding-top: clamp(2.5rem, 6vw, 4rem);
  padding-bottom: clamp(2rem, 5vw, 3.5rem);
}

/* A quiet mono control tucked under the headline: present, but never
   competing with the buttons below. The 44px box keeps it tappable. */
.home-hero .title:not(:last-child) {
  margin-bottom: 0;
}

.home-hero .hero-word-controls + .subtitle {
  margin-top: 0;
}

.hero-word-controls {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-sm);
}

.hero-word-toggle,
.hero-word-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3xs);
  min-height: 2.75rem;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  font-weight: var(--weight-medium);
  letter-spacing: var(--tracking-label);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: color var(--dur-fast) var(--ease-standard);
}

.hero-word-toggle:hover,
.hero-word-link:hover {
  color: var(--color-accent);
}

/* Each character is 1ch plus the label tracking. */
.hero-word-link {
  min-width: calc(var(--label-chars) * (1ch + var(--tracking-label)));
  white-space: nowrap;
  text-decoration: none;
}

.hero-word-toggle .icon {
  font-size: 0.75em;
}

@media (prefers-reduced-motion: reduce) {
  .hero-word-toggle {
    display: none;
  }
}

/* Stacked below desktop: the column gap already separates the diagram from
   the buttons, so its own top padding would double the space. */
@media (max-width: 1023px) {
  .home-hero .column + .column {
    padding-top: 0;
  }
}

/* Bulma gives .hero-body 3rem side padding on tablets but .section only
   1.5rem there; match the section so the headline sits on the content edge. */
@media (min-width: 769px) and (max-width: 1023px) {
  .home-hero .hero-body {
    padding-inline: 1.5rem;
  }
}
</style>
