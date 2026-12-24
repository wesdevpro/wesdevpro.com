<template>
  <section id="fit-guide" class="section fit-guide" aria-labelledby="fit-guide-title">
    <div class="wrap">
      <div class="columns is-variable is-8">
        <div class="column is-5">
          <SectionHeader
            title="Find the Right Service"
            title-id="fit-guide-title"
            subtitle="Answer two questions and I'll suggest a service and start your message. Nothing is sent until you send it."
          />
        </div>

        <div class="column is-7">
          <div class="fit-guide__panel">
            <Transition name="fit-step" mode="out-in" @after-enter="onStepEntered">
              <!-- Step 1. Each option is a real link to the matching service
                   page, so it still works before JavaScript loads. -->
              <div v-if="step === 1" key="step-1" class="fit-step">
                <p class="fit-step__count">Question 1 of 2</p>
                <h3 ref="headingEl" class="title is-5 fit-step__question" tabindex="-1">What do you need help with?</h3>
                <ul class="fit-options">
                  <li v-for="option in paths" :key="option.key">
                    <a
                      :href="option.service ? `/services/${option.service}` : '/contact'"
                      class="fit-option"
                      @click.prevent="choosePath(option)"
                    >
                      {{ option.label }}
                    </a>
                  </li>
                </ul>
              </div>

              <div v-else-if="step === 2 && path" key="step-2" class="fit-step">
                <p class="fit-step__count">Question 2 of 2</p>
                <h3 ref="headingEl" class="title is-5 fit-step__question" tabindex="-1">{{ path.question }}</h3>
                <ul class="fit-options">
                  <li v-for="choice in path.needs" :key="choice.key">
                    <button type="button" class="fit-option" @click="chooseNeed(choice)">
                      {{ choice.label }}
                    </button>
                  </li>
                </ul>
                <button type="button" class="fit-guide__back" @click="goBack">Back</button>
              </div>

              <div v-else-if="step === 3 && path" key="step-3" class="fit-step fit-result">
                <p v-if="service" class="fit-step__count">Suggested service</p>
                <h3 ref="headingEl" class="title is-4 fit-step__question" tabindex="-1">
                  {{ service ? service.title : 'Tell Me About It' }}
                </h3>
                <p class="fit-result__why">{{ path.why }}</p>
                <p v-if="need" class="fit-result__starter">
                  <span class="fit-step__count">Your message will start with</span>
                  <q>{{ need.starter }}</q>
                </p>
                <div class="fit-result__actions">
                  <NuxtLink :to="contactLink" class="button is-primary">Discuss Your Project</NuxtLink>
                  <NuxtLink v-if="service" :to="service.path" class="button is-light">Read About {{ service.title }}</NuxtLink>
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
  min-height: 20rem;
}

.fit-step__count {
  margin: 0;
  font-size: var(--step--1);
  color: var(--color-text-muted);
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
  width: 100%;
  min-height: 3rem;
  padding: var(--space-xs) var(--space-sm);
  border: 1px solid var(--color-border-control);
  border-radius: var(--radius-md);
  background: var(--surface-card);
  color: var(--color-text-strong);
  font: inherit;
  font-weight: var(--weight-medium);
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: border-color var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard);
}

.fit-option:hover,
.fit-option:focus-visible {
  border-color: var(--color-accent);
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

.fit-result__starter .fit-step__count {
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

  .fit-step-enter-from {
    transform: none;
  }
}
</style>
