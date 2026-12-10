<template>
  <section id="process" class="section process-section">
    <div class="container is-max-desktop">
      <SectionHeader
        eyebrow="Process"
        title="How a Project Runs"
        subtitle="Six steps from the first conversation to handing you the keys."
      />

      <ol class="process-section__list">
        <li v-for="step in steps" :key="step.step" class="process-section__step">
          <span class="process-section__number">{{ step.step }}</span>
          <div>
            <h3 class="title is-5 process-section__title">{{ step.title }}</h3>
            <p class="process-section__body">{{ step.body }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    step: 1,
    title: 'Discovery',
    body: 'We talk through the business, the problem, and what a good result looks like. I ask how the work happens today, and I tell you if I am not the right fit or if an off-the-shelf tool would do the job.',
  },
  {
    step: 2,
    title: 'Scope and Price',
    body: 'You get a written scope that says what I will build, what is out of scope, how long it should take, and what it costs. Nothing starts until you have read it and agreed to it.',
  },
  {
    step: 3,
    title: 'Build',
    body: 'I build in short stages and show you working pieces along the way, not just at the end. If something changes the scope or the timeline, I tell you when I find it rather than at the deadline.',
  },
  {
    step: 4,
    title: 'Testing',
    body: 'I test with your real data and real devices, including phones, a keyboard, and a screen reader for anything on the web. You review the result too, because you know your business better than any test does.',
  },
  {
    step: 5,
    title: 'Launch',
    body: 'I put the work live at a time that suits your business, with a way to roll back if anything goes wrong. I stay close to it for the first days after launch to catch problems while they are small.',
  },
  {
    step: 6,
    title: 'Handover',
    body: 'You get the source code, every account, and documentation written for whoever works on it next. I walk you through the routine changes you can make yourself, so you are never stuck waiting on me.',
  },
]
</script>

<style scoped>
.process-section__list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
  list-style: none;
  margin: 0;
  padding: 0;
}

.process-section__step {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.process-section__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: var(--border-hairline);
  border-radius: var(--radius-md);
  font-family: var(--font-mono);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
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
