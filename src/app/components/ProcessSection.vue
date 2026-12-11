<template>
  <section id="process" class="section process-section">
    <div class="wrap">
      <SectionHeader
        eyebrow="Process"
        title="How a Project Runs"
        subtitle="Six steps from the first conversation to handing you the keys."
      />

      <!-- Every step stays on the page. Pressing a step's title marks it, so a
           visitor can hold their place while talking it through, and the arrow
           keys walk the steps in order. Before hydration, and without
           JavaScript, the titles are plain text: no control that does nothing. -->
      <ol class="process-section__list">
        <li
          v-for="(step, index) in steps"
          :key="step.step"
          class="process-section__step"
          :class="{ 'is-marked': index === marked }"
        >
          <span class="process-section__number" aria-hidden="true">{{ String(step.step).padStart(2, '0') }}</span>
          <div>
            <h3 class="title is-5 process-section__title">
              <button
                v-if="interactive"
                type="button"
                class="process-section__toggle"
                :aria-pressed="index === marked ? 'true' : 'false'"
                @click="marked = index === marked ? null : index"
                @keydown="onKeydown($event, index)"
              >{{ step.title }}</button>
              <template v-else>{{ step.title }}</template>
            </h3>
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

const interactive = ref(false)
onMounted(() => (interactive.value = true))

const marked = ref<number | null>(null)

// Arrow keys, Home and End move to a step and mark it.
function onKeydown(event: KeyboardEvent, index: number) {
  const target = tabKeyTarget(event.key, index, steps.length, true)
  if (target === null) return
  event.preventDefault()
  marked.value = target
  const list = (event.currentTarget as HTMLElement).closest('ol')
  list?.querySelectorAll<HTMLButtonElement>('.process-section__toggle')[target]?.focus()
}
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
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding-top: var(--space-sm);
  border-top: var(--border-hairline);
}

.process-section__number {
  font-family: var(--font-mono);
  font-size: var(--text-small);
  font-weight: var(--weight-semibold);
  color: var(--color-accent);
}

.process-section__title {
  margin: 0 0 0.3rem;
}

.process-section__body {
  margin: 0;
  color: var(--color-text-muted);
}

/* The title reads as a title; only the pointer and the hover colour say it
   can be pressed. */
.process-section__toggle {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  cursor: pointer;
  transition: color var(--dur-fast) var(--ease-standard);
}

.process-section__toggle:hover {
  color: var(--color-accent);
}

/* A marked step gets a heavier rule in the accent colour, drawn as a shadow
   so the hairline's 1px never changes the layout, and its text at full
   strength. The other steps are left exactly as they were. */
.process-section__step.is-marked {
  box-shadow: inset 0 3px 0 var(--color-accent);
}

.process-section__step.is-marked .process-section__body {
  color: var(--color-text);
}

@media (prefers-reduced-motion: reduce) {
  .process-section__toggle {
    transition: none;
  }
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
