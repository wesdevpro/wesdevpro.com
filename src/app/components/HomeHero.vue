<template>
  <section class="hero home-hero">
    <div class="hero-body">
      <div class="wrap">
        <div class="columns is-multiline is-vcentered is-variable is-8">
          <div class="column is-7-desktop is-full-tablet">
            <p class="eyebrow">Software Engineering for Small Businesses</p>
            <h1 class="title">I build software that takes the <EmphasisWord>repetitive</EmphasisWord> work off your team's plate.</h1>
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
