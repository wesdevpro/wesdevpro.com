<template>
  <SplitSection title="How Projects Are Run" title-id="home-principles-title" class="home-principles">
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
    body: 'If a product you can buy already does the job, you\'ll be told to buy it.',
  },
  {
    title: 'You Own the Result',
    body: 'At handover you get the code, the accounts listed in the scope, and documentation another developer can follow.',
  },
  {
    title: 'People Approve What AI Writes',
    body: 'Someone on your team checks it before it goes to a customer or into your books. Sensitive data stays out of AI services unless the task needs it.',
  },
  {
    title: 'Support Is Agreed Before Launch',
    body: 'The scope says how problems are handled after launch and for how long. Maintenance after that is optional, with its own written agreement.',
  },
]
</script>

<style scoped>
.home-principles {
  border-top: var(--border-hairline);
}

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
