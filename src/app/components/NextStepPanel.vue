<template>
  <aside class="card has-keyline next-step" :aria-labelledby="titleId">
    <p class="label label--accent">Next Step</p>
    <h2 :id="titleId" class="title is-4 next-step__title">{{ title }}</h2>
    <p class="next-step__body">
      <slot>Tell me what you need, and I'll tell you whether I'm the right fit.</slot>
    </p>
    <p v-if="services?.length" class="next-step__related">
      <span class="label">Related {{ services.length === 1 ? 'Service' : 'Services' }}</span>
      <NuxtLink v-for="service in services" :key="service.path" :to="service.path" class="next-step__related-link">
        {{ service.title }} <span aria-hidden="true">-&gt;</span>
      </NuxtLink>
    </p>
    <NuxtLink :to="contactHref" class="button is-primary">Start a Project <span aria-hidden="true">-&gt;</span></NuxtLink>
  </aside>
</template>

<script setup lang="ts">
// The closing call to action on case studies and blog posts: a low-pressure
// prompt, any related service pages, and the contact link (with the service
// preselected when the page relates to exactly one).
const props = withDefaults(defineProps<{
  title?: string
  services?: { title: string; path: string }[]
  titleId?: string
}>(), {
  title: 'Have something similar in mind?',
  services: () => [],
  titleId: 'next-step-title',
})

const contactHref = computed(() => {
  const only = props.services.length === 1 ? props.services[0] : null
  return only ? `/contact?service=${only.path.split('/').pop()}` : '/contact'
})
</script>

<style scoped>
.next-step {
  margin-top: 2.5rem;
  padding: var(--space-md);
  max-width: var(--measure-prose);
}

.next-step__title {
  margin-bottom: 0.5rem;
}

.next-step__body,
.next-step__related {
  margin-bottom: var(--space-sm);
}

.next-step__related {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 1rem;
}

.next-step__related .label {
  margin: 0;
}

.next-step__related-link {
  font-weight: var(--weight-semibold);
}
</style>
