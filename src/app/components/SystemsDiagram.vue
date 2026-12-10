<template>
  <figure class="systems-diagram" :class="{ 'has-highlight': highlight }">
    <svg
      viewBox="0 0 480 340"
      role="img"
      aria-labelledby="systems-diagram-title systems-diagram-desc"
      class="systems-diagram__svg"
    >
      <title id="systems-diagram-title">How an automation connects business systems</title>
      <desc id="systems-diagram-desc">
        A website form, an email inbox, and incoming invoices feed into one automation step.
        A person reviews its output, which then updates the CRM, the accounting system, and a team alert.
      </desc>

      <!-- connectors: inputs to the automation node -->
      <g class="sd-connector">
        <path d="M128 58 C 170 58, 170 150, 196 160" :class="{ 'is-lit': lit('in', 0) }" />
        <path d="M128 170 L 196 170" :class="{ 'is-lit': lit('in', 1) }" />
        <path d="M128 282 C 170 282, 170 190, 196 180" :class="{ 'is-lit': lit('in', 2) }" />
      </g>
      <!-- connectors: automation node to outputs -->
      <g class="sd-connector sd-connector--out">
        <path d="M284 160 C 310 150, 310 58, 352 58" :class="{ 'is-lit': lit('out', 0) }" />
        <path d="M284 170 L 352 170" :class="{ 'is-lit': lit('out', 1) }" />
        <path d="M284 180 C 310 190, 310 282, 352 282" :class="{ 'is-lit': lit('out', 2) }" />
      </g>

      <!-- inputs: also clickable with a mouse; the buttons below the
           diagram are the keyboard and screen reader path. -->
      <g
        v-for="(input, i) in inputs"
        :key="input.key"
        class="sd-node sd-node--input"
        :class="{ 'is-lit': highlight === input.key }"
        @mouseenter="highlight = input.key"
        @mouseleave="highlight = null"
        @click="select(input)"
      >
        <rect x="12" :y="36 + i * 112" width="116" height="44" rx="6" />
        <text x="70" :y="63 + i * 112">{{ input.label }}</text>
      </g>

      <!-- the automation step, with its human-review checkpoint -->
      <g class="sd-node sd-node--core">
        <rect x="196" y="120" width="88" height="100" rx="10" />
        <text x="240" y="160" class="sd-core-label">Automate</text>
        <line x1="208" y1="174" x2="272" y2="174" class="sd-divider" />
        <text x="240" y="196" class="sd-core-sub">person</text>
        <text x="240" y="209" class="sd-core-sub">reviews</text>
      </g>

      <!-- outputs -->
      <g v-for="(output, i) in outputs" :key="output" class="sd-node" :class="{ 'is-lit': lit('out', i) }">
        <rect x="352" :y="36 + i * 112" width="116" height="44" rx="6" />
        <text x="410" :y="63 + i * 112">{{ output }}</text>
      </g>
    </svg>
    <figcaption class="systems-diagram__caption">Data entered once, reviewed by a person, then sent everywhere it is needed.</figcaption>

    <div class="systems-diagram__follow" role="group" aria-labelledby="systems-diagram-follow">
      <span id="systems-diagram-follow" class="label">Follow an input</span>
      <button
        v-for="input in inputs"
        :key="input.key"
        type="button"
        class="systems-diagram__chip"
        :aria-describedby="'systems-diagram-follow-hint'"
        @mouseenter="highlight = input.key"
        @mouseleave="highlight = null"
        @focus="highlight = input.key"
        @blur="highlight = null"
        @click="select(input)"
      >
        {{ input.label }}
      </button>
      <span id="systems-diagram-follow-hint" class="is-sr-only">Opens the matching example further down the page.</span>
    </div>
  </figure>
</template>

<script setup lang="ts">
interface DiagramInput {
  key: string
  label: string
  /** WorkflowBench workflow id this input opens. */
  demo: string
  /** Output node indexes this input flows to. */
  outputs: number[]
}

