<template>
  <figure class="migration not-prose">
    <figcaption class="migration__caption">
      <span class="label label--accent">Three Changes Vue 3 Made</span>
      Simplified examples from the official Vue 3 migration guide, not Buefy's source. Pick one to compare.
    </figcaption>

    <div class="migration__tabs" role="tablist" aria-label="Vue 3 changes">
      <button
        v-for="(change, index) in changes"
        :id="`migration-tab-${change.id}`"
        :key="change.id"
        ref="tabEls"
        type="button"
        role="tab"
        class="migration__tab"
        :class="{ 'is-active': index === active }"
        :aria-selected="index === active ? 'true' : 'false'"
        :aria-controls="`migration-panel-${change.id}`"
        :tabindex="index === active ? 0 : -1"
        @click="active = index"
        @keydown="onKeydown($event, index)"
      >
        {{ change.tab }}
      </button>
    </div>

    <div
      v-for="(change, index) in changes"
      :id="`migration-panel-${change.id}`"
      :key="change.id"
      role="tabpanel"
      class="migration__panel"
      :aria-labelledby="`migration-tab-${change.id}`"
      :hidden="index !== active"
    >
      <div class="migration__code">
        <div>
          <p class="label">Vue 2</p>
          <pre><code>{{ change.before }}</code></pre>
        </div>
        <div>
          <p class="label label--accent">Vue 3</p>
          <pre><code>{{ change.after }}</code></pre>
        </div>
      </div>
      <p class="migration__why">{{ change.why }}</p>
      <a class="migration__source" :href="change.source" target="_blank" rel="noopener">Vue migration guide: {{ change.tab }}</a>
    </div>
  </figure>
</template>

<script setup lang="ts">
// Each entry is a documented Vue 3 breaking change
// (https://v3-migration.vuejs.org/breaking-changes/). The snippets are
// minimal illustrations of the pattern, not code from the Buefy repository.
const changes = [
  {
    id: 'listeners',
    tab: 'Listeners and attributes',
    before: `<!-- A wrapper passes everything through -->
<input
  v-bind="$attrs"
  v-on="$listeners"
>`,
    after: `<!-- $listeners is gone; listeners
     now arrive inside $attrs -->
<input v-bind="$attrs">`,
    why: 'Components that forwarded clicks and keypresses to an inner element had to be rewritten, and every one needed a test to prove events still reached the application.',
    source: 'https://v3-migration.vuejs.org/breaking-changes/listeners-removed.html',
  },
  {
    id: 'lifecycle',
    tab: 'Lifecycle hooks',
    before: `export default {
  beforeDestroy() {
    document.removeEventListener('keyup', this.onKey)
  },
}`,
    after: `export default {
  beforeUnmount() {
    document.removeEventListener('keyup', this.onKey)
  },
}`,
    why: 'A renamed hook fails quietly. If the old name stays, the cleanup never runs and a listener outlives the component that added it, which is a slow leak nobody sees until it matters.',
    source: 'https://v3-migration.vuejs.org/breaking-changes/#other-minor-changes',
  },
  {
    id: 'v-model',
    tab: 'v-model on components',
    before: `props: ['value'],
methods: {
  update(v) { this.$emit('input', v) },
}`,
    after: `props: ['modelValue'],
emits: ['update:modelValue'],
methods: {
  update(v) { this.$emit('update:modelValue', v) },
}`,
    why: 'Every form component changes its contract with the application at once. Keeping the outside behavior familiar is what lets the teams using a library upgrade without rewriting their forms.',
    source: 'https://v3-migration.vuejs.org/breaking-changes/v-model.html',
  },
]

const active = ref(0)
const tabEls = ref<HTMLButtonElement[]>([])

function onKeydown(event: KeyboardEvent, index: number) {
  const last = changes.length - 1
  let next: number | null = null
  if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
  else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  if (next === null) return
  event.preventDefault()
  active.value = next
  tabEls.value[next]?.focus()
}
</script>

<style scoped>
.migration {
  margin: var(--space-lg) 0;
  padding: var(--space-md);
  border: var(--border-hairline);
  border-top: var(--keyline-width) solid var(--color-accent);
  border-radius: var(--radius-sm) var(--radius-sm) var(--radius-lg) var(--radius-lg);
  background: var(--surface-card);
}

.migration__caption {
  margin-bottom: var(--space-sm);
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

.migration__caption .label {
  display: block;
}

.migration__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3xs);
  margin-bottom: var(--space-sm);
  border-bottom: var(--border-hairline);
}

.migration__tab {
  min-height: 44px;
  margin-bottom: -1px;
  padding: 0.4rem 0.75rem;
  border: 0;
  border-bottom: var(--keyline-width) solid transparent;
  background: none;
  color: var(--color-text-muted);
  font: inherit;
  font-size: var(--step--1);
  font-weight: var(--weight-semibold);
  cursor: pointer;
  transition: color var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard);
}

.migration__tab:hover {
  color: var(--color-text-strong);
}

.migration__tab.is-active {
  border-bottom-color: var(--color-accent);
  color: var(--color-text-strong);
}

.migration__tab:focus-visible {
  outline: var(--focus-ring);
  outline-offset: calc(-1 * var(--focus-offset));
}

.migration__panel[hidden] {
  display: none;
}

.migration__code {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-sm);
}

.migration__code pre {
  margin: 0;
  padding: 0.85rem;
  border: var(--border-hairline);
  border-radius: var(--radius-md);
  background: var(--surface-sunken);
  color: var(--color-text);
  font-size: var(--step--1);
  line-height: var(--leading-snug);
  white-space: pre-wrap;
}

.migration__code pre code {
  padding: 0;
  background: none;
  color: inherit;
  font-size: inherit;
}

.migration__why {
  margin: var(--space-sm) 0 var(--space-2xs);
}

.migration__source {
  font-size: var(--step--1);
}

@media (max-width: 640px) {
  .migration__code {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .migration__tab {
    transition: none;
  }
}
</style>
