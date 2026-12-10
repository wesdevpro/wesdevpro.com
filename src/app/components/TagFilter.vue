<template>
  <div v-if="tags.length > 1" class="tag-filter">
    <p :id="labelId" class="label">{{ label }}</p>
    <div class="tag-filter__chips" role="group" :aria-labelledby="labelId">
      <button
        type="button"
        class="tag-filter__chip"
        :aria-pressed="active === null ? 'true' : 'false'"
        @click="emit('select', null)"
      >
        All
      </button>
      <button
        v-for="item in tags"
        :key="item.tag"
        type="button"
        class="tag-filter__chip"
        :aria-pressed="active === item.tag ? 'true' : 'false'"
        @click="emit('select', active === item.tag ? null : item.tag)"
      >
        {{ item.tag }} <span class="tag-filter__count">{{ item.count }}</span>
      </button>
    </div>
    <!-- Announces the result after each change, since the grid itself
         updates silently. -->
    <p class="is-sr-only" role="status">{{ status }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  tags: { tag: string; count: number }[]
  active: string | null
  /** Number of items shown after filtering, for the status message. */
  resultCount: number
  /** Singular and plural nouns for the status message, e.g. ['post', 'posts']. */
  noun: [string, string]
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: 'Filter by Topic',
})

const emit = defineEmits<{ select: [tag: string | null] }>()

const labelId = useId()

const status = computed(() => {
  const n = props.resultCount
  const noun = n === 1 ? props.noun[0] : props.noun[1]
  return props.active ? `Showing ${n} ${noun} tagged ${props.active}.` : ''
})
</script>

<style scoped>
.tag-filter {
  margin-bottom: var(--space-lg);
}

.tag-filter__chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2xs);
}

.tag-filter__chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  min-height: 2rem;
  padding: 0.2em 0.75em;
  border: var(--border-hairline);
  border-radius: var(--radius-sm);
  background: var(--surface-card);
  color: var(--color-text);
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  cursor: pointer;
  transition: border-color var(--dur-fast) var(--ease-standard), background-color var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard);
}

.tag-filter__chip:hover {
  border-color: var(--color-border-strong);
}

.tag-filter__chip[aria-pressed="true"] {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: var(--color-base);
}

.tag-filter__count {
  color: inherit;
  opacity: 0.7;
}

@media (prefers-reduced-motion: reduce) {
  .tag-filter__chip {
    transition: none;
  }
}
</style>
