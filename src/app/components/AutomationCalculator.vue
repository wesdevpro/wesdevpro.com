<template>
  <div class="calc">
    <fieldset class="calc__inputs">
      <legend class="calc__legend">Your Numbers</legend>
      <p class="calc__hint">Start from the example or change any number to match your week.</p>
      <div v-for="field in fields" :key="field.key" class="calc__field">
        <label class="calc__label" :for="`calc-${workflow.id}-${field.key}`">{{ field.label }}</label>
        <div class="calc__control">
          <input
            :id="`calc-${workflow.id}-${field.key}`"
            v-model="values[field.key]"
            class="input calc__input"
            type="text"
            inputmode="decimal"
            autocomplete="off"
            :aria-invalid="hasError(field) ? 'true' : undefined"
            :aria-describedby="hasError(field) ? `calc-${workflow.id}-${field.key}-error` : undefined"
            @blur="onLeave(field)"
          >
          <p v-if="hasError(field)" :id="`calc-${workflow.id}-${field.key}-error`" class="calc__error">{{ helpFor(field) }}</p>
        </div>
      </div>
      <button type="button" class="button is-light is-small" @click="reset">Reset to Example</button>
    </fieldset>

    <!-- While a number is missing, the last result keeps its space but is
         hidden from everyone, so nothing below it moves. -->
    <div class="calc__result" :class="{ 'is-incomplete': !result }">
      <p class="calc__legend">Result</p>
      <dl class="calc__rows">
        <div class="calc__row">
          <dt>By hand today</dt>
          <dd>
            <span class="calc__math">{{ fmt(shown.perWeek) }} × {{ fmt(shown.manual) }} min</span>
            <strong>{{ duration(shown.beforeMinutes) }} a week</strong>
            <span class="calc__bar" aria-hidden="true"><span :style="{ width: '100%' }" /></span>
          </dd>
        </div>
        <div class="calc__row">
          <dt>Checking the result after</dt>
          <dd>
            <span class="calc__math">{{ fmt(shown.perWeek) }} × {{ fmt(shown.review) }} min</span>
            <strong>{{ duration(shown.afterMinutes) }} a week</strong>
            <span class="calc__bar calc__bar--after" aria-hidden="true"><span :style="{ width: barWidth }" /></span>
          </dd>
        </div>
      </dl>
      <div class="calc__summary">
        <p v-if="shown.savedMinutes > 0" ref="summaryEl" class="calc__outcome">
          About <strong>{{ duration(shown.savedMinutes) }} a week</strong> back, or roughly
          <strong>{{ hoursPerYear(shown.savedMinutes) }} a year</strong> over {{ WORKING_WEEKS }} working weeks.
        </p>
        <p v-else ref="summaryEl" class="calc__outcome">
          With these numbers, automating this would not save time. Not every task is worth automating.
        </p>
        <p v-if="!result">{{ incomplete }}</p>
      </div>
      <!-- Separate from the summary, so a screen reader hears one finished
           result and not every keystroke. -->
      <p class="is-sr-only" role="status" aria-atomic="true">{{ announcement }}</p>
      <p class="calc__caveat">
        An estimate from the numbers above, not a measured result. It leaves out the cost of building and running the automation, which depends on how the work happens today. That is what the first conversation is for.
      </p>
      <!-- With nothing done each week there is nothing to ask about. -->
      <p class="calc__next" :class="{ 'is-empty': !shown.perWeek }">
        <NuxtLink :to="withContactStarter('/contact', { service: workflow.service.slug }, message)" :class="{ 'button is-light': shown.savedMinutes > 0 }">Start a message with these numbers</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ workflow: Workflow }>()

const WORKING_WEEKS = 48

const { unit, ...example } = props.workflow.estimate

const fields = [
  { key: 'perWeek', label: `${unit[1].charAt(0).toUpperCase()}${unit[1].slice(1)} a week`, max: 2000 },
  { key: 'manualMinutes', label: `Minutes each ${unit[0]} takes by hand`, max: 480 },
  { key: 'reviewMinutes', label: 'Minutes for a person to check the result', max: 480 },
] as const

type Field = (typeof fields)[number]

function defaults(): Record<Field['key'], string> {
  return {
    perWeek: String(example.perWeek),
    manualMinutes: String(example.manualMinutes),
    reviewMinutes: String(example.reviewMinutes),
  }
}

const values = ref(defaults())

function parse(field: Field): number | null {
  const text = values.value[field.key].trim().replace(/,/g, '')
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(text)) return null
  const value = Number(text)
  return value <= field.max ? value : null
}

// An error waits until the visitor leaves the field, so a half-typed number
// isn't one. It goes as soon as the number is right.
const fieldsWithErrors = ref<Field['key'][]>([])
const hasError = (field: Field) => fieldsWithErrors.value.includes(field.key)
const helpFor = (field: Field) => `Enter 0 to ${field.max.toLocaleString('en-US')}.`

