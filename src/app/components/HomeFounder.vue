<template>
  <section class="section home-founder">
    <div class="container is-max-desktop">
      <div class="columns is-vcentered is-variable is-8">
        <div class="column is-4">
          <img
            class="home-founder__photo"
            :src="headshot"
            alt="Portrait of Wesley Ford"
            width="408"
            height="408"
            loading="lazy"
            decoding="async"
          >
        </div>
        <div class="column is-8">
          <p class="eyebrow">About Me</p>
          <h2 class="title is-3">I'm Wesley Ford.</h2>
          <p>I'm a software engineer based in South Carolina. I work full-time in financial technology and take on a small number of client projects alongside it, which means I'm selective about what I take on and honest about timelines before we start.</p>
          <p>I also lead maintenance of Buefy, an open-source component library that other developers depend on. That work taught me that every shortcut eventually comes back as someone else's problem, so I build client software to be maintained, not just launched.</p>
          <NuxtLink to="/about" class="home-founder__link">More about me <span aria-hidden="true">-&gt;</span></NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Same approved headshot used on /about.
import headshot from '~/assets/images/LinkedIn Profile Picture.png'
</script>

<style scoped>
.home-founder {
  border-top: var(--border-hairline);
}

.home-founder__photo {
  display: block;
  width: 100%;
  max-width: 18rem;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border: var(--border-hairline);
  border-radius: var(--radius-lg);
}

.home-founder__link {
  font-weight: var(--weight-semibold);
}
</style>
