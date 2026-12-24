<template>
  <SplitSection title="How Projects Are Run" title-id="home-principles-title" class="home-principles is-ruled">
    <ul class="ruled">
      <li v-for="item in principles" :key="item.title">
        <h3 class="home-principles__title">{{ item.title }}</h3>
        <p>{{ item.body }}</p>
      </li>
    </ul>
    <p class="home-principles__more"><NuxtLink to="/services#process">See the six steps of a project</NuxtLink></p>
  </SplitSection>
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
  },
  {
    title: 'People Approve What AI Writes',
    body: 'Someone on your team checks it before it goes to a customer or into your books. Data goes to an AI service only when the task needs it, and only to providers whose terms say they don\'t train on it.',
  },
  {
    title: 'Support Is Agreed Before Launch',
    body: 'The scope says how problems are handled after launch and for how long. Maintenance after that is optional, with its own written agreement.',
  },
]
</script>

<style scoped>
.home-principles__title {
  margin-bottom: var(--space-3xs);
  font-size: var(--step-1);
}

.home-principles p {
  max-width: var(--measure-prose);
}

.home-principles__more {
  margin-top: var(--space-md);
  font-weight: var(--weight-semibold);
}
</style>
