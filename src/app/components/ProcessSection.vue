<template>
  <section id="process" class="section process-section">
    <div class="wrap">
      <SectionHeader
        title="How a Project Runs"
        subtitle="Every project follows the same six steps."
      />

      <!-- Every step stays on the page. Pressing a step's title marks it, so a
           visitor can hold their place while talking it through. They are plain
           toggle buttons, one Tab stop each; arrow keys are left to scroll the
           page. Before hydration, and without JavaScript, the titles are plain
           text: no control that does nothing. -->
      <ol class="process-section__list">
        <li
          v-for="(step, index) in steps"
          :key="step.step"
          class="process-section__step"
          :class="{ 'is-marked': index === marked }"
        >
          <div>
            <h3 class="title is-5 process-section__title">
              <span aria-hidden="true">{{ step.step }}. </span>
              <button
                v-if="interactive"
                type="button"
                class="process-section__toggle"
                :aria-pressed="index === marked ? 'true' : 'false'"
                @click="marked = index === marked ? null : index"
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
    title: 'First Conversation',
    body: 'You tell me how the work happens today and what you want to change. If I am not the right fit, or a tool you can buy would do the job, I say so.',
  },
  {
    step: 2,
    title: 'Scope and Price',
    body: 'I write down what I will build, what is left out, how long it should take, and what it costs. Nothing starts until you agree to it.',
  },
  {
    step: 3,
    title: 'Build',
    body: 'I build in short stages and show you working pieces along the way. If something changes the scope or the timeline, I tell you when I find it.',
  },
  {
    step: 4,
    title: 'Testing',
    body: 'I test with your real data. Anything on the web gets checked on phones and with a keyboard. You review it too, because you know the business.',
  },
  {
    step: 5,
    title: 'Launch',
    body: 'It goes live at a time that suits your business, with a way to undo it if anything goes wrong. I watch it closely for the first few days.',
  },
  {
    step: 6,
    title: 'Handover',
    body: 'You get the source code, accounts, and documentation listed in the scope. I walk you through the routine changes you can make yourself.',
  },
]

const interactive = ref(false)
onMounted(() => (interactive.value = true))

const marked = ref<number | null>(null)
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
