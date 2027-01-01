<template>
  <section id="fit-guide" class="section" aria-labelledby="fit-guide-title">
    <div class="wrap">
      <div class="columns is-8">
        <div class="column is-5">
          <SectionHeader
            title="Find the Right Service"
            title-id="fit-guide-title"
            subtitle="Answer two questions to get a suggested service and the start of a message. Nothing is sent until you send it."
          />
        </div>

        <div class="column is-7">
          <div class="fit-guide__panel" @touchstart.capture.passive="noteTouch" @mousedown.capture="ignoreDoubleClick" @click.capture="ignoreDoubleClick">
            <!-- Step 1. Each option is a real link to the matching service
                 page, so it still works before JavaScript loads. -->
            <div v-if="step === 1" key="step-1" class="fit-step">
              <p class="fit-step__count">Question 1 of 2</p>
              <h3 ref="headingEl" class="title is-5 fit-step__question" tabindex="-1">What do you need help with?</h3>
              <ul class="fit-options">
                <li v-for="option in PROJECT_FIT_PATHS" :key="option.key">
                  <a
                    :href="option.service ? `/services/${option.service}` : '/contact'"
                    class="fit-option"
                    @click.exact.prevent="choosePath(option)"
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
              <button type="button" class="fit-guide__back" @click="reset">Back</button>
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
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: services } = await useServices()

// Kept while the visitor looks at other pages, so Back shows the suggestion again.
const step = useState<1 | 2 | 3>('fit-step', () => 1)
const path = useState<FitPath | null>('fit-path', () => null)
const need = useState<FitNeed | null>('fit-need', () => null)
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

// Keyboard and screen reader users land on the new question, not on a button
// that no longer exists.
watch(step, () => headingEl.value?.focus(), { flush: 'post' })

/** Safari counts each tap as a first click, so a double tap shows only in the
 *  time and place of its touches. */
let lastTouch = { time: -Infinity, x: 0, y: 0 }
let isDoubleTap = false

function noteTouch(event: TouchEvent) {
  const { clientX: x, clientY: y } = event.changedTouches[0]!
  const time = event.timeStamp
  isDoubleTap = time - lastTouch.time < 500 && Math.hypot(x - lastTouch.x, y - lastTouch.y) < 24
  lastTouch = { time, x, y }
}

/** The next question appears under the pointer, so the second half of a
 *  double-click would answer it, or take the focus from the question. */
function ignoreDoubleClick(event: MouseEvent) {
  const ignore = event.detail > 1 || isDoubleTap
  if (event.type === 'click') isDoubleTap = false
  if (!ignore) return
  event.preventDefault()
  event.stopPropagation()
}

function choosePath(chosen: FitPath) {
  path.value = chosen
  need.value = null
  step.value = chosen.needs.length ? 2 : 3
}

function chooseNeed(chosen: FitNeed) {
  need.value = chosen
  step.value = 3
}

function reset() {
  step.value = 1
  path.value = null
  need.value = null
}
</script>

<style scoped>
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

.fit-option:focus-visible {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

/* After a tap, hover would leave the next question's option looking chosen. */
@media (hover: hover) {
  .fit-option:hover {
    border-color: var(--color-accent);
    color: var(--color-accent);
  }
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

@media (prefers-reduced-motion: reduce) {
  .fit-option {
    transition: none;
  }
}

@media (pointer: coarse) {
  .fit-guide__back {
    min-height: var(--touch-target);
  }
}
</style>
