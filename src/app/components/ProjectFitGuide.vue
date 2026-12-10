<template>
  <section class="section fit-guide" aria-labelledby="fit-guide-title">
    <div class="container is-max-desktop">
      <div class="columns is-variable is-8">
        <div class="column is-5">
          <SectionHeader
            eyebrow="Find Your Starting Point"
            title="Which Kind of Project Is This?"
            title-id="fit-guide-title"
            subtitle="Two quick questions point you at the right service and start your message for you. Nothing is sent until you choose to send it."
          />
        </div>

        <div class="column is-7">
          <div class="card fit-guide__panel">
            <Transition name="fit-step" mode="out-in" @after-enter="onStepEntered">
              <!-- Step 1. Each option is a real link to the matching service
                   page, so it still works before JavaScript loads. -->
              <div v-if="step === 1" key="step-1" class="fit-step">
                <p class="label">Step 1 of 2</p>
                <h3 ref="headingEl" class="title is-5 fit-step__question" tabindex="-1">What's slowing the business down?</h3>
                <ul class="fit-options">
                  <li v-for="option in paths" :key="option.key">
                    <a
                      :href="option.service ? `/services/${option.service}` : '/contact'"
                      class="fit-option"
                      @click.prevent="choosePath(option)"
                    >
                      <span>{{ option.label }}</span>
                      <span class="fit-option__arrow" aria-hidden="true">-&gt;</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div v-else-if="step === 2 && path" key="step-2" class="fit-step">
                <p class="label">Step 2 of 2</p>
                <h3 ref="headingEl" class="title is-5 fit-step__question" tabindex="-1">{{ path.question }}</h3>
                <ul class="fit-options">
                  <li v-for="choice in path.needs" :key="choice.key">
                    <button type="button" class="fit-option" @click="chooseNeed(choice)">
                      <span>{{ choice.label }}</span>
                      <span class="fit-option__arrow" aria-hidden="true">-&gt;</span>
                    </button>
                  </li>
                </ul>
                <button type="button" class="fit-guide__back" @click="goBack">
                  <span aria-hidden="true">&lt;-</span> Back
                </button>
              </div>

              <div v-else-if="step === 3 && path" key="step-3" class="fit-step fit-result">
                <p class="label label--accent">{{ service ? 'Recommended' : 'Start Here' }}</p>
                <h3 ref="headingEl" class="title is-4 fit-step__question" tabindex="-1">
                  {{ service ? service.title : 'Tell Me About It' }}
                </h3>
                <p class="fit-result__why">{{ path.why }}</p>
                <p v-if="need" class="fit-result__starter">
                  <span class="label">Your message will start with</span>
                  <q>{{ need.starter }}</q>
                </p>
                <div class="fit-result__actions">
                  <NuxtLink :to="contactLink" class="button is-primary">Start a Project <span aria-hidden="true">-&gt;</span></NuxtLink>
                  <NuxtLink v-if="service" :to="service.path" class="button is-light">Read About {{ service.title }} <span aria-hidden="true">-&gt;</span></NuxtLink>
                </div>
                <button type="button" class="fit-guide__back" @click="reset">Start Over</button>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { FitNeed, FitPath } from '~/utils/projectFit'

const { data: services } = await useServices()
const paths = PROJECT_FIT_PATHS

const step = ref<1 | 2 | 3>(1)
const path = ref<FitPath | null>(null)
const need = ref<FitNeed | null>(null)
const headingEl = ref<HTMLElement | null>(null)

const service = computed(() =>
  path.value?.service ? (services.value ?? []).find((s) => s.path === `/services/${path.value!.service}`) ?? null : null,
)

const contactLink = computed(() => {
  const query: Record<string, string> = {}
  query.service = path.value?.service ?? 'not-sure'
  if (need.value) query.need = need.value.key
  return { path: '/contact', query }
})

// After each step, move focus to the new question so keyboard and screen
// reader users land on it instead of on a button that no longer exists.
// The out-in transition mounts the new step only after the old one has
// left, so focus waits for its after-enter hook (which also fires straight
// away when reduced motion zeroes the transition).
let focusOnEnter = false

function focusHeading() {
  focusOnEnter = true
}

function onStepEntered() {
  if (!focusOnEnter) return
  focusOnEnter = false
  headingEl.value?.focus()
}

function choosePath(chosen: FitPath) {
  path.value = chosen
  need.value = null
  step.value = chosen.needs.length ? 2 : 3
  focusHeading()
}

function chooseNeed(chosen: FitNeed) {
  need.value = chosen
  step.value = 3
  focusHeading()
}

function goBack() {
  step.value = 1
  path.value = null
  focusHeading()
}

function reset() {
  step.value = 1
  path.value = null
  need.value = null
  focusHeading()
}
</script>

<style scoped>
.fit-guide {
  border-top: var(--border-hairline);
}

.fit-guide__panel {
  padding: var(--space-lg);
  min-height: 22rem;
}

.fit-step__question {
  margin: var(--space-3xs) 0 var(--space-sm);
}

.fit-step__question:focus {
  outline: none;
}

.fit-step__question:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

.fit-options {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--space-2xs);
}

.fit-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  width: 100%;
  min-height: 3rem;
  padding: var(--space-xs) var(--space-sm);
  border: var(--border-hairline);
  border-radius: var(--radius-md);
  background: var(--surface-raised);
  color: var(--color-text-strong);
  font: inherit;
  font-weight: var(--weight-medium);
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: border-color var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard);
}

.fit-option:hover,
.fit-option:focus-visible {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-card-hover);
  transform: translateY(var(--lift-hover));
  color: var(--color-text-strong);
}

.fit-option__arrow {
  flex: none;
  font-family: var(--font-mono);
  color: var(--color-text-muted);
}

.fit-option:hover .fit-option__arrow,
.fit-option:focus-visible .fit-option__arrow {
  color: var(--color-accent);
}

.fit-guide__back {
  margin-top: var(--space-sm);
  padding: var(--space-3xs) 0;
  min-height: 24px;
  border: 0;
  background: none;
  color: var(--color-text-muted);
  font: inherit;
  font-size: var(--text-small);
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 0.17em;
}

.fit-guide__back:hover {
  color: var(--color-accent);
}

.fit-result__why {
  max-width: var(--measure-prose);
}

.fit-result__starter {
  margin: var(--space-sm) 0 0;
  padding: var(--space-sm);
  border: var(--border-hairline);
  border-radius: var(--radius-md);
  background: var(--surface-raised);
}

.fit-result__starter .label {
  display: block;
}

.fit-result__starter q {
  font-style: italic;
}

.fit-result__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-top: var(--space-md);
}

/* Step change: a short fade and 4px rise, triggered by the visitor's own
   choice. It confirms the click; nothing moves on its own. */
.fit-step-enter-active,
.fit-step-leave-active {
  transition: opacity var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-standard);
}

.fit-step-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.fit-step-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .fit-option,
  .fit-step-enter-active,
  .fit-step-leave-active {
    transition: none;
  }

  .fit-option:hover,
  .fit-option:focus-visible {
    transform: none;
  }

  .fit-step-enter-from {
    transform: none;
  }
}
</style>
