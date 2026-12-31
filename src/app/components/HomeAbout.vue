<template>
  <SplitSection title="Who You Work With" title-id="home-about-title" class="is-ruled">
    <div class="home-about">
      <p>I'm Wesley Ford, and wesdevpro is my business. I talk to you, write the scope, and build the software myself.</p>
      <p>I'm a software engineer in South Carolina, and I take on a small number of client projects alongside a full-time job. I also lead the maintenance of Buefy, a free library that other developers build their products with.</p>
      <p>I'm not on call during the workday. If your project may need urgent help at certain times, tell me early, and the scope will say what is realistic.</p>
      <p class="home-about__link"><NuxtLink to="/about">Read more about Wesley Ford</NuxtLink></p>
    </div>
  </SplitSection>
</template>

<style scoped>
.home-about {
  max-width: var(--measure-prose);
}

.home-about p + p {
  margin-top: var(--space-sm);
}

.home-about__link {
  font-weight: var(--weight-semibold);
}
</style>
