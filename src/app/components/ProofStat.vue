<template>
  <div v-if="value !== undefined && value !== null && value !== ''" class="proof-stat" :class="{ 'proof-stat--big': big }">
    <p class="proof-stat__value">{{ value }}</p>
    <p class="label proof-stat__label">{{ label }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  label: string
  value?: string | number
  big?: boolean
}

withDefaults(defineProps<Props>(), {
  value: undefined,
  big: false,
})
</script>

<style scoped>
.proof-stat {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.proof-stat__value {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--step-3);
  font-weight: var(--weight-display-strong);
  color: var(--color-text-strong);
}

/* the large tile — deliberately not --text-display, which is reserved for
   the homepage hero headline (once per site, see checklist.md) */
.proof-stat--big .proof-stat__value {
  font-size: var(--text-h1);
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--color-ink);
}

.proof-stat__label {
  margin: 0.2rem 0 0;
}
</style>
