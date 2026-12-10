<template>
  <section :id="service ? 'workflow-examples' : 'automation-examples'" class="section bench" :class="{ 'section--lead': !service }" aria-labelledby="bench-title">
    <div class="wrap">
      <div class="bench__head">
        <SectionHeader
          :eyebrow="service ? 'Try It' : 'Where the Week Goes'"
          :title="service ? 'Do the Arithmetic for Your Week' : 'Pick a Job Your Team Does by Hand'"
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

          <div class="calc">
            <fieldset class="calc__inputs">
              <legend class="calc__legend">Your Numbers</legend>
              <p class="calc__hint">Start from the example or change any number to match your week.</p>
              <div v-for="field in fields" :key="field.key" class="calc__field">
                <label class="calc__label" :for="`calc-${item.id}-${field.key}`">{{ field.label(item) }}</label>
                <input
                  :id="`calc-${item.id}-${field.key}`"
                  v-model="values[item.id]![field.key]"
                  class="input calc__input"
                  type="text"
                  inputmode="decimal"
                  autocomplete="off"
                  :aria-invalid="errorFor(item.id, field) ? 'true' : undefined"
                  :aria-describedby="errorFor(item.id, field) ? `calc-${item.id}-${field.key}-error` : undefined"
                >
                <p v-if="errorFor(item.id, field)" :id="`calc-${item.id}-${field.key}-error`" class="calc__error">
                  {{ errorFor(item.id, field) }}
                </p>
              </div>
              <button type="button" class="button is-light is-small" @click="resetValues(item)">Reset to Example</button>
            </fieldset>

            <div class="calc__result">
              <p class="label">The Arithmetic</p>
              <template v-if="results[item.id]">
                <dl class="calc__rows">
                  <div class="calc__row">
                    <dt>By hand today</dt>
                    <dd>
                      <span class="calc__math">{{ fmt(results[item.id]!.perWeek) }} × {{ fmt(results[item.id]!.manual) }} min</span>
                      <strong>{{ duration(results[item.id]!.beforeMinutes) }} a week</strong>
                    </dd>
                    <span class="calc__bar" aria-hidden="true"><span :style="{ width: '100%' }" /></span>
                  </div>
                  <div class="calc__row">
                    <dt>Checking the result after</dt>
                    <dd>
                      <span class="calc__math">{{ fmt(results[item.id]!.perWeek) }} × {{ fmt(results[item.id]!.review) }} min</span>
                      <strong>{{ duration(results[item.id]!.afterMinutes) }} a week</strong>
                    </dd>
                    <span class="calc__bar calc__bar--after" aria-hidden="true"><span :style="{ width: barWidth(results[item.id]!) }" /></span>
                  </div>
                </dl>
                <p class="calc__summary" aria-live="polite">
                  <template v-if="results[item.id]!.savedMinutes > 0">
                    About <strong>{{ duration(results[item.id]!.savedMinutes) }} a week</strong> back, or roughly
                    <strong>{{ hoursPerYear(results[item.id]!.savedMinutes) }} hours a year</strong> over {{ WORKING_WEEKS }} working weeks.
                  </template>
                  <template v-else>
                    With these numbers, automating this would not save time. Not every task is worth automating, and I'll tell you when yours isn't.
                  </template>
                </p>
              </template>
              <p v-else class="calc__summary" aria-live="polite">Fix the highlighted number to see the arithmetic.</p>
              <p class="calc__caveat">
                An estimate from the numbers above, not a measured result. It leaves out the cost of building and running the automation, which depends on how the work happens today. That is what the first conversation is for.
              </p>
            </div>
          </div>

          <p class="bench__next">
            <NuxtLink :to="`/contact?service=${item.service.slug}`">Tell Me About Yours <span aria-hidden="true">-&gt;</span></NuxtLink>
            <template v-if="!service">
              {{ ' ' }}<span class="bench__or">or read about <NuxtLink :to="`/services/${item.service.slug}`">{{ item.service.title.toLowerCase() }}</NuxtLink>.</span>
            </template>
          </p>
        </div>
      </div>
      <p class="is-sr-only" aria-live="polite">{{ announcement }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { workflows, type Workflow } from '~/utils/workflows'

const props = defineProps<{
  /** Show only this service's workflows (used on service pages). */
  service?: string
}>()

const items = computed(() => (props.service ? workflows.filter((item) => item.service.slug === props.service) : workflows))

// Static, simulated examples. No network calls and no AI API: this section
// explains the shape of the work and does the arithmetic in the browser.
const WORKING_WEEKS = 48

type FieldKey = 'perWeek' | 'manualMinutes' | 'reviewMinutes'
interface Field {
  key: FieldKey
  label: (item: Workflow) => string
  max: number
}

const fields: Field[] = [
  { key: 'perWeek', label: (item) => `${capitalize(item.estimate.unit[1])} a week`, max: 2000 },
  { key: 'manualMinutes', label: (item) => `Minutes each ${item.estimate.unit[0]} takes by hand`, max: 480 },
  { key: 'reviewMinutes', label: () => 'Minutes for a person to check the result', max: 480 },
]

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function defaultsFor(item: Workflow): Record<FieldKey, string> {
  return {
    perWeek: String(item.estimate.perWeek),
    manualMinutes: String(item.estimate.manualMinutes),
    reviewMinutes: String(item.estimate.reviewMinutes),
  }
}

// Kept per workflow, so switching tabs doesn't lose what the visitor typed.
const values = reactive(Object.fromEntries(workflows.map((item) => [item.id, defaultsFor(item)])) as Record<string, Record<FieldKey, string>>)

function resetValues(item: Workflow) {
  values[item.id] = defaultsFor(item)
}

function parse(raw: string, max: number): number | null {
  const text = raw.trim().replace(/,/g, '')
  if (!/^\d+(\.\d+)?$/.test(text)) return null
  const value = Number(text)
  return value <= max ? value : null
}

function errorFor(id: string, field: Field) {
  if (parse(values[id]![field.key], field.max) !== null) return ''
  return `Enter a number from 0 to ${field.max.toLocaleString('en-US')}.`
}

const results = computed(() => Object.fromEntries(workflows.map((item) => {
  const [perWeek, manual, review] = fields.map((field) => parse(values[item.id]![field.key], field.max))
  if (perWeek == null || manual == null || review == null) return [item.id, null]
  const beforeMinutes = perWeek * manual
  const afterMinutes = perWeek * review
  return [item.id, { perWeek, manual, review, beforeMinutes, afterMinutes, savedMinutes: beforeMinutes - afterMinutes }]
})))

type Result = NonNullable<(typeof results.value)[string]>

function fmt(value: number) {
  return value.toLocaleString('en-US', { maximumFractionDigits: 1 })
}

function duration(minutes: number) {
  if (minutes < 60) return `${fmt(minutes)} min`
  return `${fmt(minutes / 60)} h`
}

function hoursPerYear(minutes: number) {
  return Math.round((minutes * WORKING_WEEKS) / 60).toLocaleString('en-US')
}

function barWidth(result: Result) {
  if (result.beforeMinutes === 0) return '0%'
  return `${Math.min(100, (result.afterMinutes / result.beforeMinutes) * 100)}%`
}

// Shared with SystemsDiagram.vue in the hero, which selects a workflow when
// one of its input nodes is clicked.
const activeId = useState<string>(props.service ? `activeDemo:${props.service}` : 'activeDemo', () => items.value[0]!.id)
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
  const last = items.value.length - 1
  let next: number | null = null
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  if (next === null) return
  event.preventDefault()
  active.value = next
  tabEls.value[next]?.focus()
}
</script>

