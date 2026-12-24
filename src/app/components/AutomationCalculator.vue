<template>
  <div class="calc">
    <fieldset class="calc__inputs">
      <legend class="calc__legend">Your Numbers</legend>
      <p class="calc__hint">Start from the example or change any number to match your week.</p>
      <div v-for="field in fields" :key="field.key" class="calc__field">
        <label class="calc__label" :for="`calc-${workflow.id}-${field.key}`">{{ field.label }}</label>
        <input
          :id="`calc-${workflow.id}-${field.key}`"
          v-model="values[field.key]"
          class="input calc__input"
          type="text"
          inputmode="decimal"
          autocomplete="off"
          :aria-invalid="errorFor(field) ? 'true' : undefined"
          :aria-describedby="errorFor(field) ? `calc-${workflow.id}-${field.key}-error` : undefined"
        >
        <p v-if="errorFor(field)" :id="`calc-${workflow.id}-${field.key}-error`" class="calc__error">
          {{ errorFor(field) }}
        </p>
      </div>
      <button type="button" class="button is-light is-small" @click="values = defaults()">Reset to Example</button>
    </fieldset>

    <div class="calc__result">
      <p class="calc__legend">Result</p>
      <template v-if="result">
        <dl class="calc__rows">
          <div class="calc__row">
            <dt>By hand today</dt>
            <dd>
              <span class="calc__math">{{ fmt(result.perWeek) }} × {{ fmt(result.manual) }} min</span>
              <strong>{{ duration(result.beforeMinutes) }} a week</strong>
              <span class="calc__bar" aria-hidden="true"><span :style="{ width: '100%' }" /></span>
            </dd>
          </div>
          <div class="calc__row">
            <dt>Checking the result after</dt>
            <dd>
              <span class="calc__math">{{ fmt(result.perWeek) }} × {{ fmt(result.review) }} min</span>
              <strong>{{ duration(result.afterMinutes) }} a week</strong>
              <span class="calc__bar calc__bar--after" aria-hidden="true"><span :style="{ width: barWidth }" /></span>
            </dd>
          </div>
        </dl>
      </template>
      <!-- One permanent live region, so screen readers announce each change. -->
      <p class="calc__summary" aria-live="polite">
        <template v-if="!result">Fix the highlighted number to see the result.</template>
        <template v-else-if="result.savedMinutes > 0">
          About <strong>{{ duration(result.savedMinutes) }} a week</strong> back, or roughly
          <strong>{{ hoursPerYear(result.savedMinutes) }} hours a year</strong> over {{ WORKING_WEEKS }} working weeks.
        </template>
        <template v-else>
          With these numbers, automating this would not save time. Not every task is worth automating, and I'll tell you when yours isn't.
        </template>
      </p>
      <p class="calc__caveat">
        An estimate from the numbers above, not a measured result. It leaves out the cost of building and running the automation, which depends on how the work happens today. That is what the first conversation is for.
      </p>
      <p v-if="result" class="calc__next">
        <NuxtLink :to="`/contact?service=${workflow.service.slug}`" @click="starter = message">Start a message with these numbers</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Workflow } from '~/utils/workflows'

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
  if (!/^\d+(\.\d+)?$/.test(text)) return null
  const value = Number(text)
  return value <= field.max ? value : null
}

function errorFor(field: Field) {
  if (parse(field) !== null) return ''
  return `Enter a number from 0 to ${field.max.toLocaleString('en-US')}.`
}

const result = computed(() => {
  const [perWeek, manual, review] = fields.map(parse)
  if (perWeek == null || manual == null || review == null) return null
  const beforeMinutes = perWeek * manual
  const afterMinutes = perWeek * review
  return { perWeek, manual, review, beforeMinutes, afterMinutes, savedMinutes: beforeMinutes - afterMinutes }
})

const starter = useContactStarter()

// In the visitor's voice: it lands in their message, where they can edit it.
const message = computed(() => {
  if (!result.value) return ''
  const { perWeek, manual } = result.value
  return `We handle about ${fmt(perWeek)} ${unit[perWeek === 1 ? 0 : 1]} a week, and each one takes about ${fmt(manual)} ${manual === 1 ? 'minute' : 'minutes'} by hand. I would like to automate that work.`
})

const barWidth = computed(() => {
  if (!result.value?.beforeMinutes) return '0%'
  return `${Math.min(100, (result.value.afterMinutes / result.value.beforeMinutes) * 100)}%`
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
  return Math.round((minutes * WORKING_WEEKS) / 60).toLocaleString('en-US')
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
  transition: width var(--dur-slow) var(--ease-standard);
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

.calc__summary {
  font-size: var(--step-0);
  color: var(--color-text-strong);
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

@media (max-width: 900px) {
  .calc {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .calc__bar > span {
    transition: none;
  }
}
</style>
