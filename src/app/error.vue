<template>
  <NuxtLayout name="default">
    <PageBand
      :title="heading"
      :subtitle="isNotFound
        ? 'The page you\'re looking for doesn\'t exist, or the link is out of date.'
        : 'Sorry, something broke on this end. Reloading the page usually fixes it.'"
      scene="lost"
    />
    <div class="section">
      <div class="wrap">
        <nav aria-label="Where to go instead">
          <ul class="ruled error-page__links">
            <li v-for="link in links" :key="link.to">
              <NuxtLink :to="link.to" class="error-page__link" @click="clearError()">{{ link.label }}</NuxtLink>
              <p>{{ link.body }}</p>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error.statusCode === 404)
const heading = computed(() => (isNotFound.value ? 'Page Not Found' : 'Something Went Wrong'))

const links = [
  { to: '/services', label: 'Services', body: 'Custom software, systems integration, and websites for small businesses.' },
  { to: '/work', label: 'Work', body: 'Client work and the Buefy open source case study.' },
  { to: '/contact', label: 'Discuss Your Project', body: 'Tell me what you need built.' },
  { to: '/', label: 'Home Page', body: 'Start from the beginning.' },
]

useSeoMeta({
  title: () => heading.value,
  description: () => (isNotFound.value
    ? "The page you're looking for doesn't exist, or the link is out of date."
    : 'Something went wrong loading this page.'),
  robots: 'noindex',
})
</script>

<style scoped>
@media (min-width: 48em) {
  .error-page__links {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: var(--space-xl);
  }
}

.error-page__link {
  font-family: var(--font-display);
  font-size: var(--step-2);
  font-weight: var(--weight-display);
}

.error-page__links p {
  margin: var(--space-3xs) 0 0;
  color: var(--color-text-muted);
}
</style>
