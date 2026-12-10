<template>
  <section class="hero home-hero">
    <div class="hero-body">
      <div class="wrap">
        <div class="columns is-multiline is-vcentered is-variable is-8">
          <div class="column is-7-desktop is-full-tablet">
            <p class="eyebrow">Software Engineering for Small Businesses</p>
            <h1 class="title">I build software that takes the <EmphasisWord><RotatingWord v-model:paused="wordPaused" :words="HERO_WORDS" /></EmphasisWord> work off your team's plate.</h1>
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

const wordPaused = ref(false)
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

.home-hero .hero-word-toggle + .subtitle {
  margin-top: 0;
}

.hero-word-toggle {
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

.hero-word-toggle:hover {
  color: var(--color-accent);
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
