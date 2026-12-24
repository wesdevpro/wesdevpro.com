<template>
  <section id="workflow-examples" class="section bleed bench" aria-labelledby="bench-title">
    <div class="wrap">
      <SectionHeader
        title="Automation Calculator"
        subtitle="Pick a job your team does by hand, see what would change, and put in your own numbers."
        title-id="bench-title"
      />
      <p class="bench__notice">There's no integration case study to show yet, so these are illustrations. Every name, message, and starting number is made up.</p>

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
                <li v-for="step in item.steps" :key="step">{{ step }}</li>
              </ol>
            </div>
            <div>
              <h4 class="flow__label">After</h4>
              <pre class="flow__data flow__data--out">{{ item.output }}</pre>
            </div>
          </div>

          <AutomationCalculator class="bench__calc" :workflow="item" />
        </div>
      </div>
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

.bench__calc {
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: var(--border-hairline);
}

@media (max-width: 900px) {
  .flow {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* Forced colors paint transparent borders, which would mark every tab. */
@media (forced-colors: active) {
  .bench__tab {
    border-bottom-color: Canvas;
  }

  .bench__tab.is-active {
    border-bottom-color: Highlight;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bench__panel:not([hidden]) {
    animation: none;
  }
}
</style>
