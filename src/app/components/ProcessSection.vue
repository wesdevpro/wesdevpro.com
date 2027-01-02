<template>
  <section :id="brief ? 'steps' : 'process'" class="section bleed process-section" :class="{ 'is-brief': brief }" aria-labelledby="process-title">
    <div class="wrap">
      <h2 id="process-title" class="title is-section">{{ brief ? 'The Six Steps of a Project' : 'How a Project Runs' }}</h2>
      <p v-if="!brief" class="process-section__lede">Six steps, from the first conversation to handover.</p>

      <ol class="process-section__list">
        <li v-for="step in steps" :key="step.step">
          <span class="process-section__stop" aria-hidden="true"><span>{{ step.step }}</span></span>
          <h3 class="process-section__title">{{ step.title }}</h3>
          <p>{{ brief ? step.brief : step.body }}</p>
        </li>
      </ol>
      <p v-if="brief" class="process-section__more"><NuxtLink to="/services#process">Read about each step</NuxtLink></p>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  /** The homepage's version: one or two sentences a step. */
  brief?: boolean
}>()

const steps = [
  {
    step: 1,
    title: 'First Conversation',
    body: 'You explain how the work happens today and what you want to change. If a tool you can buy would do the job, or wesdevpro isn\'t the right fit, you hear that first.',
    brief: 'You explain how the work happens today and what you want to change.',
  },
  {
    step: 2,
    title: 'Scope and Price',
    body: 'You get a document that says what will be built, what is left out, how long it should take, and what it costs. Nothing starts until you agree to it.',
    brief: 'You get a document that says what will be built, what it costs, and how long it should take.',
  },
  {
    step: 3,
    title: 'Build',
    body: 'The work happens in short stages, and you see working pieces along the way. If something changes the scope or the timeline, you hear about it when it\'s found.',
    brief: 'The work happens in short stages, and you see working pieces along the way.',
  },
  {
    step: 4,
    title: 'Testing',
    body: 'The software is tested with your real data. Anything on the web is checked on phones and with a keyboard. You review it too, because you know the business.',
    brief: 'The software is tested with your real data. You review it too, because you know the business.',
  },
  {
    step: 5,
    title: 'Launch',
    body: 'It goes live at a time that suits your business, with a way to undo it if anything goes wrong. The scope says how long it\'s watched after launch.',
    brief: 'It goes live at a time that suits your business, with a way to undo it if anything goes wrong.',
  },
  {
    step: 6,
    title: 'Handover',
    body: 'You get the source code, accounts, and documentation listed in the scope. You also get a walkthrough of the routine changes you can make yourself.',
    brief: 'You get the source code, accounts, and documentation listed in the scope.',
  },
]
</script>

<style scoped>
.process-section {
  --focus-ring: 2px solid var(--town-on-road);
  --columns: 1;
  overflow: hidden;
  background: var(--town-road);
}

.process-section :is(h2, h3, p, a) {
  color: var(--town-on-road);
}

.process-section__lede {
  margin: var(--space-2xs) 0 0;
  font-size: var(--step-1);
}

.process-section__list {
  display: grid;
  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
  gap: var(--space-lg) var(--space-lg);
  margin: var(--space-lg) 0 0;
  padding: 0;
  list-style: none;
}

.process-section__list li {
  position: relative;
  padding-left: 4.25rem;
}

/* The painted line, from this stop to the next. */
.process-section__list li::before {
  content: '';
  position: absolute;
  top: 1.15rem;
  bottom: calc(-1 * var(--space-lg) - 1.15rem);
  left: 1.4rem;
  border-left: 4px dashed var(--town-paint);
}

.process-section__list li:last-child::before {
  display: none;
}

.process-section__stop {
  position: absolute;
  top: 0;
  left: 0.35rem;
  display: grid;
  place-items: center;
  width: 2.3rem;
  height: 2.3rem;
  background: var(--town-paint);
  outline: 0.5rem solid var(--town-road);
  color: #12263A;
  font-family: var(--font-display);
  font-weight: var(--weight-bold);
  line-height: 1;
  transform: rotate(45deg);
}

.process-section__stop > span {
  transform: rotate(-45deg);
}

.process-section__title {
  margin: 0 0 var(--space-3xs);
  font-size: var(--step-2);
}

.process-section__list p {
  margin: 0;
}

.process-section__more {
  margin: var(--space-lg) 0 0;
  font-weight: var(--weight-semibold);
}

@media (min-width: 44em) {
  .process-section {
    --columns: 2;
  }

  .process-section__list {
    row-gap: var(--space-xl);
  }

  .process-section__list li {
    padding: 4.25rem 0 0;
  }

  .process-section__list li::before,
  .process-section__list li:last-child::before {
    display: block;
    top: 1.05rem;
    right: calc(-1 * var(--space-lg));
    bottom: auto;
    left: 0;
    border-top: 4px dashed var(--town-paint);
    border-left: 0;
  }

  /* Each row of road runs in from one side and out at the other. */
  .process-section__list li:nth-child(2n + 1)::before { left: -50vw; }
  .process-section__list li:nth-child(2n)::before { right: -50vw; }
}

@media (min-width: 64em) {
  .process-section {
    --columns: 3;
  }

  .process-section__list li:nth-child(n)::before { right: calc(-1 * var(--space-lg)); left: 0; }
  .process-section__list li:nth-child(3n + 1)::before { left: -50vw; }
  .process-section__list li:nth-child(3n)::before { right: -50vw; }

  .is-brief {
    --columns: 6;
  }

  .is-brief .process-section__list {
    column-gap: var(--space-md);
  }

  .is-brief .process-section__list li:nth-child(n)::before { right: calc(-1 * var(--space-md)); left: 0; }
  .is-brief .process-section__list li:first-child::before { left: -50vw; }
  .is-brief .process-section__list li:last-child::before { right: -50vw; }

  .is-brief .process-section__title {
    font-size: var(--step-1);
  }
}

/* Forced colors drop the stop's fill. */
@media (forced-colors: active) {
  .process-section__stop {
    border: 1px solid CanvasText;
  }
}
</style>
