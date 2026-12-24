<template>
  <section id="workflow-examples" class="section bench" aria-labelledby="bench-title">
    <div class="wrap">
      <SectionHeader
        title="Automation Calculator"
        subtitle="Pick a job your team does by hand, see what would change, and put in your own numbers."
        title-id="bench-title"
      />
      <p class="bench__notice">These are illustrations, not client projects. Every name, message, and starting number is made up.</p>

      <div>
        <div class="bench__picker" role="tablist" aria-label="Common jobs done by hand">
          <button
            v-for="(item, index) in workflows"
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
            {{ item.tab }}
          </button>
        </div>

        <div
          v-for="(item, index) in workflows"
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
              <h4 class="flow__label">Before</h4>
              <pre class="flow__data">{{ item.input }}</pre>
            </div>
            <div>
              <h4 class="flow__label">What Happens</h4>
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
              <h4 class="flow__label">After</h4>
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
              Step Through It
            </button>
            <template v-else>
              <button v-if="!outputShown" ref="nextEl" type="button" class="button is-primary is-small" @click="nextStep">
                {{ shownSteps < item.steps.length ? `Next Step (${shownSteps + 1} of ${item.steps.length})` : 'Show the Result' }}
              </button>
              <button v-else type="button" class="button is-light is-small" @click="startStepping">Replay</button>
              <button v-if="!outputShown" type="button" class="button is-light is-small" @click="showAll">Show All</button>
            </template>
          </div>

          <AutomationCalculator class="bench__calc" :workflow="item" />

          <p class="bench__next">
            <NuxtLink :to="`/contact?service=${item.service.slug}`">Tell me about the work you want to automate</NuxtLink>
          </p>
        </div>
      </div>
      <p class="is-sr-only" aria-live="polite">{{ announcement }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
// Static, simulated examples: no network calls and no AI API.
const activeId = ref(workflows[0]!.id)
const active = computed({
  get: () => Math.max(0, workflows.findIndex((item) => item.id === activeId.value)),
  set: (index: number) => {
    activeId.value = workflows[index]!.id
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

const activeWorkflow = computed(() => workflows[active.value]!)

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

// WAI-ARIA tabs pattern. The list wraps on small screens, so both arrow
// axes move between tabs.
function onKeydown(event: KeyboardEvent, index: number) {
  const next = tabKeyTarget(event.key, index, workflows.length, true)
  if (next === null) return
  event.preventDefault()
  active.value = next
  tabEls.value[next]?.focus()
}
</script>

<style scoped>
.bench {
  background: var(--surface-raised);
}

.bench__notice {
  max-width: var(--measure-prose);
}

.bench__picker {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-lg);
  margin-top: var(--space-lg);
  border-bottom: 1px solid var(--color-border-control);
}

.bench__tab {
  min-height: 44px;
  margin-bottom: -1px;
  padding: var(--space-2xs) 0;
  border: 0;
  border-bottom: 3px solid transparent;
  background: transparent;
  color: var(--color-text);
  font: inherit;
  cursor: pointer;
}

.bench__tab:hover {
  color: var(--color-accent);
}

.bench__tab.is-active {
  border-bottom-color: var(--color-accent);
  color: var(--color-text-strong);
  font-weight: var(--weight-semibold);
}

.bench__panel {
  min-width: 0;
  padding-top: var(--space-lg);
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

.flow__label {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-0);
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

@media (max-width: 900px) {
  .flow {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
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