<style scoped>
.bench {
  background: var(--surface-sunken);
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

/* Calculator */
.calc {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-lg);
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: var(--border-hairline);
}

.calc__inputs {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.calc__legend {
  margin-bottom: var(--space-3xs);
  font-family: var(--font-display);
  font-size: var(--step-1);
  font-weight: var(--weight-display);
  color: var(--color-text-strong);
}

.calc__hint {
  margin-bottom: var(--space-sm);
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

.calc__field {
  margin-bottom: var(--space-sm);
}

.calc__label {
  display: block;
  margin-bottom: var(--space-3xs);
  font-size: var(--step--1);
  font-weight: var(--weight-semibold);
  color: var(--color-text-strong);
}

.calc__input {
  max-width: 10rem;
  font-family: var(--font-mono);
  font-size: var(--step-0);
}

.calc__input[aria-invalid="true"] {
  border-color: var(--color-ink-deep);
  box-shadow: inset 0 0 0 1px var(--color-ink-deep);
}

.calc__error {
  margin: var(--space-3xs) 0 0;
  font-size: var(--step--1);
  color: var(--color-ink-deep);
  font-weight: var(--weight-semibold);
}

.calc__rows {
  margin: var(--space-2xs) 0 var(--space-md);
}

.calc__row {
  padding-block: var(--space-xs);
  border-bottom: var(--border-hairline);
}

.calc__row dt {
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

.calc__row dd {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 var(--space-sm);
  margin: 0;
}

.calc__math {
  font-family: var(--font-mono);
  color: var(--color-text);
}

.calc__row strong {
  font-family: var(--font-display);
  font-size: var(--step-1);
  color: var(--color-text-strong);
}

.calc__bar {
  display: block;
  height: 6px;
  margin-top: var(--space-2xs);
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
}

.calc__bar > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--color-border-strong);
  transition: width var(--dur-slow) var(--ease-standard);
}

.calc__bar--after > span {
  background: var(--color-accent);
}

.calc__summary {
  font-size: var(--step-0);
  color: var(--color-text-strong);
}

.calc__caveat {
  margin: 0;
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

.bench__next {
  margin: var(--space-lg) 0 0;
  font-weight: var(--weight-semibold);
}

.bench__or {
  font-weight: var(--weight-regular);
  color: var(--color-text-muted);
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
  .flow,
  .calc {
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
  .flow__data--out,
  .calc__bar > span {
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