const inputs: DiagramInput[] = [
  { key: 'form', label: 'Website form', demo: 'crm', outputs: [0] },
  { key: 'inbox', label: 'Email inbox', demo: 'inquiry', outputs: [0, 2] },
  { key: 'invoices', label: 'Invoices', demo: 'invoice', outputs: [1] },
]
const outputs = ['CRM record', 'Accounting', 'Team alert']

const highlight = ref<string | null>(null)
const activeDemo = useState<string>('activeDemo')

function lit(side: 'in' | 'out', index: number) {
  const input = inputs.find((item) => item.key === highlight.value)
  if (!input) return false
  return side === 'in' ? inputs.indexOf(input) === index : input.outputs.includes(index)
}

// Selects the matching demo and moves focus to its tab. Focusing scrolls it
// into view (with the navbar offset from styles.css), and keyboard users
// land on the tab list, where arrow keys continue.
async function select(input: DiagramInput) {
  activeDemo.value = input.demo
  await nextTick()
  document.getElementById(`demo-tab-${input.demo}`)?.focus()
}
</script>

<style scoped>
.systems-diagram {
  margin: 0;
}

.systems-diagram__svg {
  display: block;
  width: 100%;
  height: auto;
}

.sd-connector path {
  fill: none;
  stroke: var(--color-border-strong);
  stroke-width: 1.5;
  transition: stroke var(--dur-base) var(--ease-standard), stroke-width var(--dur-base) var(--ease-standard), opacity var(--dur-base) var(--ease-standard);
}

.sd-connector--out path {
  stroke: var(--color-accent);
}

/* While one input is highlighted, the other paths step back. */
.has-highlight .sd-connector path {
  opacity: 0.35;
}

.has-highlight .sd-connector path.is-lit {
  opacity: 1;
  stroke: var(--color-accent);
  stroke-width: 2.5;
}

.sd-node rect {
  fill: var(--surface-card);
  stroke: var(--color-border-strong);
  stroke-width: 1;
  transition: stroke var(--dur-base) var(--ease-standard), fill var(--dur-base) var(--ease-standard);
}

.sd-node--input {
  cursor: pointer;
}

.sd-node.is-lit rect {
  stroke: var(--color-accent);
  stroke-width: 2;
  fill: var(--color-accent-soft);
}

.sd-node text {
  fill: var(--color-text);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  text-anchor: middle;
}

.sd-node--core rect {
  fill: var(--color-accent);
  stroke: var(--color-accent);
}

.sd-node--core text {
  fill: var(--color-on-accent);
}

.sd-core-label {
  font-weight: var(--weight-bold);
  font-size: var(--text-small);
}

.sd-core-sub {
  font-size: var(--text-caption);
}

.sd-divider {
  stroke: var(--color-on-accent);
  stroke-width: 1;
  opacity: 0.5;
}

.systems-diagram__caption {
  margin-top: var(--space-2xs);
  max-width: var(--measure-caption);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  color: var(--color-text-muted);
}

.systems-diagram__follow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2xs);
  margin-top: var(--space-sm);
}

.systems-diagram__follow .label {
  margin: 0 var(--space-3xs) 0 0;
}

/* Plain text controls, not chips: they read as links into the workflow
   bench below, which is what they are. */
.systems-diagram__chip {
  min-height: 44px;
  padding: 0 0.15em;
  border: 0;
  background: none;
  color: var(--color-link);
  font-family: var(--font-mono);
  font-size: var(--text-small);
  text-decoration: underline;
  text-underline-offset: 0.2em;
  cursor: pointer;
  transition: color var(--dur-fast) var(--ease-standard);
}

.systems-diagram__chip:hover,
.systems-diagram__chip:focus-visible {
  color: var(--color-accent);
}

@media (prefers-reduced-motion: reduce) {
  .sd-connector path,
  .sd-node rect,
  .systems-diagram__chip {
    transition: none;
  }
}
</style>