function onLeave(field: Field) {
  if (parse(field) !== null || hasError(field)) return
  fieldsWithErrors.value.push(field.key)
  announcement.value = `${field.label}: ${helpFor(field)}`
}

watch(values, () => {
  announcement.value = ''
  fieldsWithErrors.value = fields.filter((field) => hasError(field) && parse(field) === null).map((field) => field.key)
}, { deep: true })

function reset() {
  values.value = defaults()
}

const result = computed(() => {
  const [perWeek, manual, review] = fields.map(parse)
  if (perWeek == null || manual == null || review == null) return null
  const beforeMinutes = perWeek * manual
  const afterMinutes = perWeek * review
  return { perWeek, manual, review, beforeMinutes, afterMinutes, savedMinutes: beforeMinutes - afterMinutes }
})

type Result = NonNullable<typeof result.value>
/** The last complete result. Every example starts with one. */
const shown = computed<Result>((last) => result.value ?? last!)

const incomplete = computed(() => {
  if (fields.some((field) => !values.value[field.key].trim())) return 'Enter all three numbers to see the result.'
  if (fieldsWithErrors.value.length) return 'Fix the highlighted number to see the result.'
  const wrong = fields.find((field) => parse(field) === null)
  return wrong ? `${wrong.label}: ${helpFor(wrong)}` : ''
})

const ANNOUNCE_AFTER_MS = 700
const announcement = ref('')
const summaryEl = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined

watch(result, (complete) => {
  clearTimeout(timer)
  if (complete) timer = setTimeout(() => { announcement.value = summaryEl.value?.textContent?.trim() ?? '' }, ANNOUNCE_AFTER_MS)
})
onBeforeUnmount(() => clearTimeout(timer))

// In the visitor's voice: it lands in their message, where they can edit it.
const message = computed(() => {
  const { perWeek, manual, review, savedMinutes } = shown.value
  const minutes = (value: number) => `${fmt(value)} ${value === 1 ? 'minute' : 'minutes'}`
  const work = `We handle about ${fmt(perWeek)} ${unit[perWeek === 1 ? 0 : 1]} a week, and each one takes about ${minutes(manual)} by hand.`
  return savedMinutes > 0
    ? `${work} I would like to automate that work.`
    : `${work} Checking an automated result would take about ${minutes(review)}, so the calculator shows no time saved. Is there something else that would help?`
})

const barWidth = computed(() => {
  const { beforeMinutes, afterMinutes } = shown.value
  return beforeMinutes ? `${Math.min(100, (afterMinutes / beforeMinutes) * 100)}%` : '0%'
})

function fmt(value: number) {
  return value.toLocaleString('en-US', { maximumFractionDigits: 1 })
}

function duration(minutes: number) {
  if (minutes < 60) return `${fmt(minutes)} min`
  const hours = fmt(minutes / 60)
  return `${hours} ${hours === '1' ? 'hour' : 'hours'}`
}

function hoursPerYear(minutes: number) {
  const hours = Math.round((minutes * WORKING_WEEKS) / 60)
  return `${hours.toLocaleString('en-US')} ${hours === 1 ? 'hour' : 'hours'}`
}
</script>

<style scoped>
.calc {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-lg);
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

/* The error sits beside the field, so its arrival moves nothing. */
.calc__control {
  display: grid;
  grid-template-columns: 7rem minmax(0, 1fr);
  align-items: center;
  gap: var(--space-xs);
}

.calc__input {
  font-family: var(--font-mono);
  font-size: var(--step-0);
}

.calc__input[aria-invalid="true"] {
  border-color: var(--color-ink-deep);
  box-shadow: inset 0 0 0 1px var(--color-ink-deep);
}

.calc__error {
  margin: 0;
  font-size: var(--step--1);
  color: var(--color-ink-deep);
  font-weight: var(--weight-semibold);
}

/* Figures that change as people type keep their width. */
.calc__row strong,
.calc__summary {
  font-variant-numeric: tabular-nums;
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
  align-items: baseline;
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
  flex-basis: 100%;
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
}

.calc__bar--after > span {
  background: var(--color-accent);
}

@media (forced-colors: active) {
  .calc__bar > span {
    background: CanvasText;
  }

  .calc__bar--after > span {
    background: Highlight;
  }
}

/* The outcome and the message about a missing number share one cell. */
.calc__summary {
  display: grid;
  font-size: var(--step-0);
  color: var(--color-text-strong);
}

.calc__summary > p {
  grid-area: 1 / 1;
  margin: 0;
}

.is-incomplete :is(.calc__math, .calc__row strong, .calc__bar > span, .calc__outcome, .calc__next) {
  visibility: hidden;
}

.calc__caveat {
  margin: var(--space-2xs) 0 0;
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

.calc__next {
  margin: var(--space-md) 0 0;
  font-weight: var(--weight-semibold);
}

.calc__next.is-empty {
  visibility: hidden;
}


@media (max-width: 900px) {
  .calc {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
