<template>
  <aside class="next-step" :aria-labelledby="titleId">
    <h2 :id="titleId" class="next-step__title">{{ title }}</h2>
    <p><slot>Tell me what you need, and I'll tell you whether I'm the right fit.</slot></p>
    <p v-for="service in services" :key="service.path">
      <NuxtLink :to="service.path">Read about {{ service.title.toLowerCase() }}</NuxtLink>
    </p>
    <NuxtLink :to="contactHref" class="button is-primary">Discuss Your Project</NuxtLink>
  </aside>
</template>

<script setup lang="ts">
// The closing call to action on case studies and blog posts: a short
// prompt, any related service pages, and the contact link (with the service
// preselected when the page relates to exactly one).
const props = withDefaults(defineProps<{
  title?: string
  services?: { title: string; path: string }[]
  titleId?: string
}>(), {
  title: 'Work With Me',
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
  max-width: var(--measure-prose);
  margin-top: var(--space-xl);
  padding-top: var(--space-lg);
  border-top: var(--border-hairline);
}

.next-step__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-2);
}

.next-step p {
  margin-bottom: var(--space-sm);
}
</style>
