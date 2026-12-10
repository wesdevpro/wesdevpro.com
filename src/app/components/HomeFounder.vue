<template>
  <section class="section home-founder">
    <div class="container is-max-desktop">
      <div class="home-founder__body">
        <p class="eyebrow">About Me</p>
        <h2 class="title is-3">Who You'd Be Working With</h2>
        <p>I'm Wesley Ford, a software engineer based in South Carolina. I work full-time in financial technology and take on a small number of client projects alongside it, which means I'm selective about what I take on and honest about timelines before we start.</p>
        <p>I also lead maintenance of Buefy, an open source component library that other developers depend on. That work taught me that every shortcut eventually comes back as someone else's problem, so I build client software to be maintained, not just launched.</p>
        <NuxtLink to="/about" class="home-founder__link">More About Me <span aria-hidden="true">-&gt;</span></NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-founder {
  border-top: var(--border-hairline);
}

.home-founder__body {
  max-width: var(--measure-prose);
}

.home-founder__link {
  font-weight: var(--weight-semibold);
}
</style>
