<template>
  <section id="process" class="section process-section" aria-labelledby="process-title">
    <div class="wrap">
      <SectionHeader
        title="How a Project Runs"
        title-id="process-title"
        subtitle="Six steps, from the first conversation to handover."
      />

      <ol class="process-section__list">
        <li v-for="step in steps" :key="step.step" class="process-section__step">
          <h3 class="title is-5 process-section__title"><span aria-hidden="true">{{ step.step }}. </span>{{ step.title }}</h3>
          <p class="process-section__body">{{ step.body }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    step: 1,
    title: 'First Conversation',
    body: 'You explain how the work happens today and what you want to change. If a tool you can buy would do the job, or wesdevpro isn\'t the right fit, you hear that first.',
  },
  {
    step: 2,
    title: 'Scope and Price',
    body: 'You get a document that says what will be built, what is left out, how long it should take, and what it costs. Nothing starts until you agree to it.',
  },
  {
    step: 3,
    title: 'Build',
    body: 'The work happens in short stages, and you see working pieces along the way. If something changes the scope or the timeline, you hear about it when it\'s found.',
  },
  {
    step: 4,
    title: 'Testing',
    body: 'The software is tested with your real data. Anything on the web is checked on phones and with a keyboard. You review it too, because you know the business.',
  },
  {
    step: 5,
    title: 'Launch',
    body: 'It goes live at a time that suits your business, with a way to undo it if anything goes wrong. The scope says how long it\'s watched after launch.',
  },
  {
    step: 6,
    title: 'Handover',
    body: 'You get the source code, accounts, and documentation listed in the scope. You also get a walkthrough of the routine changes you can make yourself.',
  },
]
</script>

<style scoped>
.process-section__list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-xl) var(--grid-gutter);
  list-style: none;
  margin: 0;
  padding: 0;
}

.process-section__step {
  padding-top: var(--space-sm);
  border-top: var(--border-hairline);
}

.process-section__title {
  margin: 0 0 0.3rem;
}

.process-section__body {
  margin: 0;
  color: var(--color-text-muted);
}

@media (max-width: 1023px) {
  .process-section__list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 599px) {
  .process-section__list {
    grid-template-columns: 1fr;
  }
}
</style>
