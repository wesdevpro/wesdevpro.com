<template>
  <section class="section" aria-labelledby="home-principles-title">
    <div class="wrap">
      <h2 id="home-principles-title" class="title is-section">How Projects Are Run</h2>
      <!-- Each promise belongs to one side of the logo. -->
      <div class="home-principles">
        <BrandMark class="home-principles__mark" :only="lit" />
        <div v-for="(item, i) in principles" :key="item.title" class="home-principles__item" @pointerenter="lit = i" @pointerleave="lit = undefined">
          <BrandMark class="home-principles__side" :only="i" />
          <h3 class="home-principles__title">{{ item.title }}</h3>
          <p>{{ item.body }}<template v-if="item.link">{{ ' ' }}<NuxtLink :to="item.link.to">{{ item.link.text }}</NuxtLink></template></p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const principles = [
  {
    title: 'Scope and Price in Writing',
    body: 'The scope says what will be built, what is left out, how long it should take, and what it costs. Nothing starts until you agree to it.',
  },
  {
    title: 'Buying Comes Before Building',
    body: 'If a product you can buy already does the job, I\'ll tell you to buy it.',
  },
  {
    title: 'You Own the Result',
    body: 'At handover you get the code, the accounts listed in the scope, and documentation another developer can follow.',
    link: { to: '/services#ownership', text: 'Who owns what' },
  },
  {
    title: 'Support Is Agreed Before Launch',
    body: 'The scope says how problems are handled after launch and for how long. Maintenance after that is optional, with its own written agreement.',
  },
]

/** The side of the logo that goes with the promise under the mouse. */
const lit = ref<number>()
</script>

<style scoped>
.home-principles {
  display: grid;
  gap: var(--space-lg);
  margin-top: var(--space-lg);
}

.home-principles__mark {
  display: none;
}

.home-principles__item {
  display: grid;
  grid-template-columns: 3.5rem 1fr;
  gap: var(--space-3xs) var(--space-sm);
}

.home-principles__item > :not(svg) {
  grid-column: 2;
  margin: 0;
}

.home-principles__side {
  grid-row: 1 / span 2;
  width: 3.5rem;
}

.home-principles__title {
  font-size: var(--step-2);
}

@media (min-width: 64em) {
  .home-principles {
    grid-template-columns: 1fr 24rem 1fr;
    align-items: center;
    gap: var(--space-xl);
  }

  .home-principles__mark {
    display: block;
    grid-area: 1 / 2 / span 2;
    width: 24rem;
  }

  .home-principles__mark :deep(g) {
    transition: opacity var(--dur-base) var(--ease-standard);
  }

  .home-principles__side {
    display: none;
  }

  .home-principles__item {
    display: block;
  }

  .home-principles__item:nth-of-type(odd) {
    grid-column: 1;
    text-align: right;
  }

  .home-principles__item:nth-of-type(even) {
    grid-column: 3;
  }

  .home-principles__item:nth-of-type(-n + 2) {
    grid-row: 1;
  }

  .home-principles__item:nth-of-type(n + 3) {
    grid-row: 2;
  }

  .home-principles__item p {
    margin-top: var(--space-2xs);
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-principles__mark :deep(g) {
    transition: none;
  }
}
</style>
