<template>
  <section id="workflow-examples" class="section bench" aria-labelledby="bench-title">
    <div class="wrap">
      <div class="bench__head">
        <SectionHeader
          eyebrow="Try It"
          title="Do the Arithmetic for Your Week"
          subtitle="Step through what changes when it is automated, then put in your own numbers to see what it costs your week today."
          title-id="bench-title"
        />
        <p class="bench__notice">
          <strong>These are illustrations, not client projects.</strong>
          Every name, message and starting number is made up to show the shape of the work.
        </p>
      </div>

      <div class="bench__layout">
        <div class="bench__picker" role="tablist" aria-label="Common jobs done by hand">
          <button
            v-for="(item, index) in items"
            :id="`demo-tab-${item.id}`"
            :key="item.id"
            ref="tabEls"
            type="button"
            role="tab"
            class="bench__tab"
            :class="{ 'is-active': index === active }"
            :aria-selected="index === active ? 'true' : 'false'"
            :aria-controls="`demo-panel-${item.id}`"
            :tabindex="index === active ? 0 : -1"
            @click="active = index"
            @keydown="onKeydown($event, index)"
          >
            <span class="bench__tab-name">{{ item.tab }}</span>
            <span class="bench__tab-problem">{{ item.problem }}</span>
          </button>
        </div>

        <div
          v-for="(item, index) in items"
          :id="`demo-panel-${item.id}`"
          :key="item.id"
          role="tabpanel"
          class="bench__panel"
          :aria-labelledby="`demo-tab-${item.id}`"
          :hidden="index !== active"
        >
          <h3 class="bench__title">{{ item.title }}</h3>
          <p class="bench__intro">{{ item.intro }}</p>

          <div class="flow">
            <div>
              <p class="label">Before: Arrives As</p>
              <pre class="flow__data">{{ item.input }}</pre>
            </div>
            <div>
              <p class="label">What Happens</p>
              <ol class="flow__steps">
                <li
                  v-for="(step, stepIndex) in item.steps"
                  :key="step"
                  :class="{ 'is-pending': index === active && stepIndex >= shownSteps }"
                  :aria-hidden="index === active && stepIndex >= shownSteps ? 'true' : undefined"
                >
                  {{ step }}
                </li>
              </ol>
            </div>
            <div>
              <p class="label label--accent">After: Ends Up As</p>
              <div class="flow__out-wrap">
                <pre
                  class="flow__data flow__data--out"
                  :class="{ 'is-pending': index === active && !outputShown }"
                  :aria-hidden="index === active && !outputShown ? 'true' : undefined"
                >{{ item.output }}</pre>
                <p v-if="index === active && !outputShown" class="flow__waiting">The result appears after the last step.</p>
              </div>
            </div>
          </div>

          <!-- Every reveal happens on a click, never on a timer, so the
               reader sets the pace. -->
          <div v-if="index === active" class="flow__controls">
            <button v-if="!stepping" type="button" class="button is-light is-small" @click="startStepping">
              Step Through It <span aria-hidden="true">-&gt;</span>
            </button>
            <template v-else>
              <button v-if="!outputShown" ref="nextEl" type="button" class="button is-primary is-small" @click="nextStep">
                {{ shownSteps < item.steps.length ? `Next Step (${shownSteps + 1} of ${item.steps.length})` : 'Show the Result' }}
                <span aria-hidden="true">-&gt;</span>
              </button>
              <button v-else type="button" class="button is-light is-small" @click="startStepping">Replay</button>
              <button v-if="!outputShown" type="button" class="button is-light is-small" @click="showAll">Show All</button>
            </template>
          </div>

          <AutomationCalculator class="bench__calc" :workflow="item" />

          <p class="bench__next">
            <NuxtLink :to="`/contact?service=${item.service.slug}`">Tell Me About Yours <span aria-hidden="true">-&gt;</span></NuxtLink>
          </p>
        </div>
      </div>
      <p class="is-sr-only" aria-live="polite">{{ announcement }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  /** Service slug: only this service's workflows are shown. */
  service: string
}>()

const items = computed(() => workflows.filter((item) => item.service.slug === props.service))

// Static, simulated examples: no network calls and no AI API.
const activeId = ref(items.value[0]!.id)
const active = computed({
  get: () => Math.max(0, items.value.findIndex((item) => item.id === activeId.value)),
  set: (index: number) => {
    activeId.value = items.value[index]!.id
  },
})
const tabEls = ref<HTMLButtonElement[]>([])

// Step-through state for the active workflow. By default everything is
// shown, which is also what the prerendered page and no-JS visitors get.
const stepping = ref(false)
const shownSteps = ref(Number.POSITIVE_INFINITY)
const outputShown = ref(true)
const announcement = ref('')
const nextEl = ref<HTMLButtonElement[] | HTMLButtonElement | null>(null)

const activeWorkflow = computed(() => items.value[active.value]!)

function resetStepping() {
  stepping.value = false
  shownSteps.value = Number.POSITIVE_INFINITY
  outputShown.value = true
  announcement.value = ''
}

watch(activeId, resetStepping)

async function focusNext() {
  await nextTick()
  const el = Array.isArray(nextEl.value) ? nextEl.value[0] : nextEl.value
  el?.focus()
}

function startStepping() {
  stepping.value = true
  shownSteps.value = 0
  outputShown.value = false
  announcement.value = `${activeWorkflow.value.title}. ${activeWorkflow.value.steps.length} steps. Use Next Step to go through them.`
  focusNext()
}

function nextStep() {
  const steps = activeWorkflow.value.steps
  if (shownSteps.value < steps.length) {
    shownSteps.value += 1
    announcement.value = `Step ${shownSteps.value} of ${steps.length}: ${steps[shownSteps.value - 1]}`
  } else {
    outputShown.value = true
    announcement.value = 'Result shown.'
  }
}

