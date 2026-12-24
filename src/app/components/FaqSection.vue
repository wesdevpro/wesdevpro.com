<template>
  <SplitSection title="Common Questions" title-id="faq-title" class="faq-section">
    <div class="faq-list">
      <details v-for="item in items" :key="item.question" class="faq-item">
        <summary>{{ item.question }}</summary>
        <p>{{ item.answer }}</p>
      </details>
    </div>
  </SplitSection>
</template>

<script setup lang="ts">
interface FaqItem {
  question: string
  answer: string
}

defineProps<{ items: FaqItem[] }>()
</script>

<style scoped>
.faq-list {
  border-top: var(--border-hairline);
}
.faq-item {
  border-bottom: var(--border-hairline);
}
.faq-item summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  padding-block: var(--space-sm);
  font-family: var(--font-display);
  font-size: var(--step-1);
  font-weight: var(--weight-display);
  color: var(--color-text-strong);
  cursor: pointer;
  list-style: none;
}
.faq-item summary::-webkit-details-marker {
  display: none;
}
.faq-item summary::after {
  content: "+";
  color: var(--color-text-muted);
}
.faq-item[open] summary::after {
  content: "\2212"; /* minus sign */
}
.faq-item p {
  padding-bottom: var(--space-md);
  max-width: var(--measure-prose);
  color: var(--color-text-muted);
}
</style>