function showAll() {
  shownSteps.value = Number.POSITIVE_INFINITY
  outputShown.value = true
  announcement.value = 'All steps and the result are shown.'
}

// WAI-ARIA tabs pattern. The list is vertical on desktop and wraps on
// small screens, so both arrow axes move between tabs.
function onKeydown(event: KeyboardEvent, index: number) {
  const next = tabKeyTarget(event.key, index, items.value.length, true)
  if (next === null) return
  event.preventDefault()
  active.value = next
  tabEls.value[next]?.focus()
}
</script>

<style scoped>
.bench {
  background: var(--surface-raised);
  border-top: var(--border-hairline);
  border-bottom: var(--border-hairline);
}

.bench__head {
  display: grid;
  gap: 0 var(--grid-gutter);
  align-items: end;
}

.bench__notice {
  max-width: 34rem;
  margin-bottom: var(--section-header-gap);
  padding-left: var(--space-sm);
  border-left: var(--keyline-width) solid var(--color-accent);
  font-size: var(--step--1);
  color: var(--color-text);
}

.bench__layout {
  display: grid;
  gap: var(--space-lg) var(--grid-gutter);
  align-items: start;
}

/* Picker: the problems, in the owner's words. */
.bench__picker {
  display: grid;
  gap: 0;
  border-top: var(--border-hairline);
}

.bench__tab {
  display: grid;
  gap: 0.2rem;
  width: 100%;
  min-height: 44px;
  padding: var(--space-sm) var(--space-sm) var(--space-sm) calc(var(--space-sm) + var(--keyline-width));
  border: 0;
  border-bottom: var(--border-hairline);
  border-left: var(--keyline-width) solid transparent;
  background: transparent;
  color: var(--color-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard);
}

.bench__tab:hover {
  background: var(--surface-card);
}

.bench__tab.is-active {
  border-left-color: var(--color-accent);
  background: var(--surface-card);
}

.bench__tab-name {
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  font-weight: var(--weight-medium);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.bench__tab.is-active .bench__tab-name {
  color: var(--color-accent);
}

.bench__tab-problem {
  font-size: var(--step--1);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-snug);
  color: var(--color-text-strong);
}

.bench__tab:focus-visible {
  outline: var(--focus-ring);
  outline-offset: calc(-1 * var(--focus-offset) - 2px);
}

.bench__panel {
  min-width: 0;
  padding: var(--space-lg);
  border: var(--border-hairline);
  border-top: var(--keyline-width) solid var(--color-accent);
  border-radius: var(--radius-sm) var(--radius-sm) var(--radius-lg) var(--radius-lg);
  background: var(--surface-card);
}

/* The panel's own `display` would otherwise beat the UA [hidden] style. */
.bench__panel[hidden] {
  display: none;
}

.bench__panel:not([hidden]) {
  animation: bench-in var(--dur-base) var(--ease-standard);
}

@keyframes bench-in {
  from {
    opacity: 0;
  }
}

.bench__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-2);
}

.bench__intro {
  max-width: var(--measure-prose);
  color: var(--color-text-muted);
}

/* Before / steps / after */
.flow {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-md);
  margin-top: var(--space-md);
}

.flow__data {
  margin: 0;
  padding: 0.85rem;
  border: var(--border-hairline);
  border-radius: var(--radius-md);
  background: var(--surface-sunken);
  color: var(--color-text);
  font-family: var(--font-mono);
  font-size: var(--step--1);
  line-height: var(--leading-snug);
  white-space: pre-wrap;
}

.flow__data--out {
  border-color: var(--color-accent);
}

.flow__steps {
  margin: 0;
  padding-left: 1.2rem;
  font-size: var(--step--1);
}

.flow__steps li + li {
  margin-top: 0.5rem;
}

/* Steps not reached yet keep their space (no layout shift) but are hidden
   from sight and from the accessibility tree. */
.flow__steps li,
.flow__data--out {
  transition: opacity var(--dur-slow) var(--ease-standard), transform var(--dur-slow) var(--ease-standard), visibility var(--dur-slow);
}

.flow__steps li.is-pending,
.flow__data--out.is-pending {
  opacity: 0;
  transform: translateY(4px);
  visibility: hidden;
}

.flow__out-wrap {
  position: relative;
}

.flow__waiting {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: var(--space-sm);
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-md);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  text-align: center;
}

.flow__controls {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2xs);
  margin-top: var(--space-md);
}

.bench__calc {
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: var(--border-hairline);
}

.bench__next {
  margin: var(--space-lg) 0 0;
  font-weight: var(--weight-semibold);
}

@media (min-width: 1024px) {
  .bench__head,
  .bench__layout {
    grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
  }

  .bench__head > :first-child {
    grid-column: 1 / span 7;
  }

  .bench__notice {
    grid-column: 9 / span 4;
  }

  .bench__picker {
    grid-column: 1 / span 3;
    position: sticky;
    top: calc(var(--navbar-height) + var(--space-lg));
  }

  .bench__panel {
    grid-column: 4 / span 9;
  }
}

@media (max-width: 1023px) {
  .bench__picker {
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
  }
}

@media (max-width: 900px) {
  .flow {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 640px) {
  .bench__panel {
    padding: var(--space-md);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bench__tab,
  .flow__steps li,
  .flow__data--out {
    transition: none;
  }

  .bench__panel:not([hidden]) {
    animation: none;
  }

  .flow__steps li.is-pending,
  .flow__data--out.is-pending {
    transform: none;
  }
}
</style>
